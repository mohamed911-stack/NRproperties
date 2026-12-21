'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Facebook,
  Instagram,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';
import { useEnquiryModal } from './EnquiryModalContext';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/projects', label: 'Projects' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact Us' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { openModal } = useEnquiryModal();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="w-full z-40">
      {/* Tier 1: White Top Bar (Logo, Call for Enquiry, Enquire Now CTA) */}
      <div className="bg-white border-b border-neutral-100">
        <div className="max-w-[1200px] mx-auto px-4 py-2.5 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <img
              src="/images/nr-logo.png"
              alt={SITE_CONFIG.name}
              className="h-14 sm:h-16 w-auto object-contain"
            />
          </Link>

          <div className="flex items-center gap-4 sm:gap-8">
            <div className="hidden sm:flex flex-col text-right leading-tight">
              <span className="text-[11px] font-medium uppercase tracking-wider text-neutral-400">
                Call for Enquiry
              </span>
              <a
                href={SITE_CONFIG.phoneHref}
                className="text-lg font-bold text-neutral-900 hover:text-brand transition-colors flex items-center gap-1.5 justify-end"
              >
                <Phone className="w-4 h-4 text-brand" />
                {SITE_CONFIG.phoneDisplay}
              </a>
            </div>

            <button
              type="button"
              onClick={() => openModal({ source: 'modal' })}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold uppercase tracking-[1.2px] text-brand border border-brand rounded-[3px] hover:bg-brand hover:text-white transition-colors cursor-pointer"
            >
              Enquire Now
            </button>

            <button
              type="button"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center p-2 rounded border border-neutral-200 text-neutral-800 hover:bg-brand hover:text-white hover:border-brand transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Tier 2: Sticky Bold Red Navigation Bar (matching Golden Nest layout + Magic Builders red & white) */}
      <div className="sticky top-0 z-40 bg-brand shadow-md">
        <div className="max-w-[1200px] mx-auto px-4">
          <div className="hidden md:flex items-center justify-between h-12">
            <nav aria-label="Main navigation" className="flex items-center">
              {NAV_LINKS.map((link, idx) => {
                const isActive =
                  link.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(link.href);

                return (
                  <div key={link.href} className="flex items-center">
                    {idx > 0 && (
                      <span className="h-3 w-px bg-white/25 mx-1" aria-hidden="true" />
                    )}
                    <Link
                      href={link.href}
                      className={`relative px-5 py-3.5 text-[12px] font-heading font-bold uppercase tracking-[1.4px] transition-colors ${
                        isActive
                          ? 'text-white bg-brand-dark'
                          : 'text-white/95 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </div>
                );
              })}
            </nav>

            <div className="flex items-center gap-3">
              <span className="h-3.5 w-px bg-white/30" aria-hidden="true" />
              <div className="flex items-center gap-3 text-white/90">
                <a
                  href={SITE_CONFIG.socials.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="hover:text-white transition-colors"
                >
                  <Facebook className="w-3.5 h-3.5" />
                </a>
                <a
                  href={SITE_CONFIG.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hover:text-white transition-colors"
                >
                  <Instagram className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Mobile compact strip */}
          <div className="flex md:hidden items-center justify-between h-11 text-white">
            <a
              href={SITE_CONFIG.phoneHref}
              className="flex items-center gap-1.5 text-xs font-semibold tracking-wide"
            >
              <Phone className="w-3.5 h-3.5" />
              {SITE_CONFIG.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => openModal({ source: 'modal' })}
              className="px-3 py-1 bg-white text-brand text-[11px] font-bold uppercase tracking-wider rounded-[2px]"
            >
              Enquire Now
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileOpen && (
          <div className="md:hidden bg-brand-dark border-t border-white/15">
            <nav className="max-w-[1200px] mx-auto px-4 py-3 flex flex-col">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === '/'
                    ? pathname === '/'
                    : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`py-2.5 px-3 text-xs font-heading font-bold uppercase tracking-[1.4px] border-b border-white/10 last:border-0 ${
                      isActive ? 'text-white bg-white/10 rounded' : 'text-white/90'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

