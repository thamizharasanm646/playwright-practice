import { z } from 'zod';

const CategorySchema = z.object({
  name: z.string(),
  slug: z.string(),
});

const BrandSchema = z.object({
  name: z.string(),
});

const ProductSchema = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number(),
  co2_rating: z.string(),
  in_stock: z.boolean(),
  category: CategorySchema,
  brand: BrandSchema,
});

export const ProductsResponseSchema = z.object({
  current_page: z.number(),
  from: z.number(),
  last_page: z.number(),
  per_page: z.number(),
  to: z.number(),
  total: z.number(),
  data: z.array(ProductSchema),
});

export type ProductsResponse = z.infer<typeof ProductsResponseSchema>;
