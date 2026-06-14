import { db } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const extras = await db.extra.findMany({
      orderBy: [{ group: 'asc' }, { name: 'asc' }],
    });
    return NextResponse.json(extras);
  } catch (error) {
    console.error('Error fetching extras:', error);
    return NextResponse.json({ error: 'Failed to fetch extras' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const extra = await db.extra.create({
      data: {
        name: body.name,
        price: body.price,
        group: body.group || 'general',
        available: body.available !== undefined ? body.available : true,
      },
    });
    return NextResponse.json(extra);
  } catch (error) {
    console.error('Error creating extra:', error);
    return NextResponse.json({ error: 'Failed to create extra' }, { status: 500 });
  }
}
