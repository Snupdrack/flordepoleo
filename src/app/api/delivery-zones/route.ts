import { db } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const zones = await db.deliveryZone.findMany({
      where: { active: true },
      orderBy: { price: 'asc' },
    });
    return NextResponse.json(zones);
  } catch (error) {
    console.error('Error fetching delivery zones:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
