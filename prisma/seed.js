const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function createUser(name, email, role) {
  const existing = await prisma.user.findUnique({
    where: { email },
  });

  if (!existing) {
    await prisma.user.create({
      data: {
        name,
        email,
        role,
      },
    });
  }
}

async function main() {
  await createUser("Admin User", "admin@test.com", "ADMIN");
  await createUser("Author User", "author@test.com", "AUTHOR");
  await createUser("Reviewer User", "reviewer@test.com", "REVIEWER");
  await createUser("Viewer User", "viewer@test.com", "VIEWER");

  console.log("✅ Users seeded successfully!");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });