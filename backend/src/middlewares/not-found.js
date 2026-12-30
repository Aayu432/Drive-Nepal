const { ERROR_CODES } = require("../constants/error-codes");
const { sendError } = require("../utils/api-response");

function notFound(req, res) {
  return sendError(
    res,
    404,
    ERROR_CODES.NOT_FOUND,
    `Route ${req.method} ${req.originalUrl} not found`,
    null,
    req.requestId,
  );
}

module.exports = { notFound };
