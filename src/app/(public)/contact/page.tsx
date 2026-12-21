import { Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import { EnquiryForm } from '@/components/EnquiryForm';
import { TestimonialsSlider } from '@/components/TestimonialsSlider';

export default function ContactPage() {
  return (
    <>
      <section className="bg-brand text-white py-12">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h1 className="font-heading text-3xl sm:text-4xl font-bold uppercase tracking-[2px] text-white mb-2">
            Contact Us
          </h1>
          <p className="text-sm text-white/85">
            Visit our Selaiyur office or reach out to schedule a free site visit
          </p>
        </div>
      </section>

      {/* 50/50 Split: Google Map Left + Contact Info Right (matching Golden Nest) */}
      <section className="bg-white border-b border-neutral-200">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="h-[380px] lg:h-[500px] w-full bg-neutral-100">
            <iframe
              src={SITE_CONFIG.mapEmbedUrl}
              title="NR Properties & Developers Office Location"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>

          <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
            <h2 className="font-heading text-2xl font-bold uppercase tracking-[1.5px] text-neutral-900 mb-3">
              Contact Info
            </h2>
            <p className="text-sm text-neutral-600 leading-relaxed mb-8 max-w-lg">
              If you have any questions or would like to arrange a site visit, our team will be
              happy to help. Reach out by phone, email, or the inquiry form below.
            </p>

            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="w-12 h-12 rounded bg-brand text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-heading text-xs font-bold uppercase tracking-wider text-neutral-900 mb-1">
                    Office Address
                  </span>
                  <p className="text-sm text-neutral-600 leading-relaxed">
                    {SITE_CONFIG.addressLine1}
                    <br />
                    {SITE_CONFIG.addressLine2}
                    <br />
                    {SITE_CONFIG.addressLine3}
                  </p>
                  <a
                    href={SITE_CONFIG.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-1.5 text-xs font-bold uppercase tracking-wider text-brand hover:underline"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <div className="w-12 h-12 rounded bg-brand text-white flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-heading text-xs font-bold uppercase tracking-wider text-neutral-900 mb-1">
                    Phone / WhatsApp
                  </span>
                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="text-base font-bold text-neutral-800 hover:text-brand transition-colors"
                  >
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-4">
                <div className="w-12 h-12 rounded bg-brand text-white flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="block font-heading text-xs font-bold uppercase tracking-wider text-neutral-900 mb-1">
                    Email Address
                  </span>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-sm text-neutral-600 hover:text-brand transition-colors break-all"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Quick Inquiry Form */}
      <section className="py-16">
        <div className="max-w-[900px] mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold uppercase tracking-[1.5px] text-neutral-900 mb-2">
              Quick Inquiry
            </h2>
            <p className="text-sm text-neutral-600">
              We&apos;d love to hear from you. Fill out the form and we&apos;ll call you back.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-10 rounded border border-neutral-200 shadow-sm">
            <EnquiryForm source="contact" submitLabel="Send A Message" />
          </div>
        </div>
      </section>

      <TestimonialsSlider />
    </>
  );
}

