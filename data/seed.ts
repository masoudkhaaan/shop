import { prisma } from "@/lib/prisma";

import data from "./products";
import userData from "./users";

async function main() {
  // Create someproducts
  await prisma.product.deleteMany(); // Clear existing products

  await prisma.account.deleteMany();
  await prisma.session.deleteMany();
  await prisma.verificationToken.deleteMany();
  await prisma.user.deleteMany();

  await prisma.user.createMany({
    data: userData.users,
  });

  await prisma.product.createMany({
    data: data.products,
  });

  console.log("products created successfully.");
}


main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
