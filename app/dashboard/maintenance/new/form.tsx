'use client'

import { useActionState } from 'react'
import { addMaintenance } from '@/app/actions'
import Link from 'next/link'

export default function NewMaintenanceForm({ vehicles }: { vehicles: any[] }) {
  const [state, formAction, isPending] = useActionState(addMaintenance, null)

  return (
    <form action={formAction} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 space-y-6">
       <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-6">
        <div className="sm:col-span-3">
            <label htmlFor="vehicleId" className="block text-sm font-medium leading-6 text-gray-900">Vehicle</label>
            <div className="mt-2">
                <select id="vehicleId" name="vehicleId" required className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 px-3">
                    <option value="">Select a vehicle</option>
                    {vehicles.map(v => (
                        <option key={v.id} value={v.id}>{v.licensePlate} - {v.model}</option>
                    ))}
                </select>
            </div>
        </div>

        <div className="sm:col-span-3">
            <label htmlFor="type" className="block text-sm font-medium leading-6 text-gray-900">Type</label>
            <div className="mt-2">
                <select id="type" name="type" required className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 px-3">
                    <option value="preventive_time">Preventive (Time)</option>
                    <option value="preventive_km">Preventive (KM)</option>
                    <option value="corrective">Corrective</option>
                </select>
            </div>
        </div>

        <div className="sm:col-span-3">
            <label htmlFor="date" className="block text-sm font-medium leading-6 text-gray-900">Date</label>
            <div className="mt-2">
                <input type="date" name="date" id="date" required defaultValue={new Date().toISOString().split('T')[0]}
                 className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 px-3" />
            </div>
        </div>

         <div className="sm:col-span-3">
            <label htmlFor="kmAtMaintenance" className="block text-sm font-medium leading-6 text-gray-900">KM at Maintenance</label>
            <div className="mt-2">
                <input type="number" name="kmAtMaintenance" id="kmAtMaintenance" required min="0" defaultValue="0"
                 className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 px-3" />
            </div>
        </div>

        <div className="col-span-full">
            <label htmlFor="description" className="block text-sm font-medium leading-6 text-gray-900">Description</label>
            <div className="mt-2">
                <textarea id="description" name="description" rows={3} className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 px-3"></textarea>
            </div>
        </div>

        <div className="sm:col-span-3">
            <label htmlFor="cost" className="block text-sm font-medium leading-6 text-gray-900">Cost</label>
            <div className="mt-2">
                <input type="number" name="cost" id="cost" step="0.01" min="0"
                 className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 px-3" />
            </div>
        </div>
       </div>

        {state?.error && (
          <p className="text-red-500 text-sm">{state.error}</p>
        )}

       <div className="flex items-center justify-end gap-x-6">
            <Link href="/dashboard/maintenance" className="text-sm font-semibold leading-6 text-gray-900">Cancel</Link>
            <button type="submit" disabled={isPending} className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50">
              {isPending ? 'Saving...' : 'Save Record'}
            </button>
       </div>
    </form>
  )
}
