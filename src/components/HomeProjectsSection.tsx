'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Project } from '@/lib/types';
import { PropertyCard } from './PropertyCard';

type FilterTab = 'ongoing' | 'completed' | 'all';

export function HomeProjectsSection({ projects }: { projects: Project[] }) {
  const [tab, setTab] = useState<FilterTab>('ongoing');

  const homeProjects = projects.filter((p) => p.is_featured);
  const filtered = homeProjects.filter((p) => {
    if (tab === 'all') return true;
    return p.status === tab;
  });

  const displayList = filtered.slice(0, 6);

  return (
    <section className="bg-white py-16">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div>
            <h2 className="font-heading text-2xl sm:text-[30px] font-bold uppercase tracking-[1px] text-neutral-900 mb-2">
              {tab === 'completed'
                ? 'Completed Projects'
                : tab === 'all'
                ? 'Our Projects'
                : 'Ongoing Projects'}
            </h2>
            <p className="text-sm text-neutral-600 max-w-xl">
              Explore DTCP &amp; RERA approved residential plots and villas across Vandalur,
              Kandigai, Keerapakkam, Kelambakkam, and Guduvanchery.
            </p>
          </div>

          <div className="flex items-center gap-1.5 border-b border-neutral-200 md:border-0">
            {(
              [
                { id: 'ongoing', label: 'Ongoing' },
                { id: 'completed', label: 'Completed' },
                { id: 'all', label: 'All Projects' },
              ] as const
            ).map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`px-4 py-2 text-xs font-heading font-bold uppercase tracking-wider rounded-[3px] transition-colors cursor-pointer ${
                    active
                      ? 'bg-brand text-white'
                      : 'text-neutral-600 hover:text-brand hover:bg-brand-light'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {displayList.length === 0 ? (
          <div className="border border-neutral-200 rounded p-10 text-center text-sm text-neutral-500">
            No featured projects in this category yet. View all properties below.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayList.map((project) => (
              <PropertyCard key={project.id} project={project} />
            ))}
          </div>
        )}

        <div className="mt-10 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center px-7 py-3 border-2 border-brand text-brand hover:bg-brand hover:text-white text-xs font-heading font-bold uppercase tracking-[1.5px] rounded-[3px] transition-colors"
          >
            View All Properties
          </Link>
        </div>
      </div>
    </section>
  );
}

