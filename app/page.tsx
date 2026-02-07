import Link from 'next/link'

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-14 flex items-center border-b">
        <Link className="flex items-center justify-center font-bold" href="#">
          FleetSaas
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="#features">
            Features
          </Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="#pricing">
            Pricing
          </Link>
          <Link className="text-sm font-medium hover:underline underline-offset-4" href="/login">
            Sign In
          </Link>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                  Manage Your Fleet Efficiently
                </h1>
                <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                  Track vehicles, maintenance, and gas consumption in one place. Multi-tenant SaaS for modern companies.
                </p>
              </div>
              <div className="space-x-4">
                <Link
                  className="inline-flex h-9 items-center justify-center rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-gray-50 shadow transition-colors hover:bg-gray-900/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gray-950 disabled:pointer-events-none disabled:opacity-50 dark:bg-gray-50 dark:text-gray-900 dark:hover:bg-gray-50/90 dark:focus-visible:ring-gray-300"
                  href="/signup"
                >
                  Get Started for Free
                </Link>
                <Link
                  className="inline-flex h-9 items-center justify-center rounded-md border border-gray-200 bg-white px-4 py-2 text-sm font-medium shadow-sm transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gray-950 disabled:pointer-events-none disabled:opacity-50 dark:border-gray-800 dark:bg-gray-950 dark:hover:bg-gray-800 dark:focus-visible:ring-gray-300"
                  href="/login"
                >
                  Sign In
                </Link>
              </div>
            </div>
          </div>
        </section>
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-gray-100 dark:bg-gray-800">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3">
              <div className="space-y-2">
                <h3 className="text-xl font-bold">Vehicle Tracking</h3>
                <p className="text-gray-500 dark:text-gray-400">Keep tabs on your entire fleet's status and location history.</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold">Maintenance Alerts</h3>
                <p className="text-gray-500 dark:text-gray-400">Prevent breakdowns with timely alerts based on mileage and time.</p>
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold">Fuel Management</h3>
                <p className="text-gray-500 dark:text-gray-400">Monitor fuel consumption and approve gas requisitions.</p>
              </div>
            </div>
          </div>
        </section>
        <section id="pricing" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6 mx-auto">
             <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Pricing</h2>
                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                  Simple pricing for fleets of all sizes.
                </p>
              </div>
            </div>
            <div className="grid max-w-sm gap-8 mx-auto mt-8 md:max-w-4xl md:grid-cols-2 lg:gap-12">
               <div className="flex flex-col p-6 bg-white shadow-lg rounded-lg dark:bg-gray-800 border-2 border-transparent">
                  <h3 className="text-2xl font-bold">Free</h3>
                  <div className="mt-4 text-4xl font-bold">$0</div>
                  <ul className="mt-4 space-y-2 text-gray-500 dark:text-gray-400">
                    <li>Up to 3 Vehicles</li>
                    <li>Basic Maintenance Logs</li>
                    <li>1 User</li>
                  </ul>
                  <Link className="mt-8 block w-full py-3 px-6 border border-transparent rounded-md text-center font-medium text-white bg-indigo-600 hover:bg-indigo-700" href="/signup">Sign Up</Link>
               </div>
               <div className="flex flex-col p-6 bg-white shadow-lg rounded-lg dark:bg-gray-800 border-2 border-indigo-600 relative">
                  <span className="absolute top-0 right-0 px-3 py-1 text-xs font-semibold text-white bg-indigo-600 rounded-bl-lg rounded-tr-lg">POPULAR</span>
                  <h3 className="text-2xl font-bold">Pro</h3>
                  <div className="mt-4 text-4xl font-bold">$29 <span className="text-base font-medium text-gray-500">/mo</span></div>
                  <ul className="mt-4 space-y-2 text-gray-500 dark:text-gray-400">
                    <li>Unlimited Vehicles</li>
                    <li>Advanced Reports</li>
                    <li>Unlimited Users</li>
                    <li>Priority Support</li>
                  </ul>
                   <Link className="mt-8 block w-full py-3 px-6 border border-transparent rounded-md text-center font-medium text-white bg-indigo-600 hover:bg-indigo-700" href="/signup">Get Pro</Link>
               </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-gray-500 dark:text-gray-400">© 2026 FleetSaas Inc. All rights reserved.</p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">Terms of Service</Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">Privacy</Link>
        </nav>
      </footer>
    </div>
  )
}
