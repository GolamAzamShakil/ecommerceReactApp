import type { PaginationParams } from "@/types/PaginationType";
import type { ProductCategory, ProductFilter } from "@/types/ProductType";


export const productKeys = {
  all: ['products'] as const,
  lists: () => [...productKeys.all, 'list'] as const,
  list: (filters?: ProductFilter) => [...productKeys.lists(), filters] as const,
  paginated: () => [...productKeys.all, 'paginated'] as const,
  paginatedList: (params?: PaginationParams) => [...productKeys.paginated(), params] as const,
  details: () => [...productKeys.all, 'detail'] as const,
  detail: (id: string) => [...productKeys.details(), id] as const,
  category: (category: ProductCategory) => [...productKeys.all, 'category', category] as const,
};