'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Building2,
  ExternalLink,
  ImageIcon,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  X,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { SITE_CONFIG } from '@/lib/site-config';

const ADMIN_NAV = [
  { href: '/admin', label: 'Overview', icon: LayoutDashboard },
  { href: '/admin/posters', label: 'Hero Posters', icon: ImageIcon },
  { href: '/admin/projects', label: 'Properties', icon: Building2 },
  { href: '/admin/enquiries', label: 'Enquiries', icon: MessageSquare },
];

export function AdminShell({
  userEmail,
  children,
}: {
  userEmail: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/admin/login');
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-[#f4f4f4] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 bg-white border-r border-neutral-200 flex-col shrink-0 sticky top-0 h-screen">
        <div className="p-5 border-b border-neutral-200 flex items-center gap-3">
          <img
            src="/images/nr-logo.png"
            alt={SITE_CONFIG.shortName}
            className="h-11 w-auto object-contain"
          />
          <div>
            <span className="block font-heading text-xs font-bold uppercase tracking-wider text-brand">
              Admin Panel
            </span>
            <span className="block text-[11px] text-neutral-500 truncate max-w-[140px]">
              {userEmail}
            </span>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === '/admin'
                ? pathname === '/admin'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded text-sm font-medium transition-colors ${
                  active
                    ? 'bg-brand text-white'
                    : 'text-neutral-700 hover:bg-brand-light hover:text-brand'
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-neutral-200 space-y-2">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2 px-3.5 py-2 rounded text-xs font-semibold text-neutral-600 hover:bg-neutral-100"
          >
            <ExternalLink className="w-4 h-4" />
            View Live Website
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded text-xs font-semibold text-red-700 hover:bg-red-50 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/50 flex"
          onClick={() => setSidebarOpen(false)}
        >
          <aside
            className="w-64 bg-white h-full flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-neutral-200 flex items-center justify-between">
              <span className="font-heading text-sm font-bold uppercase tracking-wider text-brand">
                NR Admin
              </span>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="p-1 text-neutral-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 p-4 space-y-1">
              {ADMIN_NAV.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === '/admin'
                    ? pathname === '/admin'
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 px-3.5 py-2.5 rounded text-sm font-medium ${
                      active
                        ? 'bg-brand text-white'
                        : 'text-neutral-700 hover:bg-brand-light hover:text-brand'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="p-4 border-t border-neutral-200 space-y-2">
              <Link
                href="/"
                target="_blank"
                className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-neutral-600"
              >
                <ExternalLink className="w-4 h-4" />
                View Live Site
              </Link>
              <button
                type="button"
                onClick={handleSignOut}
                className="w-full flex items-center gap-2 px-3.5 py-2 text-xs font-semibold text-red-700"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="lg:hidden bg-brand text-white px-4 h-14 flex items-center justify-between sticky top-0 z-30 shadow">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="p-1.5 rounded hover:bg-white/15"
            aria-label="Open menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <span className="font-heading text-xs font-bold uppercase tracking-[1.5px]">
            NR Properties Admin
          </span>
          <Link href="/" target="_blank" className="text-white/90 hover:text-white">
            <ExternalLink className="w-4 h-4" />
          </Link>
        </header>

        <main className="flex-1 p-4 sm:p-8 max-w-[1280px] w-full mx-auto">{children}</main>
      </div>
    </div>
  );
}

