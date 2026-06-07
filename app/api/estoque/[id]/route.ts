import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const material = await db.materials.getById(id);
  if (!material) {
    return NextResponse.json({ error: 'Material não encontrado' }, { status: 404 });
  }
  return NextResponse.json(material);
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const updatedMaterial = await db.materials.update(id, body);
    if (!updatedMaterial) {
      return NextResponse.json({ error: 'Material não encontrado' }, { status: 404 });
    }
    return NextResponse.json(updatedMaterial);
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao atualizar material' }, { status: 400 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const deleted = await db.materials.delete(id);
  if (!deleted) {
    return NextResponse.json({ error: 'Material não encontrado' }, { status: 404 });
  }
  return NextResponse.json({ message: 'Material excluído com sucesso' });
}
