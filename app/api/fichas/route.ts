import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const fichas = await db.fichas.getAll();
    return NextResponse.json(fichas);
  } catch (error) {
    console.error('Error fetching fichas:', error);
    return NextResponse.json({ error: 'Erro ao buscar fichas técnicas' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newFicha = await db.fichas.create(body);
    return NextResponse.json(newFicha, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao criar ficha técnica' }, { status: 400 });
  }
}
