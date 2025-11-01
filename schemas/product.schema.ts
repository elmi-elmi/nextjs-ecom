import { z } from 'zod';

export const productSchema = z.object({
    id: z.string().min(1),
    name: z.string().min(1),
    price: z.number().positive(),
    imageUrl: z.url(),
    description: z.string().min(1),
});


export const productsResponseSchema = z.object({
    products: z.array(productSchema),
    total: z.number().nonnegative(),
    page: z.number().positive(),
    pageSize: z.number().positive(),
    hasMore: z.boolean(),
});

export type Product = z.infer<typeof productSchema>;
export type ProductsResponse = z.infer<typeof productsResponseSchema>;