import { getCurrentUser } from '@/lib/auth'
import { prisma } from '@/lib/db'
import Link from 'next/link'

export default async function MaintenancePage() {
  const user = await getCurrentUser()
  if (!user) return null

  const maintenances = await prisma.maintenance.findMany({
    where: { tenantId: user.tenantId },
    include: { vehicle: true },
    orderBy: { date: 'desc' }
  })

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-tight">Maintenance Records</h1>
        <Link href="/dashboard/maintenance/new" className="px-4 py-2 bg-indigo-600 text-white rounded text-sm hover:bg-indigo-700">
          Add Maintenance
        </Link>
      </div>

      <div className="bg-white shadow-sm rounded-lg border border-gray-200 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vehicle</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cost</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {maintenances.map((record) => (
              <tr key={record.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{new Date(record.date).toLocaleDateString()}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{record.vehicle.licensePlate}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 capitalize">{record.type.replace('_', ' ')}</td>
                <td className="px-6 py-4 text-sm text-gray-500 max-w-xs truncate">{record.description}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">${record.cost}</td>
              </tr>
            ))}
             {maintenances.length === 0 && (
              <tr>
                <td colSpan={5} className="px-6 py-4 text-center text-sm text-gray-500">
                  No maintenance records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
