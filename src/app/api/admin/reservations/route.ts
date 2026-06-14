import { db } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const reservations = await db.reservation.findMany({ orderBy: { createdAt: 'desc' } });
    return NextResponse.json(reservations);
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
