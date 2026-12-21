import { redirect } from 'next/navigation';
import Link from 'next/link';
import { createClient, isSupabaseConfigured } from '@/lib/supabase/server';
import { AdminShell } from '@/components/AdminShell';

export const dynamic = 'force-dynamic';

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!isSupabaseConfigured()) {
    return (
      <div className="min-h-screen bg-[#f4f4f4] flex items-center justify-center p-4">
        <div className="max-w-lg w-full bg-white rounded-md shadow border border-neutral-200 p-8 text-center">
          <h1 className="font-heading text-xl font-bold uppercase text-brand mb-2">
            Supabase Not Connected Yet
          </h1>
          <p className="text-sm text-neutral-600 mb-6">
            Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and{' '}
            <code>NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code> to <code>.env.local</code>, then
            restart the dev server.
          </p>
          <Link
            href="/"
            className="inline-flex px-5 py-2.5 bg-brand text-white text-xs font-bold uppercase tracking-wider rounded"
          >
            Back to Website
          </Link>
        </div>
      </div>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/admin/login');
  }

  const { data: adminRow } = await supabase
    .from('admin_users')
    .select('user_id')
    .eq('user_id', user.id)
    .maybeSingle();

  if (!adminRow) {
    redirect('/admin/login');
  }

  return <AdminShell userEmail={user.email || 'Admin'}>{children}</AdminShell>;
}

