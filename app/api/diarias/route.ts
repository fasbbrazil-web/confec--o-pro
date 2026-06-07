import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET() {
  try {
    const diarias = await db.diarias.getAll();
    return NextResponse.json(diarias);
  } catch (error) {
    console.error('Error fetching diarias:', error);
    return NextResponse.json({ error: 'Erro ao buscar diárias' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newDiaria = await db.diarias.create(body);
    return NextResponse.json(newDiaria, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao criar diária' }, { status: 400 });
  }
}
