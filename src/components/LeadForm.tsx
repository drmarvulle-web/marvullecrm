'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { LEAD_STATUSES, Lead, LeadStatus } from '@/lib/types';

interface LeadFormProps {
  initialLead?: Lead;
}

export function LeadForm({ initialLead }: LeadFormProps) {
  const router = useRouter();
  const [name, setName] = useState(initialLead?.name ?? '');
  const [phone, setPhone] = useState(initialLead?.phone ?? '');
  const [status, setStatus] = useState<LeadStatus>(initialLead?.status ?? 'Novo');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setLoading(true);

    const payload = { name, phone, status };
    const endpoint = initialLead ? `/api/leads/${initialLead.id}` : '/api/leads';
    const method = initialLead ? 'PUT' : 'POST';

    const response = await fetch(endpoint, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    setLoading(false);

    if (!response.ok) {
      const body = (await response.json()) as { message?: string };
      setError(body.message ?? 'Erro ao salvar lead.');
      return;
    }

    router.push('/leads');
    router.refresh();
  }

  return (
    <form className="card form" onSubmit={onSubmit}>
      <h1>{initialLead ? 'Editar lead' : 'Novo lead'}</h1>

      <label>
        Nome
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ex.: Maria Silva" />
      </label>

      <label>
        Telefone
        <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Ex.: (11) 99999-9999" />
      </label>

      <label>
        Status
        <select value={status} onChange={(e) => setStatus(e.target.value as LeadStatus)}>
          {LEAD_STATUSES.map((leadStatus) => (
            <option key={leadStatus} value={leadStatus}>
              {leadStatus}
            </option>
          ))}
        </select>
      </label>

      {error && <p className="error">{error}</p>}

      <div className="formActions">
        <button type="button" className="secondary" onClick={() => router.push('/leads')}>
          Cancelar
        </button>
        <button type="submit" disabled={loading}>
          {loading ? 'Salvando...' : 'Salvar'}
        </button>
      </div>
    </form>
  );
}
