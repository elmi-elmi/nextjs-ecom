import {getMockProducts} from '@/lib/mock-data';
import { NextRequest, NextResponse } from 'next/server';
import {Product, productsResponseSchema} from '@/schemas/product.schema';

const PAGE_SIZE = 12;

const mockProducts: Product[] = getMockProducts()

/**
 * GET /api/products - Fetch paginated products list
 */
export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const page = parseInt(searchParams.get('page') || '12', 10);

        if (page < 1) {
            return NextResponse.json(
                { error: 'Invalid page number' },
                { status: 400 }
            );
        }

        // await new Promise((resolve) => setTimeout(resolve, 500));

        const startIndex = (page - 1) * PAGE_SIZE;
        const endIndex = startIndex + PAGE_SIZE;
        const paginatedProducts = mockProducts.slice(startIndex, endIndex);
        const hasMore = endIndex < mockProducts.length;

        const response = productsResponseSchema.parse({
            products: paginatedProducts,
            total: mockProducts.length,
            page,
            pageSize: PAGE_SIZE,
            hasMore,
        });

        return NextResponse.json(response);
    } catch (error) {
        console.error('Error fetching products:', error);
        return NextResponse.json(
            { error: 'Failed to fetch products' },
            { status: 500 }
        );
    }
}