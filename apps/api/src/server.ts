import { createServer } from "node:http";
import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { createLogger } from "./observability/logger.js";

const app = createApp();
const logger = createLogger();
const server = createServer(app);
server.listen(env.API_PORT, env.API_HOST, () => {
  logger.info(
    { host: env.API_HOST, port: env.API_PORT },
    "Agent AI Store API listening",
  );
});

function shutdown(signal: string): void {
  logger.info({ signal }, "Shutdown requested");
  server.close((error) => {
    if (error) {
      logger.error({ err: error }, "HTTP server failed to close cleanly");
      process.exitCode = 1;
    }
  });
}
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));
