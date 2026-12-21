import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Car,
  CheckCircle2,
  FileCheck2,
  Handshake,
  Landmark,
  MapPinned,
  Phone,
  TrendingUp,
} from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import { TestimonialsSlider } from '@/components/TestimonialsSlider';

const SERVICES = [
  {
    icon: MapPinned,
    title: 'Residential Plot Sales',
    description:
      'Carefully selected DTCP & RERA approved residential plots in prime and fast-developing Chennai corridors including Vandalur, Kandigai, Keerapakkam, and Kelambakkam.',
    points: ['100% clear title plots', 'Ready-to-build layouts', 'Multiple plot sizes'],
  },
  {
    icon: Building2,
    title: 'Independent Houses & Villas',
    description:
      'Thoughtfully designed independent homes and villa plot developments crafted for modern family comfort, strong construction quality, and lasting value.',
    points: ['Gated-community planning', 'Essential civic amenities', 'Direct connectivity'],
  },
  {
    icon: TrendingUp,
    title: 'Real Estate Investment Advisory',
    description:
      'Guidance for investors seeking high-appreciation land opportunities near major IT hubs, educational institutions, highways, and upcoming infrastructure.',
    points: ['High-growth location analysis', 'Long-term value planning', 'End-to-end transparency'],
  },
  {
    icon: FileCheck2,
    title: 'Legal Verification & Documentation',
    description:
      'Complete peace of mind with verified approvals, clear parent documents, patta/chitta guidance, and smooth registration assistance.',
    points: ['DTCP & RERA verification', 'Clear title documentation', 'Registration support'],
  },
  {
    icon: Landmark,
    title: 'Bank Loan Assistance',
    description:
      'Hassle-free home and plot loan support through leading nationalised and housing finance institutions — up to 80–90% loan eligibility on select projects.',
    points: ['Fast document coordination', 'Leading bank tie-ups', 'Flexible loan options'],
  },
  {
    icon: Car,
    title: 'Free Guided Site Visits',
    description:
      'Inspect every project in person with our dedicated advisors who walk you through plot boundaries, roads, surrounding growth, and pricing details.',
    points: ['Scheduled family visits', 'On-site boundary walkthrough', 'No-pressure consultation'],
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Consultation',
    desc: 'Tell us your preferred location, plot size, and budget — for living or investment.',
  },
  {
    num: '02',
    title: 'Guided Site Visit',
    desc: 'Visit shortlisted DTCP & RERA approved layouts in person with our team.',
  },
  {
    num: '03',
    title: 'Verification & Loan',
    desc: 'Review clear title documents and get assistance with bank loan processing.',
  },
  {
    num: '04',
    title: 'Smooth Registration',
    desc: 'Complete booking and registration transparently with full team support.',
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Sub-header Banner */}
      <section className="bg-brand text-white py-12">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h1 className="font-heading text-3xl sm:text-4xl font-bold uppercase tracking-[2px] text-white mb-2">
            Our Services
          </h1>
          <p className="text-sm text-white/85">
            Complete real estate guidance — from finding the right plot to registration
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-white py-16">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold uppercase tracking-[1.2px] text-neutral-900 mb-3">
              What We Offer
            </h2>
            <span className="block h-1 w-14 bg-brand mx-auto mb-4" />
            <p className="text-sm text-neutral-600 leading-relaxed">
              At {SITE_CONFIG.name}, we make buying plots and properties in Chennai simple,
              transparent, and rewarding — whether you are building your dream home or investing for
              the future.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="p-7 rounded border border-neutral-200 bg-white shadow-sm hover:border-brand hover:shadow-md transition-all flex flex-col"
                >
                  <div className="w-13 h-13 rounded bg-brand text-white flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading text-base font-bold uppercase tracking-wide text-neutral-900 mb-2.5">
                    {service.title}
                  </h3>
                  <p className="text-sm text-neutral-600 leading-relaxed mb-4 flex-1">
                    {service.description}
                  </p>
                  <ul className="space-y-1.5 pt-4 border-t border-neutral-100 text-xs text-neutral-700">
                    {service.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand shrink-0" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4-Step Buying Process */}
      <section className="bg-[#f7f7f7] py-16 border-t border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold uppercase tracking-[1.2px] text-neutral-900 mb-2">
              How It Works
            </h2>
            <span className="block h-1 w-14 bg-brand mx-auto" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="bg-white p-6 rounded border border-neutral-200 relative overflow-hidden"
              >
                <span className="font-heading text-4xl font-bold text-brand/15 block mb-2">
                  {step.num}
                </span>
                <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-neutral-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Callout Strip */}
      <section className="bg-brand py-10">
        <div className="max-w-[1200px] mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex w-12 h-12 rounded-full bg-white/15 items-center justify-center text-white shrink-0">
              <Handshake className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-heading text-xl sm:text-2xl font-bold uppercase tracking-wide text-white mb-1">
                Ready to Plan Your Property Visit?
              </h2>
              <p className="text-sm text-white/90">
                Speak directly with our team at {SITE_CONFIG.phoneDisplay}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-3 shrink-0">
            <a
              href={SITE_CONFIG.phoneHref}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-brand hover:bg-neutral-100 text-xs font-heading font-bold uppercase tracking-[1.4px] rounded-[3px] transition-colors"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 border border-white text-white hover:bg-white/10 text-xs font-heading font-bold uppercase tracking-[1.4px] rounded-[3px] transition-colors"
            >
              View Projects
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <TestimonialsSlider />
    </>
  );
}

