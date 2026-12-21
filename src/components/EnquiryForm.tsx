'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';

interface EnquiryFormProps {
  source: 'contact' | 'project_detail';
  projectId?: string;
  projectTitle?: string;
  compact?: boolean;
  submitLabel?: string;
}

export function EnquiryForm({
  source,
  projectId,
  projectTitle,
  compact = false,
  submitLabel = 'Send A Message',
}: EnquiryFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState(
    projectTitle ? `Site Visit Request: ${projectTitle}` : ''
  );
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!name.trim() || !phone.trim()) {
      setError('Please enter your name and phone number.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim() || null,
          phone: phone.trim(),
          subject: subject.trim() || (projectTitle ? `Enquiry: ${projectTitle}` : 'Quick Inquiry'),
          message: message.trim() || null,
          project_id: projectId || null,
          project_title: projectTitle || null,
          source,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not submit enquiry.');
      }

      setSuccess(true);
      setName('');
      setEmail('');
      setPhone('');
      setSubject(projectTitle ? `Site Visit Request: ${projectTitle}` : '');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="p-6 rounded border border-emerald-200 bg-emerald-50 text-center">
        <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
        <h4 className="font-heading text-base font-bold text-neutral-900 mb-1">
          Enquiry Submitted Successfully!
        </h4>
        <p className="text-xs text-neutral-600 mb-4">
          Thank you for reaching out. Our team will get back to you shortly.
        </p>
        <button
          type="button"
          onClick={() => setSuccess(false)}
          className="text-xs font-bold uppercase tracking-wider text-brand hover:underline cursor-pointer"
        >
          Send Another Enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-3 rounded bg-red-50 border border-red-200 text-xs text-red-700">
          {error}
        </div>
      )}

      <div className={compact ? 'space-y-4' : 'grid grid-cols-1 sm:grid-cols-2 gap-4'}>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
            Name *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="First & Last Name"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded focus:outline-none focus:border-brand"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
            Phone Number *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="98765 43210"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded focus:outline-none focus:border-brand"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded focus:outline-none focus:border-brand"
          />
        </div>
        {!compact && (
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
              Subject
            </label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Plot enquiry / Site visit"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded focus:outline-none focus:border-brand"
            />
          </div>
        )}
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
          Message
        </label>
        <textarea
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us what you are looking for..."
          className="w-full px-3.5 py-2.5 text-sm bg-white border border-neutral-300 rounded focus:outline-none focus:border-brand resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className={`${
          compact ? 'w-full' : 'px-8'
        } py-3 bg-brand hover:bg-brand-dark text-white text-xs font-heading font-bold uppercase tracking-[1.5px] rounded-[3px] transition-colors disabled:opacity-70 inline-flex items-center justify-center gap-2 cursor-pointer`}
      >
        {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
        {submitting ? 'Sending...' : submitLabel}
      </button>
    </form>
  );
}

