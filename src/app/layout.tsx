import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cadastro de Leads',
  description: 'App simples em Next.js + SQLite para cadastro de leads/clientes',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
