'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Lead } from '@/lib/types';

interface LeadListProps {
  initialLeads: Lead[];
}

export function LeadList({ initialLeads }: LeadListProps) {
  const [search, setSearch] = useState('');

  const filteredLeads = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return initialLeads;

    return initialLeads.filter(
      (lead) =>
        lead.name.toLowerCase().includes(term) || lead.phone.toLowerCase().includes(term),
    );
  }, [initialLeads, search]);

  return (
    <section className="page">
      <div className="header">
        <h1>Cadastro de Leads/Clientes</h1>
        <Link className="button" href="/leads/new">
          + Novo lead
        </Link>
      </div>

      <div className="card">
        <input
          placeholder="Buscar por nome ou telefone"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="card tableWrap">
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>Telefone</th>
              <th>Status</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {filteredLeads.length > 0 ? (
              filteredLeads.map((lead) => (
                <tr key={lead.id}>
                  <td>{lead.name}</td>
                  <td>{lead.phone}</td>
                  <td>
                    <span className="badge">{lead.status}</span>
                  </td>
                  <td>
                    <Link href={`/leads/${lead.id}`}>Editar</Link>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="empty">
                  Nenhum lead encontrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
