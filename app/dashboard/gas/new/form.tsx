'use client'

import { useActionState } from 'react'
import { addGasRequisition } from '@/app/actions'
import Link from 'next/link'

export default function NewGasForm({ vehicles }: { vehicles: any[] }) {
  const [state, formAction, isPending] = useActionState(addGasRequisition, null)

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
            <label htmlFor="date" className="block text-sm font-medium leading-6 text-gray-900">Date</label>
            <div className="mt-2">
                <input type="date" name="date" id="date" required defaultValue={new Date().toISOString().split('T')[0]}
                 className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 px-3" />
            </div>
        </div>

         <div className="sm:col-span-3">
            <label htmlFor="driver" className="block text-sm font-medium leading-6 text-gray-900">Driver Name</label>
            <div className="mt-2">
                <input type="text" name="driver" id="driver" required
                  className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 px-3" />
            </div>
        </div>

        <div className="sm:col-span-3">
            <label htmlFor="provider" className="block text-sm font-medium leading-6 text-gray-900">Provider/Gas Station</label>
            <div className="mt-2">
                <input type="text" name="provider" id="provider" required
                  className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 px-3" />
            </div>
        </div>

         <div className="sm:col-span-3">
            <label htmlFor="km" className="block text-sm font-medium leading-6 text-gray-900">Current Odometer (KM)</label>
            <div className="mt-2">
                <input type="number" name="km" id="km" required min="0" defaultValue="0"
                 className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 px-3" />
            </div>
        </div>

        <div className="sm:col-span-3">
            <label htmlFor="liters" className="block text-sm font-medium leading-6 text-gray-900">Liters</label>
            <div className="mt-2">
                <input type="number" name="liters" id="liters" step="0.01" min="0" required
                 className="block w-full rounded-md border-0 py-1.5 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6 px-3" />
            </div>
        </div>
       </div>

        {state?.error && (
          <p className="text-red-500 text-sm">{state.error}</p>
        )}

       <div className="flex items-center justify-end gap-x-6">
            <Link href="/dashboard/gas" className="text-sm font-semibold leading-6 text-gray-900">Cancel</Link>
            <button type="submit" disabled={isPending} className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 disabled:opacity-50">
              {isPending ? 'Saving...' : 'Submit Requisition'}
            </button>
       </div>
    </form>
  )
}
