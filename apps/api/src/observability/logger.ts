import pino from "pino";
import { env } from "../config/env.js";

export function createLogger() {
  return pino({
    level: env.LOG_LEVEL,
    redact: {
      paths: [
        "req.headers.authorization",
        "req.headers.cookie",
        "*.password",
        "*.token",
        "*.apiKey",
        "*.secret",
      ],
      censor: "[REDACTED]",
    },
  });
}
