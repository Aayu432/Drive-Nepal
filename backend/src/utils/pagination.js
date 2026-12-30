const { z } = require("zod");

const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

function toPrismaPagination({ page, limit }) {
  return { skip: (page - 1) * limit, take: limit };
}

function buildPaginationMeta({ page, limit }, total) {
  return { page, limit, total, totalPages: Math.ceil(total / limit) };
}

module.exports = { paginationSchema, toPrismaPagination, buildPaginationMeta };
