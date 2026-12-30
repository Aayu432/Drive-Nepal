const { randomUUID } = require("node:crypto");

function requestId(req, res, next) {
  const incoming = req.header("x-request-id");
  req.requestId = incoming && incoming.length > 0 ? incoming : randomUUID();
  res.setHeader("x-request-id", req.requestId);
  next();
}

module.exports = { requestId };
