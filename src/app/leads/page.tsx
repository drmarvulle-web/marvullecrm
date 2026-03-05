import { LeadList } from '@/components/LeadList';
import { listLeads } from '@/lib/db';

export const dynamic = 'force-dynamic';

export default function LeadsPage() {
  const leads = listLeads();
  return <LeadList initialLeads={leads} />;
}
