'use client';

import Link from 'next/link';
import {
  ArrowUp,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import type { Project } from '@/lib/types';
import { useEnquiryModal } from './EnquiryModalContext';

export function SiteFooter({ topProjects }: { topProjects: Project[] }) {
  const { openModal } = useEnquiryModal();
  const featured = topProjects.slice(0, 3);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="w-full">
      {/* 4-Column Classic White Widget Area */}
      <div className="bg-white border-t border-neutral-200 py-14">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Column 1: Logo & Contact Details */}
            <div>
              <Link href="/" className="inline-block mb-4">
                <img
                  src="/images/nr-logo.png"
                  alt={SITE_CONFIG.name}
                  className="h-16 w-auto object-contain"
                />
              </Link>
              <p className="text-xs italic font-medium text-brand mb-4">
                &ldquo;{SITE_CONFIG.tagline}&rdquo;
              </p>
              <ul className="space-y-3 text-[13px] text-neutral-600 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-brand shrink-0 mt-1" />
                  <span>
                    {SITE_CONFIG.addressLine1}
                    <br />
                    {SITE_CONFIG.addressLine2}
                    <br />
                    {SITE_CONFIG.addressLine3}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-brand shrink-0" />
                  <a href={SITE_CONFIG.phoneHref} className="hover:text-brand transition-colors">
                    {SITE_CONFIG.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-brand shrink-0" />
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="hover:text-brand transition-colors break-all"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h5 className="font-heading text-sm font-bold uppercase tracking-[1.5px] text-neutral-900 mb-5 pb-2 border-b-2 border-brand inline-block">
                Quick Links
              </h5>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[13px] text-neutral-600">
                <li>
                  <Link href="/" className="hover:text-brand transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-brand transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="hover:text-brand transition-colors">
                    All Projects
                  </Link>
                </li>
                <li>
                  <Link
                    href="/projects?status=ongoing"
                    className="hover:text-brand transition-colors"
                  >
                    Ongoing Projects
                  </Link>
                </li>
                <li>
                  <Link
                    href="/projects?status=completed"
                    className="hover:text-brand transition-colors"
                  >
                    Completed
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-brand transition-colors">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-brand transition-colors">
                    Contact Us
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openModal({ source: 'modal' })}
                    className="hover:text-brand transition-colors cursor-pointer text-left"
                  >
                    Book Site Visit
                  </button>
                </li>
              </ul>
            </div>

            {/* Column 3: Top Properties */}
            <div>
              <h5 className="font-heading text-sm font-bold uppercase tracking-[1.5px] text-neutral-900 mb-5 pb-2 border-b-2 border-brand inline-block">
                Top Properties
              </h5>
              <div className="space-y-4">
                {featured.map((project) => (
                  <Link
                    key={project.id}
                    href={`/projects/${project.slug}`}
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-16 h-14 shrink-0 overflow-hidden rounded-[2px] bg-neutral-100">
                      <img
                        src={project.cover_image_url || '/images/projects/avatar-city/cover.webp'}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-heading text-sm font-bold text-neutral-900 group-hover:text-brand transition-colors truncate">
                        {project.title}
                      </h4>
                      <p className="text-xs font-bold text-brand">{project.price_label}</p>
                      <p className="text-[11px] text-neutral-500 truncate">{project.location}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Column 4: Have Any Questions? */}
            <div>
              <h5 className="font-heading text-sm font-bold uppercase tracking-[1.5px] text-neutral-900 mb-5 pb-2 border-b-2 border-brand inline-block">
                Have Any Questions?
              </h5>
              <p className="text-[13px] text-neutral-600 leading-relaxed mb-4">
                Looking for DTCP &amp; RERA approved residential plots in Chennai? Speak directly with
                our property advisors today.
              </p>
              <a
                href={SITE_CONFIG.phoneHref}
                className="flex items-center gap-2 text-xl font-bold text-neutral-900 hover:text-brand transition-colors mb-4"
              >
                <Phone className="w-5 h-5 text-brand" />
                {SITE_CONFIG.phoneDisplay}
              </a>
              <button
                type="button"
                onClick={() => openModal({ source: 'modal' })}
                className="inline-flex items-center justify-center px-5 py-2.5 bg-brand text-white text-xs font-bold uppercase tracking-[1.2px] rounded-[3px] hover:bg-brand-dark transition-colors cursor-pointer"
              >
                Request Callback
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar (Red) */}
      <div className="bg-brand text-white py-4">
        <div className="max-w-[1200px] mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <p className="text-white/90 text-center sm:text-left">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-white/80">Follow us on</span>
            <div className="flex items-center gap-3">
              <a
                href={SITE_CONFIG.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:opacity-80"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:opacity-80"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="ml-2 w-8 h-8 rounded bg-brand-dark hover:bg-white hover:text-brand flex items-center justify-center transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

