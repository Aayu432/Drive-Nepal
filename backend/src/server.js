const { createApp } = require("./app");
const { env } = require("./config/env");
const { logger } = require("./config/logger");
const { prisma } = require("./lib/prisma");

async function bootstrap() {
  const app = createApp();
  const server = app.listen(env.PORT, () => {
    const address = server.address();
    const port =
      address && typeof address === "object" ? address.port : env.PORT;
    logger.info(`DriveNP API listening on http://localhost:${port}`);
  });

  const shutdown = async (signal) => {
    logger.info({ signal }, "Shutting down gracefully");
    server.close(async () => {
      await prisma.$disconnect();
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 10000).unref();
  };

  process.on("SIGINT", () => void shutdown("SIGINT"));
  process.on("SIGTERM", () => void shutdown("SIGTERM"));
}

void bootstrap();
