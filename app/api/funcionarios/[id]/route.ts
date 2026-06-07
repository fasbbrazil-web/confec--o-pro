import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const employee = await db.employees.getById(id);
  if (!employee) {
    return NextResponse.json({ error: 'Funcionário não encontrado' }, { status: 404 });
  }
  return NextResponse.json(employee);
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const updatedEmployee = await db.employees.update(id, body);
    if (!updatedEmployee) {
      return NextResponse.json({ error: 'Funcionário não encontrado' }, { status: 404 });
    }
    return NextResponse.json(updatedEmployee);
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao atualizar funcionário' }, { status: 400 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const deleted = await db.employees.delete(id);
  if (!deleted) {
    return NextResponse.json({ error: 'Funcionário não encontrado' }, { status: 404 });
  }
  return NextResponse.json({ message: 'Funcionário excluído com sucesso' });
}
