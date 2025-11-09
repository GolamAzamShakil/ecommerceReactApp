import { Apple, Home, Package, Shirt, Zap } from "lucide-react";

export const ProductCategory = {
  ELECTRONICS: "electronics",
  CLOTHINGS: "clothings",
  APPLIANCES: "appliances",
  GROCERIES: "groceries",
  BOOKS: "books"
} as const;

export type ProductCategory = typeof ProductCategory[keyof typeof ProductCategory];

export interface ProductFilter {
  category?: ProductCategory;
  minAvailability?: number;
  searchTerm?: string;
}

export interface ProductDetails {
  _id?: string;
  productAltId?: string;
  productCategory: ProductCategory;
  productAvailability: number;
  productImageLink?: string;
}

export interface Product {
  _id: string;
  productId: string;
  productName?: string;
  productDetails: ProductDetails;
}
export interface ProductCardProps {
  product: Product;
}

export interface CategoryFilterProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  categories: string[];
}

export interface CreateProductRequest {
  productId: string;
  productName?: string;
  productDetails: Omit<ProductDetails, '_id'>;
}

export interface UpdateProductRequest {
  productName?: string;
  productDetails?: Partial<ProductDetails>;
}

export const CategoryIcons = {
  [ProductCategory.ELECTRONICS]: Zap,
  [ProductCategory.CLOTHINGS]: Shirt,
  [ProductCategory.APPLIANCES]: Home,
  [ProductCategory.GROCERIES]: Apple,
  [ProductCategory.BOOKS]: Package
};

export const CategoryColors = {
  [ProductCategory.ELECTRONICS]: "bg-blue-100 text-blue-800 hover:bg-blue-200",
  [ProductCategory.CLOTHINGS]: "bg-purple-100 text-purple-800 hover:bg-purple-200",
  [ProductCategory.APPLIANCES]: "bg-green-100 text-green-800 hover:bg-green-200",
  [ProductCategory.GROCERIES]: "bg-orange-100 text-orange-800 hover:bg-orange-200",
  [ProductCategory.BOOKS]: "bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
};