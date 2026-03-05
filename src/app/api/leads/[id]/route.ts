import { NextRequest, NextResponse } from 'next/server';
import { getLeadById, updateLead } from '@/lib/db';
import { LeadPayload } from '@/lib/types';

interface Params {
  params: { id: string };
}

export async function GET(_: NextRequest, { params }: Params) {
  const id = Number(params.id);
  if (Number.isNaN(id)) {
    return NextResponse.json({ message: 'ID inválido' }, { status: 400 });
  }

  const lead = getLeadById(id);
  if (!lead) {
    return NextResponse.json({ message: 'Lead não encontrado' }, { status: 404 });
  }

  return NextResponse.json(lead);
}

export async function PUT(request: NextRequest, { params }: Params) {
  const id = Number(params.id);
  if (Number.isNaN(id)) {
    return NextResponse.json({ message: 'ID inválido' }, { status: 400 });
  }

  try {
    const body = (await request.json()) as LeadPayload;
    const updated = updateLead(id, body);

    if (!updated) {
      return NextResponse.json({ message: 'Lead não encontrado' }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'Erro ao atualizar lead' },
      { status: 400 },
    );
  }
}
