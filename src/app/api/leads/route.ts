import { NextRequest, NextResponse } from 'next/server';
import { createLead, listLeads } from '@/lib/db';
import { LeadPayload } from '@/lib/types';

export async function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams.get('search') ?? '';
  const leads = listLeads(search);
  return NextResponse.json(leads);
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as LeadPayload;
    const lead = createLead(body);
    return NextResponse.json(lead, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'Erro ao criar lead' },
      { status: 400 },
    );
  }
}
