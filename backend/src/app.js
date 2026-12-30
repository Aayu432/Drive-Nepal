const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");
const pinoHttp = require("pino-http");
const { env } = require("./config/env");
const { logger } = require("./config/logger");
const { requestId } = require("./middlewares/request-id");
const { globalRateLimiter } = require("./middlewares/rate-limit");
const { notFound } = require("./middlewares/not-found");
const { errorHandler } = require("./middlewares/error-handler");
const { sendSuccess } = require("./utils/api-response");

function createApp() {
  const app = express();

  app.disable("x-powered-by");
  app.set("trust proxy", 1);

  app.use(requestId);
  app.use(pinoHttp({ logger }));

  app.use(helmet());
  app.use(cors({ origin: env.APP_ORIGIN, credentials: true }));

  app.use(express.json({ limit: "1mb" }));
  app.use(express.urlencoded({ extended: true, limit: "1mb" }));
  app.use(cookieParser());

  app.use("/api/v1", globalRateLimiter);

  app.get("/api/v1/health", (_req, res) => {
    sendSuccess(res, { status: "ok", uptime: process.uptime() });
  });

  app.use(notFound);
  app.use(errorHandler);

  return app;
}

module.exports = { createApp };
