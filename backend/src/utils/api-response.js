function sendSuccess(res, data, message = "Success", statusCode = 200, pagination) {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
    ...(pagination ? { pagination } : {}),
  });
}

function sendError(res, statusCode, code, message, details = null, requestId) {
  return res.status(statusCode).json({
    success: false,
    message,
    error: { code, details },
    ...(requestId ? { requestId } : {}),
  });
}

module.exports = { sendSuccess, sendError };
