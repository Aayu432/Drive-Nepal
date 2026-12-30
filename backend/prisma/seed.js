const argon2 = require("argon2");
const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await argon2.hash("ChangeMe123!", {
    type: argon2.argon2id,
  });

  await prisma.user.upsert({
    where: { email: "admin@drivenp.local" },
    update: {},
    create: {
      email: "admin@drivenp.local",
      fullName: "DriveNP Admin",
      passwordHash,
      role: "ADMIN",
    },
  });

  console.log("Seed complete.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
