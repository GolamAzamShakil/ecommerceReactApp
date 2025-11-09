import { useState } from "react";
import { ProductCategoryFilter } from "./products/ProductCategoryFilter";
import { ProductSkeleton } from "./products/ProductSkeleton";
import { Package } from "lucide-react";
import ProductCard from "./ProductPage";
import { usePaginationState, useProducts } from "@/hooks/products/useGetProducts";
import { ProductCategory } from "@/types/ProductType";
import { ProductPaginationControls } from "./products/PaginationComponent";

const ProductsHomePage = () => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const categories = Object.values(ProductCategory);
  const isPaginatedView = selectedCategory === 'all';

  const paginatedQuery = usePaginationState(1, 12);
  const filteredQuery = useProducts(
    selectedCategory !== 'all' ? { category: selectedCategory as ProductCategory } : undefined
  );
  const demoProducts = useProducts()
  console.log ("\nfrom ProductsHomePage- demoProducts", demoProducts )

  const { data, isLoading, error } = isPaginatedView 
    ? { 
        data: paginatedQuery.data?.data, 
        isLoading: paginatedQuery.isLoading, 
        error: paginatedQuery.error 
      }
    : filteredQuery;

  const handleCategoryChange = (category: string): void => {
    setSelectedCategory(category);
  };

  console.log ("\nfrom ProductsHomePage, pagi- ", data + " filtered- ", filteredQuery);
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">

        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Product Catalog
          </h1>
          <p className="text-gray-600">
            Browse our collection of {isPaginatedView ? 'all products' : selectedCategory}
          </p>
        </div>

        <ProductCategoryFilter
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          categories={categories}
        />

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <h3 className="text-red-800 font-semibold mb-2">Error Loading Products</h3>
            <p className="text-red-600">
              We couldn't load the products. Please try again later.
            </p>
          </div>
        )}

        {/* Products Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <ProductSkeleton key={i} />
            ))}
          </div>
        ) : data && data.length > 0 ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {data.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>

            {/* Pagination (only shown for "all" view) */}
            {isPaginatedView && (
              <ProductPaginationControls
                pagination={paginatedQuery.pagination}
                page={paginatedQuery.page}
                goToPage={paginatedQuery.goToPage}
                nextPage={paginatedQuery.nextPage}
                previousPage={paginatedQuery.previousPage}
              />
            )}
          </>
        ) : (
          <div className="text-center py-16">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              No Products Found
            </h3>
            <p className="text-gray-500">
              Try selecting a different category or check back later.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductsHomePage;
