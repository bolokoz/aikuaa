import { getCurrentUser } from '@/lib/auth'
import { prisma } from '@/lib/db'
import Link from 'next/link'

export default async function GasPage() {
  const user = await getCurrentUser()
  if (!user) return null

  const requisitions = await prisma.gasRequisition.findMany({
    where: { tenantId: user.tenantId },
    include: { vehicle: true, user: true },
    orderBy: { createdAt: 'desc' }
  })

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold tracking-tight">Gas Requisitions</h1>
        <Link href="/dashboard/gas/new" className="px-4 py-2 bg-indigo-600 text-white rounded text-sm hover:bg-indigo-700">
          New Requisition
        </Link>
      </div>

      <div className="bg-white shadow-sm rounded-lg border border-gray-200 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vehicle</th>
               <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Driver</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Provider</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Liters</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">KM</th>
               <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {requisitions.map((req) => (
              <tr key={req.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">#{req.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{new Date(req.date).toLocaleDateString()}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{req.vehicle.licensePlate}</td>
                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{req.driver}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{req.provider}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{req.liters}</td>
                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{req.km}</td>
                 <td className="px-6 py-4 whitespace-nowrap text-sm">
                   <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${
                    req.status === 'approved' ? 'bg-green-50 text-green-700 ring-green-600/20' :
                    req.status === 'rejected' ? 'bg-red-50 text-red-700 ring-red-600/20' :
                    'bg-yellow-50 text-yellow-700 ring-yellow-600/20'
                  }`}>
                    {req.status}
                  </span>
                 </td>
              </tr>
            ))}
             {requisitions.length === 0 && (
              <tr>
                <td colSpan={8} className="px-6 py-4 text-center text-sm text-gray-500">
                  No gas requisitions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
