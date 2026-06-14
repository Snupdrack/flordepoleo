import { db } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const categoryId = searchParams.get('categoryId');
    const featured = searchParams.get('featured');

    const where: Record<string, unknown> = { available: true };
    if (categoryId) where.categoryId = categoryId;
    if (featured === 'true') where.featured = true;

    const products = await db.product.findMany({
      where,
      orderBy: { order: 'asc' },
      include: {
        category: true,
        ingredients: {
          include: { ingredient: true },
        },
        extras: {
          include: { extra: true },
        },
      },
    });
    return NextResponse.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}
