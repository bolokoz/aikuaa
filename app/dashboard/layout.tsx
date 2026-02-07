import { getCurrentUser } from '@/lib/auth'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { logout } from '@/app/actions'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await getCurrentUser()

  if (!user) {
    redirect('/login')
  }

  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-gray-900 text-white flex flex-col fixed h-full">
        <div className="h-16 flex items-center justify-center font-bold text-xl border-b border-gray-800">
          FleetSaas
        </div>
        <div className="p-4 text-sm text-gray-400">
          {user.tenant.name}
        </div>
        <nav className="flex-1 px-2 py-4 space-y-2 overflow-y-auto">
          <Link href="/dashboard" className="block px-4 py-2 hover:bg-gray-800 rounded transition-colors">
            Overview
          </Link>
          <Link href="/dashboard/vehicles" className="block px-4 py-2 hover:bg-gray-800 rounded transition-colors">
            Vehicles
          </Link>
          <Link href="/dashboard/maintenance" className="block px-4 py-2 hover:bg-gray-800 rounded transition-colors">
            Maintenance
          </Link>
          <Link href="/dashboard/gas" className="block px-4 py-2 hover:bg-gray-800 rounded transition-colors">
            Gas Requisitions
          </Link>
        </nav>
        <div className="p-4 border-t border-gray-800">
          <div className="flex items-center gap-2 mb-4">
             <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center text-xs font-bold shrink-0">
               {user.email[0].toUpperCase()}
             </div>
             <div className="text-sm overflow-hidden">
               <div className="font-medium truncate">{user.role}</div>
               <div className="text-gray-500 text-xs truncate">{user.email}</div>
             </div>
          </div>
          <form action={logout}>
            <button className="w-full text-left px-4 py-2 hover:bg-gray-800 rounded text-sm text-red-400 transition-colors">
              Sign Out
            </button>
          </form>
        </div>
      </aside>
      <main className="flex-1 bg-gray-50 ml-64">
        <div className="h-16 bg-white shadow-sm flex items-center px-6 sticky top-0 z-10">
          <h1 className="text-xl font-semibold text-gray-800">Dashboard</h1>
        </div>
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  )
}
