import { createHash, randomBytes } from "node:crypto";
import { SignJWT } from "jose";
const accessSecret = new TextEncoder().encode(
  process.env.ACCESS_TOKEN_SECRET ?? "",
);
export function createRefreshToken(): string {
  return randomBytes(48).toString("base64url");
}
export function hashRefreshToken(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}
export async function createAccessToken(
  userId: string,
  sessionId: string,
): Promise<string> {
  if (accessSecret.byteLength < 32)
    throw new Error("ACCESS_TOKEN_SECRET must contain at least 32 bytes");
  return new SignJWT({ sid: sessionId })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(userId)
    .setIssuer("agent-ai-store")
    .setAudience("agent-ai-store-api")
    .setIssuedAt()
    .setExpirationTime("10m")
    .sign(accessSecret);
}
