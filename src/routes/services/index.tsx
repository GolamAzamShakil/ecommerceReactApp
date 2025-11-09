import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/services/')({
  component: ServicesOverview,
})

function ServicesOverview() {
  return (
    <div>
      <h2 className="text-2xl font-semibold">Services Overview</h2>
      <p className="mt-4 text-gray-600">
        We offer comprehensive services to help your business grow and succeed.
        Choose from our range of professional services below.
      </p>
      <div className="mt-6 grid md:grid-cols-3 gap-4">
        <div className="border p-4 rounded">
          <h3 className="font-semibold">Consulting</h3>
          <p className="text-sm text-gray-600 mt-2">Strategic business consulting</p>
        </div>
        <div className="border p-4 rounded">
          <h3 className="font-semibold">Support</h3>
          <p className="text-sm text-gray-600 mt-2">24/7 technical support</p>
        </div>
        <div className="border p-4 rounded">
          <h3 className="font-semibold">Training</h3>
          <p className="text-sm text-gray-600 mt-2">Professional training programs</p>
        </div>
      </div>
    </div>
  )
}