import { db } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const reservations = await db.reservation.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json(reservations);
  } catch (error) {
    console.error('Error fetching reservations:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, date, time, guests, notes } = body;

    // Check if time slot is already taken (max 3 reservations per slot)
    const existing = await db.reservation.count({
      where: { date, time, status: { in: ['pending', 'confirmed'] } },
    });

    if (existing >= 3) {
      return NextResponse.json(
        { error: 'Este horario ya está ocupado. Por favor selecciona otro.' },
        { status: 400 }
      );
    }

    const reservation = await db.reservation.create({
      data: { name, phone, email: email || null, date, time, guests, notes: notes || null },
    });
    return NextResponse.json(reservation);
  } catch (error) {
    console.error('Error creating reservation:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
