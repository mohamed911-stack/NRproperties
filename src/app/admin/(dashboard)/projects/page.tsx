import { createClient } from '@/lib/supabase/server';
import type { Project } from '@/lib/types';
import { ProjectsManager } from '@/components/ProjectsManager';

export const dynamic = 'force-dynamic';

export default async function AdminProjectsPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from('projects')
    .select('*, project_images(*)')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  return <ProjectsManager initialProjects={(data as Project[]) || []} />;
}

