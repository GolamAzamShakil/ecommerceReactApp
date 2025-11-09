import { ProductsData } from "@/data/products";
import ProductCard from "@/view/ProductPage";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";

export const Route = createFileRoute("/products/$productId")({
  component: Product,
  notFoundComponent: () => {
    return (
      <div>
        <h2>Product Not Found</h2>
        <p>The product you're looking for doesn't exist.</p>
        <Link to="/products" className="">
          ← Back to Products
        </Link>
      </div>
    );
  },
  loader: ({ params }) => {
    const product = ProductsData.find((p) => p.id === params.productId);
    if (!product) {
      throw notFound();
    }
    return { product };
  },
});

function Product() {
  const { product } = Route.useLoaderData();
  //const { productId } = Route.useParams()

  return (
    <>
      <ProductCard product={product} />
    </>
  );
}
