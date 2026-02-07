'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { prisma } from '@/lib/db'
import { createSession, deleteSession, getCurrentUser } from '@/lib/auth'
import { z } from 'zod'

// Schemas
const LoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})

const VehicleSchema = z.object({
  licensePlate: z.string().min(1),
  model: z.string().min(1),
  currentKm: z.coerce.number().min(0),
  status: z.string().default('active'),
})

// Auth Actions

export async function login(prevState: any, formData: FormData) {
  const result = LoginSchema.safeParse(Object.fromEntries(formData))

  if (!result.success) {
    return { error: 'Invalid fields' }
  }

  const { email, password } = result.data

  const user = await prisma.user.findUnique({
    where: { email },
  })

  if (!user || user.password !== password) {
    return { error: 'Invalid credentials' }
  }

  await createSession(user.id)
  redirect('/dashboard')
}

export async function logout() {
  await deleteSession()
  redirect('/')
}

export async function signup(prevState: any, formData: FormData) {
  // Simple signup for MVP: creates tenant + admin
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const companyName = formData.get('companyName') as string

  if (!email || !password || !companyName) {
    return { error: 'Missing fields' }
  }

  // Check if user exists
  const existingUser = await prisma.user.findUnique({ where: { email } })
  if (existingUser) return { error: 'User already exists' }

  let userId: string | null = null

  try {
    // Create Tenant and Admin User
    await prisma.$transaction(async (tx) => {
      const tenant = await tx.tenant.create({
        data: {
          name: companyName,
          plan: 'free',
        },
      })

      const user = await tx.user.create({
        data: {
          email,
          password,
          role: 'admin',
          tenantId: tenant.id
        }
      })
      userId = user.id
    })
  } catch (e) {
    console.error(e)
    return { error: 'Failed to create account' }
  }

  if (userId) {
    await createSession(userId)
    redirect('/dashboard')
  } else {
    return { error: 'Failed to create account' }
  }
}


// Vehicle Actions

export async function addVehicle(prevState: any, formData: FormData) {
  const user = await getCurrentUser()
  if (!user) return { error: 'Unauthorized' }

  const result = VehicleSchema.safeParse(Object.fromEntries(formData))
  if (!result.success) {
    return { error: 'Invalid data' }
  }

  try {
    await prisma.vehicle.create({
      data: {
        ...result.data,
        tenantId: user.tenantId
      }
    })
  } catch (e) {
    return { error: 'Failed to add vehicle' }
  }

  revalidatePath('/dashboard/vehicles')
  redirect('/dashboard/vehicles')
}

// Maintenance Actions

const MaintenanceSchema = z.object({
  vehicleId: z.string().min(1),
  type: z.string().min(1),
  description: z.string().optional(),
  cost: z.coerce.number().min(0).optional(),
  date: z.string().transform((str) => new Date(str)),
  kmAtMaintenance: z.coerce.number().min(0),
  nextMaintenanceDate: z.string().optional().transform((str) => str ? new Date(str) : undefined),
  nextMaintenanceKm: z.coerce.number().optional(),
})

export async function addMaintenance(prevState: any, formData: FormData) {
  const user = await getCurrentUser()
  if (!user) return { error: 'Unauthorized' }

  const rawData = Object.fromEntries(formData);
  const result = MaintenanceSchema.safeParse(rawData)

  if (!result.success) {
    return { error: 'Invalid data' }
  }

  try {
    await prisma.maintenance.create({
      data: {
        vehicleId: result.data.vehicleId,
        type: result.data.type,
        description: result.data.description,
        cost: result.data.cost,
        date: result.data.date,
        kmAtMaintenance: result.data.kmAtMaintenance,
        nextMaintenanceDate: result.data.nextMaintenanceDate,
        nextMaintenanceKm: result.data.nextMaintenanceKm,
        tenantId: user.tenantId
      }
    })
  } catch (e) {
    return { error: 'Failed to add maintenance' }
  }

  revalidatePath('/dashboard/maintenance')
  redirect('/dashboard/maintenance')
}

// Gas Requisition Actions

const GasSchema = z.object({
  vehicleId: z.string().min(1),
  liters: z.coerce.number().min(0),
  km: z.coerce.number().min(0),
  provider: z.string().min(1),
  driver: z.string().min(1),
  date: z.string().transform((str) => new Date(str)),
})

export async function addGasRequisition(prevState: any, formData: FormData) {
  const user = await getCurrentUser()
  if (!user) return { error: 'Unauthorized' }

  const rawData = Object.fromEntries(formData);
  const result = GasSchema.safeParse(rawData)

  if (!result.success) {
    return { error: 'Invalid data' }
  }

  try {
    await prisma.gasRequisition.create({
      data: {
        vehicleId: result.data.vehicleId,
        liters: result.data.liters,
        km: result.data.km,
        provider: result.data.provider,
        driver: result.data.driver,
        date: result.data.date,
        userId: user.id,
        tenantId: user.tenantId,
        status: 'pending'
      }
    })
  } catch (e) {
    console.error(e)
    return { error: 'Failed to add gas requisition' }
  }

  revalidatePath('/dashboard/gas')
  redirect('/dashboard/gas')
}
