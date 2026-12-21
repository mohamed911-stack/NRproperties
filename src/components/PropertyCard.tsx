import Link from 'next/link';
import {
  ArrowRight,
  Home,
  MapPin,
  Maximize2,
  ShieldCheck,
} from 'lucide-react';
import {
  PROJECT_STATUS_LABELS,
  PROPERTY_TYPE_LABELS,
  type Project,
} from '@/lib/types';

export function PropertyCard({ project }: { project: Project }) {
  const cover = project.cover_image_url || '/images/projects/avatar-city/cover.webp';

  return (
    <article className="bg-white border border-neutral-200 rounded-[3px] overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col group">
      {/* Image Header */}
      <Link href={`/projects/${project.slug}`} className="relative block aspect-[16/10] overflow-hidden bg-neutral-100">
        <img
          src={cover}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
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

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col">
        <p className="flex items-center gap-1.5 text-xs text-neutral-500 mb-1.5">
          <MapPin className="w-3.5 h-3.5 text-brand shrink-0" />
          <span className="truncate">{project.location}</span>
        </p>

        <h3 className="font-heading text-lg font-bold text-neutral-900 mb-3 group-hover:text-brand transition-colors">
          <Link href={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>

        <ul className="space-y-1.5 text-[13px] text-neutral-600 mb-4 flex-1">
          <li className="flex items-center gap-2">
            <Home className="w-3.5 h-3.5 text-brand shrink-0" />
            <span>
              <strong className="text-neutral-800 font-semibold">Type:</strong>{' '}
              {PROPERTY_TYPE_LABELS[project.property_type]}
            </span>
          </li>
          {project.approval && (
            <li className="flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-brand shrink-0" />
              <span>
                <strong className="text-neutral-800 font-semibold">Approval:</strong>{' '}
                {project.approval}
              </span>
            </li>
          )}
          {(project.area_range || project.total_units) && (
            <li className="flex items-center gap-2">
              <Maximize2 className="w-3.5 h-3.5 text-brand shrink-0" />
              <span>
                <strong className="text-neutral-800 font-semibold">Size:</strong>{' '}
                {project.area_range || project.total_units}
              </span>
            </li>
          )}
        </ul>

        <div className="flex justify-end">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1 text-xs font-heading font-bold uppercase tracking-wider text-brand hover:text-brand-dark transition-colors"
          >
            More Details
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Footer (matching Golden Nest price + logo strip) */}
      <div className="px-5 py-3.5 border-t border-neutral-100 bg-neutral-50/70 flex items-center justify-between gap-3">
        <div>
          <span className="block text-[10px] uppercase tracking-wider text-neutral-400">
            {project.price_note || 'Start from'}
          </span>
          <span className="text-base font-bold text-brand">{project.price_label}</span>
        </div>
        <div className="w-11 h-11 rounded border border-neutral-200 bg-white p-1 flex items-center justify-center shrink-0">
          <img
            src="/images/nr-logo.png"
            alt="NR Properties"
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </article>
  );
}

