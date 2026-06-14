import { db } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const categories = await db.category.findMany({
      where: { active: true },
      orderBy: { order: 'asc' },
      include: {
        products: {
          where: { available: true },
          orderBy: { order: 'asc' },
          include: {
            ingredients: {
              include: { ingredient: true },
            },
            extras: {
              include: { extra: true },
            },
          },
        },
      },
    });
    return NextResponse.json(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    return NextResponse.json({ error: 'Failed to fetch categories' }, { status: 500 });
  }
}
