import { getCurrentUser } from '@/lib/auth'
import { prisma } from '@/lib/db'
import NewGasForm from './form'

export default async function NewGasPage() {
  const user = await getCurrentUser()
  if (!user) return null

  const vehicles = await prisma.vehicle.findMany({
    where: { tenantId: user.tenantId },
    select: { id: true, licensePlate: true, model: true }
  })

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">New Gas Requisition</h2>
      </div>
      <NewGasForm vehicles={vehicles} />
    </div>
  )
}
