import { db } from '@/lib/db';
import { NextResponse } from 'next/server';

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const extra = await db.extra.update({
      where: { id },
      data: {
        ...(body.name !== undefined && { name: body.name }),
        ...(body.price !== undefined && { price: body.price }),
        ...(body.group !== undefined && { group: body.group }),
        ...(body.available !== undefined && { available: body.available }),
      },
    });
    return NextResponse.json(extra);
  } catch (error) {
    console.error('Error updating extra:', error);
    return NextResponse.json({ error: 'Failed to update extra' }, { status: 500 });
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params;
    await db.extra.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting extra:', error);
    return NextResponse.json({ error: 'Failed to delete extra' }, { status: 500 });
  }
}
