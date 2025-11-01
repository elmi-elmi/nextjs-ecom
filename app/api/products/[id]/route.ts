

import { NextResponse } from 'next/server';
import {getMockProducts} from '@/lib/mock-data';
const mockProducts: Product[] = getMockProducts()
import {Product, productSchema} from '@/schemas/product.schema';


/**
 * GET /api/products/[id] - Fetch single product by ID
 */
export async function GET(
    _request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        await new Promise((resolve) => setTimeout(resolve, 300));

        const product = mockProducts.find((p) => p.id === id);

        if (!product) {
            return NextResponse.json(
                { error: 'Product not found' },
                { status: 404 }
            );
        }

        const validatedProduct = productSchema.parse(product);

        return NextResponse.json(validatedProduct);
    } catch (error) {
        console.error('Error fetching product:', error);
        return NextResponse.json(
            { error: 'Failed to fetch product' },
            { status: 500 }
        );
    }
}