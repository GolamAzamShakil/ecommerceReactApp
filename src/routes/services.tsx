import { createFileRoute, Link, Outlet } from '@tanstack/react-router'

export const Route = createFileRoute('/services')({
  component: Services,
})

function Services() {
  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold">Services</h1>
      
      {/* Nested navigation */}
      <div className="mt-4 flex gap-4 border-b pb-2">
        <Link
          to="/services"
          className="px-3 py-1 rounded [&.active]:bg-blue-100 [&.active]:text-blue-800"
          activeOptions={{ exact: true }}
        >
          Overview
        </Link>
        {/* <Link
          to="/services/consulting"
          className="px-3 py-1 rounded [&.active]:bg-blue-100 [&.active]:text-blue-800"
        >
          Consulting
        </Link> */}
        <Link
          to="/services/support"
          className="px-3 py-1 rounded [&.active]:bg-blue-100 [&.active]:text-blue-800"
        >
          Support
        </Link>
        {/* <Link
          to="/services/training"
          className="px-3 py-1 rounded [&.active]:bg-blue-100 [&.active]:text-blue-800"
        >
          Training
        </Link> */}
      </div>

      {/* Nested routes will be rendered here */}
      <div className="mt-6">
        <Outlet />
      </div>
    </div>
  )
}