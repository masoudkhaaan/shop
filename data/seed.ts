import { prisma } from "@/lib/prisma";

import data from "./products";

async function main() {
  // Create someproducts
  await prisma.product.deleteMany(); // Clear existing products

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
