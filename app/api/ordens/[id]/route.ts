import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const order = await db.orders.getById(id);
  if (!order) {
    return NextResponse.json({ error: 'Ordem não encontrada' }, { status: 404 });
  }
  return NextResponse.json(order);
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const updatedOrder = await db.orders.update(id, body);
    if (!updatedOrder) {
      return NextResponse.json({ error: 'Ordem não encontrada' }, { status: 404 });
    }
    return NextResponse.json(updatedOrder);
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao atualizar ordem' }, { status: 400 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const deleted = await db.orders.delete(id);
  if (!deleted) {
    return NextResponse.json({ error: 'Ordem não encontrada' }, { status: 404 });
  }
  return NextResponse.json({ message: 'Ordem excluída com sucesso' });
}
