import { queryClient } from '@/lib/api/QueryClient'
import ProductsHomePage from '@/view/ProductsHomePage'
import { QueryClientProvider } from '@tanstack/react-query'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/products/')({
  component: Products,
})

function Products() {

  return (
    <QueryClientProvider client={queryClient}>
      <ProductsHomePage />
    </QueryClientProvider>
  )
}