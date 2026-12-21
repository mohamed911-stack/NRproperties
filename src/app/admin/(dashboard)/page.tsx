import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ImageIcon,
  MessageSquare,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export default async function AdminOverviewPage() {
  const supabase = await createClient();

  const [
    { count: ongoingCount },
    { count: completedCount },
    { count: postersCount },
    { count: newEnquiriesCount },
    { data: recentEnquiries },
  ] = await Promise.all([
    supabase
      .from('projects')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'ongoing'),
    supabase
      .from('projects')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'completed'),
    supabase
      .from('posters')
      .select('*', { count: 'exact', head: true })
      .eq('is_active', true),
    supabase
      .from('enquiries')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'new'),
    supabase
      .from('enquiries')
      .select('id, name, phone, project_title, source, status, created_at')
      .order('created_at', { ascending: false })
      .limit(6),
  ]);

  const cards = [
    {
      label: 'Ongoing Projects',
      value: ongoingCount ?? 0,
      href: '/admin/projects',
      icon: Building2,
      color: 'bg-brand text-white',
    },
    {
      label: 'Completed Projects',
      value: completedCount ?? 0,
      href: '/admin/projects',
      icon: CheckCircle2,
      color: 'bg-emerald-700 text-white',
    },
    {
      label: 'Active Hero Posters',
      value: postersCount ?? 0,
      href: '/admin/posters',
      icon: ImageIcon,
      color: 'bg-neutral-900 text-white',
    },
    {
      label: 'New Enquiries',
      value: newEnquiriesCount ?? 0,
      href: '/admin/enquiries',
      icon: MessageSquare,
      color: 'bg-amber-600 text-white',
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-bold uppercase tracking-wider text-neutral-900">
          Dashboard Overview
        </h1>
        <p className="text-sm text-neutral-600 mt-1">
          Manage your Home page hero posters, properties, and customer enquiries.
        </p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="bg-white p-5 rounded border border-neutral-200 shadow-sm hover:border-brand transition-colors flex items-center gap-4"
            >
              <div className={`w-12 h-12 rounded flex items-center justify-center shrink-0 ${card.color}`}>
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-bold text-neutral-900">{card.value}</div>
                <div className="text-xs text-neutral-500 font-medium">{card.label}</div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Link
          href="/admin/posters"
          className="bg-white p-6 rounded border border-neutral-200 shadow-sm hover:border-brand transition-colors flex items-center justify-between group"
        >
          <div>
            <h2 className="font-heading text-base font-bold uppercase tracking-wider text-neutral-900 mb-1">
              Update Home Posters
            </h2>
            <p className="text-xs text-neutral-600">
              Upload new banner posters, edit headlines, reorder slides, or hide old promos.
            </p>
          </div>
          <ArrowRight className="w-5 h-5 text-brand group-hover:translate-x-1 transition-transform" />
        </Link>

        <Link
          href="/admin/projects"
          className="bg-white p-6 rounded border border-neutral-200 shadow-sm hover:border-brand transition-colors flex items-center justify-between group"
        >
          <div>
            <h2 className="font-heading text-base font-bold uppercase tracking-wider text-neutral-900 mb-1">
              Manage Properties
            </h2>
            <p className="text-xs text-neutral-600">
              Add or edit projects, prices, photos, brochures, and mark plots as Sold Out.
            </p>
          </div>
          <ArrowRight className="w-5 h-5 text-brand group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Recent Enquiries */}
      <div className="bg-white rounded border border-neutral-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-neutral-200 flex items-center justify-between">
          <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-neutral-900">
            Recent Enquiries
          </h2>
          <Link
            href="/admin/enquiries"
            className="text-xs font-bold text-brand hover:underline"
          >
            View All →
          </Link>
        </div>

        {!recentEnquiries || recentEnquiries.length === 0 ? (
          <div className="p-8 text-center text-sm text-neutral-500">
            No enquiries yet. Submissions from the website will appear here.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-neutral-50 text-xs uppercase tracking-wider text-neutral-500 border-b border-neutral-200">
                <tr>
                  <th className="py-3 px-5">Name</th>
                  <th className="py-3 px-5">Phone</th>
                  <th className="py-3 px-5">Project</th>
                  <th className="py-3 px-5">Status</th>
                  <th className="py-3 px-5">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {recentEnquiries.map((enq) => (
                  <tr key={enq.id} className="hover:bg-neutral-50">
                    <td className="py-3 px-5 font-semibold text-neutral-900">{enq.name}</td>
                    <td className="py-3 px-5 text-neutral-700">{enq.phone}</td>
                    <td className="py-3 px-5 text-neutral-600">
                      {enq.project_title || 'General Enquiry'}
                    </td>
                    <td className="py-3 px-5">
                      <span
                        className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded ${
                          enq.status === 'new'
                            ? 'bg-red-100 text-brand'
                            : enq.status === 'contacted'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {enq.status}
                      </span>
                    </td>
                    <td className="py-3 px-5 text-xs text-neutral-500">
                      {new Date(enq.created_at).toLocaleDateString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

