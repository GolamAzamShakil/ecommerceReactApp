import { apiClient } from "@/lib/api/ApiClient";
import type { PaginatedResponse, PaginationParams } from "@/types/PaginationType";
import type { CreateProductRequest, Product, ProductCategory, ProductFilter, UpdateProductRequest } from "@/types/ProductType";


export const productService = {
  // Get all products with optional filters
  getProducts: async (filters?: ProductFilter): Promise<Product[]> => {
    const params = new URLSearchParams();
    if (filters?.category) params.append('category', filters.category);
    if (filters?.minAvailability) params.append('minAvailability', filters.minAvailability.toString());
    if (filters?.searchTerm) params.append('search', filters.searchTerm);
    
    const { data } = await apiClient.get<Product[]>(`/products?${params.toString()}`);
    console.log ("\nfrom product service getProducts, params- ", params + " data- ", data)
    return data;
  },

  // Get paginated products
  getPaginatedProducts: async (params?: PaginationParams): Promise<PaginatedResponse<Product>> => {
    const queryParams = new URLSearchParams();
    if (params?.page) queryParams.append('page', params.page.toString());
    if (params?.limit) queryParams.append('limit', params.limit.toString());
    if (params?.sortBy) queryParams.append('sortBy', params.sortBy);
    if (params?.sortOrder) queryParams.append('sortOrder', params.sortOrder);
    
    const { data } = await apiClient.get<PaginatedResponse<Product>>(`/products/paginated?${queryParams.toString()}`);
    console.log ("\nfrom product service getPaginatedProducts, queryParams- ", queryParams + " data- ", data)
    return data;
  },

  // Get single product by ID
  getProductById: async (id: string): Promise<Product> => {
    const { data } = await apiClient.get<Product>(`/products/${id}`);
    return data;
  },

  // Get products by category
  getProductsByCategory: async (category: ProductCategory): Promise<Product[]> => {
    const { data } = await apiClient.get<Product[]>(`/products/category/${category}`);
    return data;
  },

  // Create new product
  createProduct: async (product: CreateProductRequest): Promise<Product> => {
    const { data } = await apiClient.post<Product>('/products', product);
    return data;
  },

  // Update existing product
  updateProduct: async (id: string, updates: UpdateProductRequest): Promise<Product> => {
    const { data } = await apiClient.patch<Product>(`/products/${id}`, updates);
    return data;
  },

  // Delete product
  deleteProduct: async (id: string): Promise<void> => {
    await apiClient.delete(`/products/${id}`);
  },

  // Bulk operations
  bulkUpdateAvailability: async (ids: string[], availability: number): Promise<Product[]> => {
    const { data } = await apiClient.patch<Product[]>('/products/bulk/availability', {
      productIds: ids,
      availability
    });
    return data;
  }
};