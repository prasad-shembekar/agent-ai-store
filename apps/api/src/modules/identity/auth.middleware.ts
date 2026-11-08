import { jwtVerify } from "jose";
import type { NextFunction, Request, Response } from "express";
import { prisma } from "../../infrastructure/prisma.js";

const secret = new TextEncoder().encode(process.env.ACCESS_TOKEN_SECRET ?? "");

export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> {
  const authorization = req.header("authorization");
  const match = authorization?.match(/^Bearer ([A-Za-z0-9._-]+)$/);
  if (!match || secret.byteLength < 32) {
    res
      .status(401)
      .json({
        error: { code: "UNAUTHENTICATED", message: "Authentication required." },
      });
    return;
  }
  try {
    const { payload } = await jwtVerify(match[1], secret, {
      issuer: "agent-ai-store",
      audience: "agent-ai-store-api",
      algorithms: ["HS256"],
    });
    if (typeof payload.sub !== "string" || typeof payload.sid !== "string") {
      res
        .status(401)
        .json({
          error: {
            code: "INVALID_SESSION",
            message: "Session is no longer valid.",
          },
        });
      return;
    }
    const session = await prisma.session.findFirst({
      where: {
        id: payload.sid,
        userId: payload.sub,
        revokedAt: null,
        expiresAt: { gt: new Date() },
        user: { disabledAt: null },
      },
      select: { id: true, userId: true },
    });
    if (!session) {
      res
        .status(401)
        .json({
          error: {
            code: "INVALID_SESSION",
            message: "Session is no longer valid.",
          },
        });
      return;
    }
    res.locals.auth = { userId: session.userId, sessionId: session.id };
    next();
  } catch {
    res
      .status(401)
      .json({
        error: {
          code: "INVALID_TOKEN",
          message: "Access token is invalid or expired.",
        },
      });
  }
}
