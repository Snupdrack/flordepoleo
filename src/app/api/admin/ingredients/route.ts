import { db } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const ingredients = await db.ingredient.findMany({
      orderBy: [{ group: 'asc' }, { name: 'asc' }],
    });
    return NextResponse.json(ingredients);
  } catch (error) {
    console.error('Error fetching ingredients:', error);
    return NextResponse.json({ error: 'Failed to fetch ingredients' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const ingredient = await db.ingredient.create({
      data: {
        name: body.name,
        price: body.price || 0,
        group: body.group || 'general',
        available: body.available !== undefined ? body.available : true,
      },
    });
    return NextResponse.json(ingredient);
  } catch (error) {
    console.error('Error creating ingredient:', error);
    return NextResponse.json({ error: 'Failed to create ingredient' }, { status: 500 });
  }
}
