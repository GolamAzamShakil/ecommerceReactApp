import { ProductCategory } from '@/types/ProductType';
import { z } from 'zod';

export const productDetailsSchema = z.object({
  productAltId: z.string().optional(),
  productCategory: z.enum([
    ProductCategory.ELECTRONICS,
    ProductCategory.CLOTHINGS,
    ProductCategory.APPLIANCES,
    ProductCategory.GROCERIES,
    ProductCategory.BOOKS,
  ]),
  productAvailability: z.number().min(0).max(10000),
  productImageLink: z.string().url().optional().or(z.literal('')),
});

export const createProductSchema = z.object({
  productId: z.string().min(1, 'Product ID is required'),
  productName: z.string().min(1, 'Product name is required').optional(),
  productDetails: productDetailsSchema,
});

export const updateProductSchema = z.object({
  productName: z.string().min(1).optional(),
  productDetails: productDetailsSchema.partial().optional(),
});

export const productFilterSchema = z.object({
  category: z.enum([
    ProductCategory.ELECTRONICS,
    ProductCategory.CLOTHINGS,
    ProductCategory.APPLIANCES,
    ProductCategory.GROCERIES,
    ProductCategory.BOOKS,
  ]).optional(),
  minAvailability: z.number().min(0).optional(),
  searchTerm: z.string().optional(),
});