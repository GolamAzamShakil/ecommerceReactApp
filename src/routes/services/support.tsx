import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/services/support')({
  component: Support,
})

function Support() {
  return (
    <div>
      <h2 className="text-2xl font-semibold">Support Services</h2>
      <p className="mt-4 text-gray-600">
        Get help when you need it with our comprehensive support services.
      </p>
      <div className="mt-6 grid md:grid-cols-2 gap-6">
        <div className="border p-4 rounded">
          <h3 className="text-lg font-semibold">Technical Support</h3>
          <p className="text-gray-600 mt-2">24/7 technical assistance for all your needs</p>
          <p className="text-sm text-blue-600 mt-2">Available 24/7</p>
        </div>
        <div className="border p-4 rounded">
          <h3 className="text-lg font-semibold">Customer Success</h3>
          <p className="text-gray-600 mt-2">Dedicated success managers to help you succeed</p>
          <p className="text-sm text-blue-600 mt-2">Business hours</p>
        </div>
      </div>
      <button className="mt-6 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
        Contact Support
      </button>
    </div>
  )
}