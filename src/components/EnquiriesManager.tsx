'use client';

import { useState } from 'react';
import { MessageCircle, Phone, Trash2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import type { Enquiry, EnquiryStatus } from '@/lib/types';

export function EnquiriesManager({ initialEnquiries }: { initialEnquiries: Enquiry[] }) {
  const [enquiries, setEnquiries] = useState<Enquiry[]>(initialEnquiries);
  const [filter, setFilter] = useState<'all' | EnquiryStatus>('all');
  const supabase = createClient();

  const reload = async () => {
    const { data } = await supabase
      .from('enquiries')
      .select('*')
      .order('created_at', { ascending: false });
    if (data) setEnquiries(data as Enquiry[]);
  };

  const updateStatus = async (id: string, status: EnquiryStatus) => {
    await supabase.from('enquiries').update({ status }).eq('id', id);
    await reload();
  };

  const remove = async (id: string) => {
    if (!confirm('Delete this enquiry?')) return;
    await supabase.from('enquiries').delete().eq('id', id);
    await reload();
  };

  const visible =
    filter === 'all' ? enquiries : enquiries.filter((e) => e.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-bold uppercase tracking-wider text-neutral-900">
            Enquiries Inbox
          </h1>
          <p className="text-sm text-neutral-600 mt-0.5">
            Leads received from the Enquire Now popup, project pages, and Contact form.
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          {(['all', 'new', 'contacted', 'closed'] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={`px-3.5 py-1.5 text-xs font-heading font-bold uppercase tracking-wider rounded cursor-pointer ${
                filter === s
                  ? 'bg-brand text-white'
                  : 'bg-white border border-neutral-200 text-neutral-700 hover:border-brand'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {visible.length === 0 ? (
        <div className="bg-white border border-neutral-200 rounded p-12 text-center text-sm text-neutral-500">
          No enquiries in this view.
        </div>
      ) : (
        <div className="space-y-4">
          {visible.map((enq) => {
            const digits = enq.phone.replace(/\D/g, '');
            const waNumber = digits.length === 10 ? `91${digits}` : digits;

            return (
              <div
                key={enq.id}
                className="bg-white border border-neutral-200 rounded p-5 shadow-sm flex flex-col lg:flex-row lg:items-start justify-between gap-4"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-heading text-base font-bold text-neutral-900">
                      {enq.name}
                    </span>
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
                    <span className="text-[11px] text-neutral-400">
                      {new Date(enq.created_at).toLocaleString('en-IN')}
                    </span>
                  </div>

                  <p className="text-sm text-neutral-700">
                    <strong>Phone:</strong> {enq.phone}
                    {enq.email && (
                      <>
                        {' · '}
                        <strong>Email:</strong> {enq.email}
                      </>
                    )}
                  </p>

                  {enq.project_title && (
                    <p className="text-xs font-semibold text-brand">
                      Project: {enq.project_title}
                    </p>
                  )}

                  {enq.subject && !enq.project_title && (
                    <p className="text-xs font-semibold text-neutral-700">
                      Subject: {enq.subject}
                    </p>
                  )}

                  {enq.message && (
                    <p className="text-sm text-neutral-600 bg-neutral-50 border border-neutral-100 rounded p-3 mt-2">
                      {enq.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <a
                    href={`tel:${enq.phone}`}
                    className="inline-flex items-center gap-1.5 px-3 py-2 bg-brand text-white text-xs font-bold rounded hover:bg-brand-dark"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Call
                  </a>
                  <a
                    href={`https://api.whatsapp.com/send?phone=${waNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 bg-[#25d366] text-white text-xs font-bold rounded hover:opacity-90"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    WhatsApp
                  </a>
                  <select
                    value={enq.status}
                    onChange={(e) => updateStatus(enq.id, e.target.value as EnquiryStatus)}
                    className="px-2.5 py-2 text-xs font-semibold border border-neutral-300 rounded bg-white"
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="closed">Closed</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => remove(enq.id)}
                    title="Delete enquiry"
                    className="p-2 border border-red-200 text-red-700 rounded hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

