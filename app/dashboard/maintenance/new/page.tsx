import { getCurrentUser } from '@/lib/auth'
import { prisma } from '@/lib/db'
import NewMaintenanceForm from './form'

export default async function NewMaintenancePage() {
  const user = await getCurrentUser()
  if (!user) return null

  const vehicles = await prisma.vehicle.findMany({
    where: { tenantId: user.tenantId },
    select: { id: true, licensePlate: true, model: true }
  })

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Add Maintenance Record</h2>
      </div>
      <NewMaintenanceForm vehicles={vehicles} />
    </div>
  )
}
