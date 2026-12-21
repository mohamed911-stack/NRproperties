'use client';

import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowRight,
  FileDown,
  Grid,
  List,
  MapPin,
  Search,
  ShieldCheck,
} from 'lucide-react';
import {
  PROJECT_STATUS_LABELS,
  PROPERTY_TYPE_LABELS,
  type Project,
  type ProjectStatus,
  type PropertyType,
} from '@/lib/types';
import { PropertyCard } from './PropertyCard';
import { useEnquiryModal } from './EnquiryModalContext';

export function ProjectsBrowser({ projects }: { projects: Project[] }) {
  const searchParams = useSearchParams();
  const { openModal } = useEnquiryModal();
  const initialStatus = (searchParams.get('status') as ProjectStatus | 'all') || 'all';

  const [statusFilter, setStatusFilter] = useState<'all' | ProjectStatus>(
    ['ongoing', 'completed', 'upcoming'].includes(initialStatus) ? initialStatus : 'all'
  );
  const [typeFilter, setTypeFilter] = useState<'all' | PropertyType>('all');
  const [search, setSearch] = useState('');
  const [view, setView] = useState<'list' | 'grid'>('list');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      if (statusFilter !== 'all' && p.status !== statusFilter) return false;
      if (typeFilter !== 'all' && p.property_type !== typeFilter) return false;
      if (
        q &&
        !`${p.title} ${p.location} ${p.approval || ''} ${p.short_description || ''}`
          .toLowerCase()
          .includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [projects, statusFilter, typeFilter, search]);

  return (
    <div className="space-y-6">
      {/* Filter & Search Bar */}
      <div className="bg-white p-4 sm:p-5 rounded border border-neutral-200 shadow-sm flex flex-col lg:flex-row lg:items-center gap-4">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by project name, location (e.g. Vandalur, Kandigai)..."
            className="w-full pl-9 pr-3 py-2 text-sm border border-neutral-300 rounded focus:outline-none focus:border-brand"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | ProjectStatus)}
            aria-label="Filter by status"
            className="px-3 py-2 text-sm border border-neutral-300 rounded bg-white focus:outline-none focus:border-brand"
          >
            <option value="all">All Status</option>
            <option value="ongoing">Ongoing</option>
            <option value="completed">Completed</option>
            <option value="upcoming">Upcoming</option>
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as 'all' | PropertyType)}
            aria-label="Filter by type"
            className="px-3 py-2 text-sm border border-neutral-300 rounded bg-white focus:outline-none focus:border-brand"
          >
            <option value="all">All Types</option>
            <option value="plots">Plots</option>
            <option value="villas">Villas</option>
            <option value="independent_houses">Independent Houses</option>
            <option value="apartments">Apartments</option>
            <option value="commercial">Commercial</option>
          </select>

          <div className="flex items-center border border-neutral-300 rounded overflow-hidden">
            <button
              type="button"
              onClick={() => setView('list')}
              aria-label="List view"
              className={`p-2 cursor-pointer ${
                view === 'list' ? 'bg-brand text-white' : 'bg-white text-neutral-600'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setView('grid')}
              aria-label="Grid view"
              className={`p-2 cursor-pointer ${
                view === 'grid' ? 'bg-brand text-white' : 'bg-white text-neutral-600'
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <h2 className="font-heading text-sm font-bold uppercase tracking-wider text-neutral-800">
          {filtered.length} Property(s) Found
        </h2>
        {(statusFilter !== 'all' || typeFilter !== 'all' || search) && (
          <button
            type="button"
            onClick={() => {
              setStatusFilter('all');
              setTypeFilter('all');
              setSearch('');
            }}
            className="text-xs font-semibold text-brand hover:underline cursor-pointer"
          >
            Clear filters
          </button>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-white border border-neutral-200 rounded p-12 text-center">
          <p className="text-sm text-neutral-600 mb-3">
            No properties matched your search criteria.
          </p>
          <button
            type="button"
            onClick={() => {
              setStatusFilter('all');
              setTypeFilter('all');
              setSearch('');
            }}
            className="px-5 py-2 bg-brand text-white text-xs font-bold uppercase tracking-wider rounded cursor-pointer"
          >
            Show All Properties
          </button>
        </div>
      ) : view === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <PropertyCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="space-y-5">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="bg-white border border-neutral-200 rounded overflow-hidden shadow-sm hover:shadow-md transition-shadow grid grid-cols-1 md:grid-cols-[340px_1fr]"
            >
              <Link
                href={`/projects/${project.slug}`}
                className="relative block h-56 md:h-full min-h-[220px] bg-neutral-100 overflow-hidden group"
              >
                <img
                  src={project.cover_image_url || '/images/projects/avatar-city/cover.webp'}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 flex gap-1.5">
                  <span
                    className={`px-2.5 py-1 text-[10px] font-heading font-bold uppercase tracking-wider rounded-[2px] text-white ${
                      project.status === 'ongoing'
                        ? 'bg-brand'
                        : project.status === 'completed'
                        ? 'bg-emerald-700'
                        : 'bg-neutral-800'
                    }`}
                  >
                    {PROJECT_STATUS_LABELS[project.status]}
                  </span>
                  {project.is_sold_out && (
                    <span className="px-2.5 py-1 text-[10px] font-heading font-bold uppercase tracking-wider rounded-[2px] bg-neutral-900/90 text-white">
                      Sold Out
                    </span>
                  )}
                </div>
              </Link>

              <div className="p-6 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
                    <div>
                      <p className="flex items-center gap-1.5 text-xs text-neutral-500 mb-1">
                        <MapPin className="w-3.5 h-3.5 text-brand" />
                        {project.location}
                      </p>
                      <h3 className="font-heading text-xl font-bold text-neutral-900 hover:text-brand transition-colors">
                        <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                      </h3>
                    </div>
                    <div className="md:text-right">
                      <span className="block text-[10px] uppercase tracking-wider text-neutral-400">
                        {project.price_note || 'Starting Price'}
                      </span>
                      <span className="text-xl font-bold text-brand">{project.price_label}</span>
                    </div>
                  </div>

                  {project.short_description && (
                    <p className="text-sm text-neutral-600 leading-relaxed mb-4">
                      {project.short_description}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-2 mb-5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-neutral-100 text-neutral-700 rounded">
                      {PROPERTY_TYPE_LABELS[project.property_type]}
                    </span>
                    {project.approval && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-brand-light text-brand rounded">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        {project.approval}
                      </span>
                    )}
                    {project.area_range && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-neutral-100 text-neutral-700 rounded">
                        {project.area_range}
                      </span>
                    )}
                    {project.total_units && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-neutral-100 text-neutral-700 rounded">
                        {project.total_units}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-neutral-100">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-brand hover:bg-brand-dark text-white text-xs font-heading font-bold uppercase tracking-wider rounded-[3px] transition-colors"
                  >
                    More Details
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      openModal({
                        projectId: project.id,
                        projectTitle: project.title,
                        source: 'modal',
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-brand text-brand hover:bg-brand-light text-xs font-heading font-bold uppercase tracking-wider rounded-[3px] transition-colors cursor-pointer"
                  >
                    Enquire Now
                  </button>
                  {project.brochure_url && (
                    <a
                      href={project.brochure_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-neutral-600 hover:text-brand"
                    >
                      <FileDown className="w-4 h-4" />
                      Brochure
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

