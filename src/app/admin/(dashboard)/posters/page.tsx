import { createClient } from '@/lib/supabase/server';
import type { Poster } from '@/lib/types';
import { PostersManager } from '@/components/PostersManager';

export const dynamic = 'force-dynamic';

export default async function AdminPostersPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from('posters')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  return <PostersManager initialPosters={(data as Poster[]) || []} />;
}

