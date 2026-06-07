import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const diaria = await db.diarias.getById(id);
  if (!diaria) {
    return NextResponse.json({ error: 'Diária não encontrada' }, { status: 404 });
  }
  return NextResponse.json(diaria);
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const updatedDiaria = await db.diarias.update(id, body);
    if (!updatedDiaria) {
      return NextResponse.json({ error: 'Diária não encontrada' }, { status: 404 });
    }
    return NextResponse.json(updatedDiaria);
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao atualizar diária' }, { status: 400 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const deleted = await db.diarias.delete(id);
  if (!deleted) {
    return NextResponse.json({ error: 'Diária não encontrada' }, { status: 404 });
  }
  return NextResponse.json({ message: 'Diária excluída com sucesso' });
}
