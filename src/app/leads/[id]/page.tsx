import { notFound } from 'next/navigation';
import { LeadForm } from '@/components/LeadForm';
import { getLeadById } from '@/lib/db';

interface LeadEditPageProps {
  params: { id: string };
}

export default function LeadEditPage({ params }: LeadEditPageProps) {
  const id = Number(params.id);
  if (Number.isNaN(id)) notFound();

  const lead = getLeadById(id);
  if (!lead) notFound();

  return (
    <main className="page">
      <LeadForm initialLead={lead} />
    </main>
  );
}
