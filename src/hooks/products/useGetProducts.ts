import { productKeys } from "@/lib/api/QueryKeys";
import { productService } from "@/services/product.service";
import type { PaginationParams } from "@/types/PaginationType";
import type { ProductCategory, ProductFilter } from "@/types/ProductType";
import { useInfiniteQuery, useQueries, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";


// Get all products with filters
export function useProducts(filters?: ProductFilter) {
  console.log ("\nfrom useProducts hook")
  return useQuery({
    queryKey: productKeys.list(filters),
    queryFn: () => productService.getProducts(filters),
    staleTime: 3 * 60 * 1000, // 3 minutes
    enabled: true,
  });
}

// Get paginated products
export function usePaginatedProducts(params?: PaginationParams) {
  console.log ("\nfrom usePaginatedProducts hook")
  return useQuery({
    queryKey: productKeys.paginatedList(params),
    queryFn: () => productService.getPaginatedProducts(params),
    staleTime: 3 * 60 * 1000,
    placeholderData: (previousData) => previousData, // Keep previous data while fetching
  });
}

// Get paginated products with infinite scroll
export function useInfiniteProducts(initialLimit: number = 10, sortBy?: string, sortOrder?: 'asc' | 'desc') {
  return useInfiniteQuery({
    queryKey: [...productKeys.paginated(), 'infinite', { limit: initialLimit, sortBy, sortOrder }],
    queryFn: ({ pageParam = 1 }) =>
      productService.getPaginatedProducts({
        page: pageParam,
        limit: initialLimit,
        sortBy,
        sortOrder,
      }),
    getNextPageParam: (lastPage) => {
      return lastPage.pagination.hasNextPage
        ? lastPage.pagination.currentPage + 1
        : undefined;
    },
    getPreviousPageParam: (firstPage) => {
      return firstPage.pagination.hasPreviousPage
        ? firstPage.pagination.currentPage - 1
        : undefined;
    },
    initialPageParam: 1,
    staleTime: 3 * 60 * 1000,
  });
}

// Hook for managing pagination state
export function usePaginationState(initialPage: number = 1, initialLimit: number = 10) {
  const [page, setPage] = useState(initialPage);
  const [limit, setLimit] = useState(initialLimit);
  const [sortBy, setSortBy] = useState<string | undefined>();
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const params: PaginationParams = { page, limit, sortBy, sortOrder };
  const query = usePaginatedProducts(params);

  const goToPage = (newPage: number) => {
    if (newPage >= 1 && (!query.data || newPage <= query.data.pagination.totalPages)) {
      setPage(newPage);
    }
  };

  const nextPage = () => {
    if (query.data?.pagination.hasNextPage) {
      setPage((prev) => prev + 1);
    }
  };

  const previousPage = () => {
    if (query.data?.pagination.hasPreviousPage) {
      setPage((prev) => prev - 1);
    }
  };

  const changeLimit = (newLimit: number) => {
    setLimit(newLimit);
    setPage(1); // Reset to first page when changing limit
  };

  const changeSorting = (newSortBy: string, newSortOrder: 'asc' | 'desc' = 'asc') => {
    setSortBy(newSortBy);
    setSortOrder(newSortOrder);
    setPage(1); // Reset to first page when changing sort
  };

  console.log ("\nfrom usePaginationState hook and result of query= ", query)

  return {
    ...query,
    page,
    limit,
    sortBy,
    sortOrder,
    goToPage,
    nextPage,
    previousPage,
    changeLimit,
    changeSorting,
    pagination: query.data?.pagination,
  };
}

// Get single product by ID
export function useProduct(id: string, enabled = true) {
  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: () => productService.getProductById(id),
    enabled: enabled && !!id,
    staleTime: 5 * 60 * 1000,
  });
}

// Get products by category
export function useProductsByCategory(category: ProductCategory, enabled = true) {
  return useQuery({
    queryKey: productKeys.category(category),
    queryFn: () => productService.getProductsByCategory(category),
    enabled: enabled && !!category,
    staleTime: 3 * 60 * 1000,
  });
}

// Get multiple products by IDs
export function useProductsByIds(ids: string[]) {
  return useQueries({
    queries: ids.map((id) => ({
      queryKey: productKeys.detail(id),
      queryFn: () => productService.getProductById(id),
      staleTime: 5 * 60 * 1000,
    })),
  });
}

// Prefetch product for hover/navigation
export function usePrefetchProduct() {
  const queryClient = useQueryClient();

  return (id: string) => {
    queryClient.prefetchQuery({
      queryKey: productKeys.detail(id),
      queryFn: () => productService.getProductById(id),
      staleTime: 5 * 60 * 1000,
    });
  };
}