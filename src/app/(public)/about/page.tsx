import Link from 'next/link';
import {
  Award,
  CheckCircle2,
  Compass,
  Eye,
  Handshake,
  MapPin,
  ShieldCheck,
  Target,
  TrendingUp,
} from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import { TestimonialsSlider } from '@/components/TestimonialsSlider';

const WHY_ICONS = [MapPin, Handshake, ShieldCheck, Award, TrendingUp];

export default function AboutPage() {
  return (
    <>
      {/* Sub-header Banner */}
      <section className="bg-brand text-white py-12">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h1 className="font-heading text-3xl sm:text-4xl font-bold uppercase tracking-[2px] text-white mb-2">
            About Us
          </h1>
          <p className="text-sm text-white/85">
            {SITE_CONFIG.name} — {SITE_CONFIG.tagline}
          </p>
        </div>
      </section>

      {/* Who We Are */}
      <section className="bg-white py-16">
        <div className="max-w-[1000px] mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold uppercase tracking-[1.5px] text-neutral-900 mb-3">
              Who We Are
            </h2>
            <span className="block h-1 w-14 bg-brand mx-auto mb-6" />
            <p className="text-base sm:text-lg font-medium text-neutral-800 leading-relaxed mb-5">
              {SITE_CONFIG.about.lead}
            </p>
            <div className="space-y-4 text-sm sm:text-[15px] text-neutral-600 leading-relaxed text-center">
              {SITE_CONFIG.about.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          {/* Vision / Mission / Promise 3-Column Icon Boxes */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="p-7 rounded border border-neutral-200 bg-neutral-50/60 text-center hover:border-brand transition-colors">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-brand-light text-brand flex items-center justify-center">
                <Eye className="w-7 h-7" />
              </div>
              <h3 className="font-heading text-base font-bold uppercase tracking-wider text-neutral-900 mb-3">
                Our Vision
              </h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                {SITE_CONFIG.about.vision}
              </p>
            </div>

            <div className="p-7 rounded border border-neutral-200 bg-neutral-50/60 text-center hover:border-brand transition-colors">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-brand-light text-brand flex items-center justify-center">
                <Target className="w-7 h-7" />
              </div>
              <h3 className="font-heading text-base font-bold uppercase tracking-wider text-neutral-900 mb-3">
                Our Mission
              </h3>
              <ul className="text-left text-xs text-neutral-600 space-y-2 leading-relaxed">
                {SITE_CONFIG.about.mission.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-7 rounded border border-neutral-200 bg-neutral-50/60 text-center hover:border-brand transition-colors">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-brand-light text-brand flex items-center justify-center">
                <Compass className="w-7 h-7" />
              </div>
              <h3 className="font-heading text-base font-bold uppercase tracking-wider text-neutral-900 mb-3">
                Our Promise
              </h3>
              <p className="text-sm font-semibold text-brand italic mb-2">
                &ldquo;{SITE_CONFIG.tagline}&rdquo;
              </p>
              <p className="text-sm text-neutral-600 leading-relaxed">
                From transparent documentation to prime developing locations, we guide you with
                clarity and integrity at every stage.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-[#f7f7f7] py-16 border-t border-neutral-200">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold uppercase tracking-[1.5px] text-neutral-900 mb-2">
              Why Choose {SITE_CONFIG.shortName}?
            </h2>
            <span className="block h-1 w-14 bg-brand mx-auto" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SITE_CONFIG.about.whyChooseUs.map((item, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="bg-white p-6 rounded border border-neutral-200 shadow-sm flex items-start gap-4"
                >
                  <div className="w-11 h-11 rounded bg-brand text-white flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-heading text-sm font-bold uppercase tracking-wide text-neutral-900 mb-1.5">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialsSlider />

      {/* Bottom CTA */}
      <section className="bg-white py-16 text-center">
        <div className="max-w-[800px] mx-auto px-4">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold uppercase tracking-[1.5px] text-neutral-900 mb-3">
            Looking to Buy Plots in Chennai?
          </h2>
          <p className="text-sm text-neutral-600 mb-7">
            Each project is carefully selected to match the needs of families and smart investors.
            Schedule a free site visit with our team today.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/projects"
              className="px-7 py-3 bg-brand hover:bg-brand-dark text-white text-xs font-heading font-bold uppercase tracking-[1.5px] rounded-[3px] transition-colors"
            >
              Explore Properties
            </Link>
            <Link
              href="/contact"
              className="px-7 py-3 border-2 border-brand text-brand hover:bg-brand hover:text-white text-xs font-heading font-bold uppercase tracking-[1.5px] rounded-[3px] transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

