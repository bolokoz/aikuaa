'use server'

import { cookies } from 'next/headers'
import { prisma } from './db'

export async function createSession(userId: string) {
  (await cookies()).set('fleet_session', userId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 7, // 1 week
    path: '/',
  })
}

export async function deleteSession() {
  (await cookies()).delete('fleet_session')
}

export async function getSession() {
  return (await cookies()).get('fleet_session')?.value
}

export async function getCurrentUser() {
  const userId = await getSession()
  if (!userId) return null

  try {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: { tenant: true }
    })
    return user
  } catch (error) {
    return null
  }
}
