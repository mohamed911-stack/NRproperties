'use client';

import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Loader2,
  Mail,
  MessageCircle,
  Phone,
  User,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import { useEnquiryModal } from './EnquiryModalContext';

export function FloatingWidgets() {
  const { isOpen, target, closeModal } = useEnquiryModal();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const whatsappUrl = `https://api.whatsapp.com/send?phone=${SITE_CONFIG.whatsappNumber}&text=${encodeURIComponent(
    SITE_CONFIG.whatsappMessage
  )}`;

  const resetAndClose = () => {
    setError(null);
    setSuccess(false);
    closeModal();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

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
          subject: target.projectTitle
            ? `Enquiry: ${target.projectTitle}`
            : 'General Enquiry / Site Visit',
          message: message.trim() || null,
          project_id: target.projectId || null,
          project_title: target.projectTitle || null,
          source: target.source || 'modal',
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not submit enquiry. Please call us directly.');
      }

      setSuccess(true);
      setName('');
      setEmail('');
      setPhone('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Mobile Sticky Bottom Call Bar */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-2 bg-white border-t border-neutral-200 shadow-[0_-2px_10px_rgba(0,0,0,0.08)]">
        <a
          href={SITE_CONFIG.phoneHref}
          className="flex items-center justify-center gap-2 py-3 text-xs font-bold uppercase tracking-wider text-white bg-brand"
        >
          <Phone className="w-4 h-4" />
          Call Now
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3 text-xs font-bold uppercase tracking-wider text-white bg-[#25d366]"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </a>
      </div>

      {/* Dedicated Clean Enquiry Modal (replaces legacy broken login modal) */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-modal-title"
          onClick={resetAndClose}
        >
          <div
            className="bg-white w-full max-w-md rounded-md shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-brand px-6 py-4 flex items-center justify-between text-white">
              <div>
                <h3
                  id="enquiry-modal-title"
                  className="font-heading text-base font-bold uppercase tracking-wider text-white"
                >
                  Enquire Now
                </h3>
                <p className="text-xs text-white/85 mt-0.5">
                  {target.projectTitle
                    ? `Project: ${target.projectTitle}`
                    : 'Arrange a free site visit or request callback'}
                </p>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close modal"
                className="p-1.5 rounded hover:bg-white/15 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6">
              {success ? (
                <div className="text-center py-6">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                  <h4 className="font-heading text-lg font-bold text-neutral-900 mb-1">
                    Thank You!
                  </h4>
                  <p className="text-sm text-neutral-600 mb-5">
                    Your enquiry has been received. Our executive will call you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="px-6 py-2.5 bg-brand text-white text-xs font-bold uppercase tracking-wider rounded hover:bg-brand-dark transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {error && (
                    <div className="p-3 rounded bg-red-50 border border-red-200 text-xs text-red-700">
                      {error}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your name"
                        className="w-full pl-9 pr-3 py-2.5 text-sm border border-neutral-300 rounded focus:outline-none focus:border-brand"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 98765 43210"
                        className="w-full pl-9 pr-3 py-2.5 text-sm border border-neutral-300 rounded focus:outline-none focus:border-brand"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email (optional)"
                        className="w-full pl-9 pr-3 py-2.5 text-sm border border-neutral-300 rounded focus:outline-none focus:border-brand"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 mb-1">
                      Message
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Preferred plot size, budget, or site visit date..."
                      className="w-full px-3 py-2 text-sm border border-neutral-300 rounded focus:outline-none focus:border-brand resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 bg-brand text-white text-xs font-bold uppercase tracking-[1.4px] rounded hover:bg-brand-dark disabled:opacity-70 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                    {submitting ? 'Submitting...' : 'Submit Enquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

