import { db } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const products = await db.product.findMany({
      orderBy: [{ order: 'asc' }, { name: 'asc' }],
      include: {
        category: { select: { name: true } },
      },
    });
    return NextResponse.json(products);
  } catch (error) {
    console.error('Error fetching admin products:', error);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const product = await db.product.create({
      data: {
        name: body.name,
        description: body.description || null,
        price: body.price,
        image: body.image || null,
        categoryId: body.categoryId,
        available: body.available !== undefined ? body.available : true,
        featured: body.featured || false,
        order: body.order || 0,
      },
    });
    return NextResponse.json(product);
  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}
