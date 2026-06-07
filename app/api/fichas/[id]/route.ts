import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const ficha = await db.fichas.getById(id);
  if (!ficha) {
    return NextResponse.json({ error: 'Ficha técnica não encontrada' }, { status: 404 });
  }
  return NextResponse.json(ficha);
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const updatedFicha = await db.fichas.update(id, body);
    if (!updatedFicha) {
      return NextResponse.json({ error: 'Ficha técnica não encontrada' }, { status: 404 });
    }
    return NextResponse.json(updatedFicha);
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao atualizar ficha técnica' }, { status: 400 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const deleted = await db.fichas.delete(id);
  if (!deleted) {
    return NextResponse.json({ error: 'Ficha técnica não encontrada' }, { status: 404 });
  }
  return NextResponse.json({ message: 'Ficha técnica excluída com sucesso' });
}
