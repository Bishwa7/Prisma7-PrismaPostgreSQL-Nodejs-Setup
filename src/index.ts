import { prisma } from "./lib/prismaClient"

async function main() {
  await prisma.$connect()
  console.log("connected")

  const user = await prisma.user.create({
    data: {
      email: "test1023423dfdfdf1@example.com",
      name: "test10fdfddfd1",
      password: "123456",
      age: 20,
    },
  })

  console.log(user)
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())