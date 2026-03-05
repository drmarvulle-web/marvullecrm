import Database from 'better-sqlite3';
import path from 'node:path';
import fs from 'node:fs';
import { LEAD_STATUSES, Lead, LeadPayload } from './types';

const dataDir = path.join(process.cwd(), 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'leads.sqlite');
const db = new Database(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS leads (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    status TEXT NOT NULL CHECK(status IN ('Novo', 'Em conversa', 'Visitou', 'Fechado')),
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`);

const mapLead = (row: any): Lead => ({
  id: row.id,
  name: row.name,
  phone: row.phone,
  status: row.status,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
});

export function listLeads(search?: string): Lead[] {
  if (search?.trim()) {
    const query = `%${search.trim()}%`;
    const stmt = db.prepare(
      `SELECT * FROM leads
       WHERE name LIKE ? OR phone LIKE ?
       ORDER BY updated_at DESC`,
    );
    return stmt.all(query, query).map(mapLead);
  }

  return db
    .prepare('SELECT * FROM leads ORDER BY updated_at DESC')
    .all()
    .map(mapLead);
}

export function getLeadById(id: number): Lead | undefined {
  const stmt = db.prepare('SELECT * FROM leads WHERE id = ?');
  const row = stmt.get(id);
  return row ? mapLead(row) : undefined;
}

export function createLead(payload: LeadPayload): Lead {
  validateLead(payload);
  const now = new Date().toISOString();
  const stmt = db.prepare(
    `INSERT INTO leads (name, phone, status, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?)`,
  );
  const result = stmt.run(payload.name.trim(), payload.phone.trim(), payload.status, now, now);
  return getLeadById(Number(result.lastInsertRowid)) as Lead;
}

export function updateLead(id: number, payload: LeadPayload): Lead | undefined {
  validateLead(payload);
  const now = new Date().toISOString();
  const stmt = db.prepare(
    `UPDATE leads
     SET name = ?, phone = ?, status = ?, updated_at = ?
     WHERE id = ?`,
  );
  const result = stmt.run(payload.name.trim(), payload.phone.trim(), payload.status, now, id);
  if (result.changes === 0) return undefined;
  return getLeadById(id);
}

function validateLead(payload: LeadPayload) {
  if (!payload.name?.trim()) throw new Error('Nome é obrigatório');
  if (!payload.phone?.trim()) throw new Error('Telefone é obrigatório');
  if (!LEAD_STATUSES.includes(payload.status)) throw new Error('Status inválido');
}
