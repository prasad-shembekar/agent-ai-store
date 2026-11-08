import cors from "cors";
import express, { type Express, type Request, type Response, type NextFunction } from "express";
import helmet from "helmet";
import pinoHttp from "pino-http";
import { createLogger } from "./observability/logger.js";

export function createApp(): Express {
  const app = express();
  const logger = createLogger();

  app.disable("x-powered-by");
  app.use(helmet());
  app.use(cors({ origin: false }));
  app.use(express.json({ limit: "1mb", strict: true }));
  app.use(pinoHttp({ logger }));

  app.get("/health/live", (_request: Request, response: Response) => {
    response.status(200).json({ status: "ok" });
  });

  app.get("/health/ready", (_request: Request, response: Response) => {
    response.status(200).json({ status: "ready" });
  });

  app.use("/api/v1", (_request: Request, response: Response) => {
    response.status(404).json({ error: { code: "NOT_FOUND", message: "Route not found." } });
  });

  app.use((error: unknown, _request: Request, response: Response, _next: NextFunction) => {
    logger.error({ err: error }, "Unhandled request error");
    response.status(500).json({
      error: { code: "INTERNAL_ERROR", message: "An unexpected error occurred." }
    });
  });

  return app;
}
