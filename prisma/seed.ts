import 'dotenv/config'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  const tenant = await prisma.tenant.create({
    data: {
      name: 'Acme Fleet',
      plan: 'pro',
    },
  })

  const admin = await prisma.user.create({
    data: {
      email: 'admin@acme.com',
      role: 'admin',
      tenantId: tenant.id,
      password: 'password123', // In real app, hash this!
    },
  })

  const vehicle = await prisma.vehicle.create({
    data: {
      licensePlate: 'ABC-1234',
      model: 'Toyota Hilux',
      tenantId: tenant.id,
      currentKm: 50000,
    }
  })

  console.log({ tenant, admin, vehicle })
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
