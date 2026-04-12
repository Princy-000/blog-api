const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcryptjs')

const prisma = new PrismaClient()

async function main() {
  const hashedPassword = await bcrypt.hash('pass123', 10)
  
  const author = await prisma.user.upsert({
    where: { username: 'author' },
    update: {},
    create: {
      username: 'author',
      password: hashedPassword,
      role: 'AUTHOR'
    }
  })
  
  console.log('Created author:', author.username)
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
