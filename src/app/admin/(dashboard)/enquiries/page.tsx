import { createClient } from '@/lib/supabase/server';
import type { Enquiry } from '@/lib/types';
import { EnquiriesManager } from '@/components/EnquiriesManager';

export const dynamic = 'force-dynamic';

export default async function AdminEnquiriesPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from('enquiries')
    .select('*')
    .order('created_at', { ascending: false });

  return <EnquiriesManager initialEnquiries={(data as Enquiry[]) || []} />;
}

