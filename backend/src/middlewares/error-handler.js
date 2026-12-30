const { ZodError } = require("zod");
const { logger } = require("../config/logger");
const { ERROR_CODES } = require("../constants/error-codes");
const { isAppError } = require("../utils/app-error");
const { sendError } = require("../utils/api-response");

// eslint-disable-next-line no-unused-vars
function errorHandler(error, req, res, _next) {
  if (error instanceof ZodError) {
    return sendError(
      res,
      422,
      ERROR_CODES.VALIDATION_ERROR,
      "Request validation failed",
      error.flatten(),
      req.requestId,
    );
  }

  if (isAppError(error)) {
    return sendError(
      res,
      error.statusCode,
      error.code,
      error.message,
      error.details ?? null,
      req.requestId,
    );
  }

  logger.error({ err: error, requestId: req.requestId }, "Unhandled error");

  return sendError(
    res,
    500,
    ERROR_CODES.INTERNAL_ERROR,
    "An unexpected error occurred",
    null,
    req.requestId,
  );
}

module.exports = { errorHandler };
