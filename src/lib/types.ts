export const LEAD_STATUSES = ['Novo', 'Em conversa', 'Visitou', 'Fechado'] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];

export interface Lead {
  id: number;
  name: string;
  phone: string;
  status: LeadStatus;
  createdAt: string;
  updatedAt: string;
}

export interface LeadPayload {
  name: string;
  phone: string;
  status: LeadStatus;
}
