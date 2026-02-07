import { getCurrentUser } from '@/lib/auth'
import { prisma } from '@/lib/db'

async function getStats(tenantId: string) {
  const [vehicleCount, maintenanceCount, pendingGas] = await Promise.all([
    prisma.vehicle.count({ where: { tenantId } }),
    prisma.maintenance.count({ where: { tenantId } }),
    prisma.gasRequisition.count({ where: { tenantId, status: 'pending' } }),
  ])
  return { vehicleCount, maintenanceCount, pendingGas }
}

export default async function DashboardPage() {
  const user = await getCurrentUser()
  if (!user) return null

  const stats = await getStats(user.tenantId)

  return (
    <div className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-sm font-medium text-gray-500">Total Vehicles</h3>
          <p className="mt-2 text-3xl font-bold text-gray-900">{stats.vehicleCount}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-sm font-medium text-gray-500">Maintenance Records</h3>
          <p className="mt-2 text-3xl font-bold text-gray-900">{stats.maintenanceCount}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <h3 className="text-sm font-medium text-gray-500">Pending Gas Requests</h3>
          <p className="mt-2 text-3xl font-bold text-indigo-600">{stats.pendingGas}</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
        <div className="flex gap-4">
             <a href="/dashboard/vehicles" className="px-4 py-2 bg-indigo-600 text-white rounded text-sm hover:bg-indigo-700">Manage Vehicles</a>
             <a href="/dashboard/gas" className="px-4 py-2 bg-green-600 text-white rounded text-sm hover:bg-green-700">Request Gas</a>
        </div>
      </div>
    </div>
  )
}
