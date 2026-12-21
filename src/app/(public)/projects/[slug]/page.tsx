import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  FileDown,
  GraduationCap,
  Hospital,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { getProjectBySlug, getPublishedProjects } from '@/lib/data';
import {
  PROJECT_STATUS_LABELS,
  PROPERTY_TYPE_LABELS,
  getYoutubeEmbedUrl,
} from '@/lib/types';
import { SITE_CONFIG } from '@/lib/site-config';
import { ProjectGallerySlider } from '@/components/ProjectGallerySlider';
import { EnquiryForm } from '@/components/EnquiryForm';
import { PropertyCard } from '@/components/PropertyCard';

export const dynamic = 'force-dynamic';

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, allProjects] = await Promise.all([
    getProjectBySlug(slug),
    getPublishedProjects(),
  ]);

  if (!project) {
    notFound();
  }

  const gallery = [
    ...(project.cover_image_url
      ? [{ url: project.cover_image_url, caption: `${project.title} Overview` }]
      : []),
    ...(project.project_images || [])
      .filter((img) => img.image_url !== project.cover_image_url)
      .map((img) => ({ url: img.image_url, caption: img.caption })),
  ];

  const embedVideo = getYoutubeEmbedUrl(project.video_url);
  const similarProjects = allProjects.filter((p) => p.id !== project.id).slice(0, 3);

  return (
    <>
      {/* Top Breadcrumb Bar */}
      <div className="bg-white border-b border-neutral-200 py-4">
        <div className="max-w-[1200px] mx-auto px-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-neutral-500">
            <Link href="/" className="hover:text-brand">
              Home
            </Link>
            <span>/</span>
            <Link href="/projects" className="hover:text-brand">
              Properties
            </Link>
            <span>/</span>
            <span className="text-neutral-900 font-semibold">{project.title}</span>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to All Properties
          </Link>
        </div>
      </div>

      {/* Main 2-Column Content (matching Golden Nest col-lg-8 + col-lg-4) */}
      <section className="py-10">
        <div className="max-w-[1200px] mx-auto px-4 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 items-start">
          {/* Left Column */}
          <div className="space-y-8 min-w-0">
            {/* Title & Price Header */}
            <div className="bg-white p-6 rounded border border-neutral-200 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2.5">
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
                      <span className="px-2.5 py-1 text-[10px] font-heading font-bold uppercase tracking-wider rounded-[2px] bg-neutral-900 text-white">
                        Sold Out
                      </span>
                    )}
                    {project.approval && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-heading font-bold uppercase tracking-wider rounded-[2px] bg-brand-light text-brand">
                        <ShieldCheck className="w-3 h-3" />
                        {project.approval}
                      </span>
                    )}
                  </div>
                  <h1 className="font-heading text-2xl sm:text-3xl font-bold uppercase tracking-wide text-neutral-900 mb-1.5">
                    {project.title}
                  </h1>
                  <p className="flex items-center gap-1.5 text-sm text-neutral-600">
                    <MapPin className="w-4 h-4 text-brand shrink-0" />
                    {project.full_address || project.location}
                  </p>
                </div>

                <div className="lg:text-right">
                  <span className="block text-[11px] uppercase tracking-wider text-neutral-400">
                    {project.price_note || 'Starting Price'}
                  </span>
                  <span className="text-2xl sm:text-3xl font-bold text-brand">
                    {project.price_label}
                  </span>
                </div>
              </div>
            </div>

            {/* Image Gallery Slider */}
            {gallery.length > 0 && (
              <div className="bg-white p-4 sm:p-5 rounded border border-neutral-200 shadow-sm">
                <ProjectGallerySlider images={gallery} title={project.title} />
              </div>
            )}

            {/* Key Details Grid */}
            <div className="bg-white p-6 rounded border border-neutral-200 shadow-sm">
              <h2 className="font-heading text-lg font-bold uppercase tracking-wider text-neutral-900 pb-3 mb-4 border-b border-neutral-200">
                Key Details
              </h2>
              <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                <div className="p-3 bg-neutral-50 rounded border border-neutral-100">
                  <dt className="text-[11px] uppercase tracking-wider text-neutral-400 mb-0.5">
                    Property Type
                  </dt>
                  <dd className="font-bold text-neutral-900">
                    {PROPERTY_TYPE_LABELS[project.property_type]}
                  </dd>
                </div>
                <div className="p-3 bg-neutral-50 rounded border border-neutral-100">
                  <dt className="text-[11px] uppercase tracking-wider text-neutral-400 mb-0.5">
                    Status
                  </dt>
                  <dd className="font-bold text-neutral-900">
                    {project.is_sold_out ? 'Sold Out' : PROJECT_STATUS_LABELS[project.status]}
                  </dd>
                </div>
                <div className="p-3 bg-neutral-50 rounded border border-neutral-100">
                  <dt className="text-[11px] uppercase tracking-wider text-neutral-400 mb-0.5">
                    Approval
                  </dt>
                  <dd className="font-bold text-neutral-900">{project.approval || 'Approved'}</dd>
                </div>
                <div className="p-3 bg-neutral-50 rounded border border-neutral-100">
                  <dt className="text-[11px] uppercase tracking-wider text-neutral-400 mb-0.5">
                    Location
                  </dt>
                  <dd className="font-bold text-neutral-900">{project.location}</dd>
                </div>
                {project.area_range && (
                  <div className="p-3 bg-neutral-50 rounded border border-neutral-100">
                    <dt className="text-[11px] uppercase tracking-wider text-neutral-400 mb-0.5">
                      Plot / Area Size
                    </dt>
                    <dd className="font-bold text-neutral-900">{project.area_range}</dd>
                  </div>
                )}
                {project.total_units && (
                  <div className="p-3 bg-neutral-50 rounded border border-neutral-100">
                    <dt className="text-[11px] uppercase tracking-wider text-neutral-400 mb-0.5">
                      Availability
                    </dt>
                    <dd className="font-bold text-neutral-900">{project.total_units}</dd>
                  </div>
                )}
              </dl>
            </div>

            {/* Project Description */}
            {project.description && (
              <div className="bg-white p-6 rounded border border-neutral-200 shadow-sm">
                <h2 className="font-heading text-lg font-bold uppercase tracking-wider text-neutral-900 pb-3 mb-4 border-b border-neutral-200">
                  Property Description
                </h2>
                <p className="text-sm sm:text-[15px] text-neutral-600 leading-relaxed whitespace-pre-line">
                  {project.description}
                </p>
              </div>
            )}

            {/* Available Plot Sizes Table (e.g., Selva Ganapathy A1-A8) */}
            {project.plot_units.length > 0 && (
              <div className="bg-white p-6 rounded border border-neutral-200 shadow-sm">
                <h2 className="font-heading text-lg font-bold uppercase tracking-wider text-neutral-900 pb-3 mb-4 border-b border-neutral-200">
                  Available Plot Sizes
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm text-left">
                    <thead className="bg-neutral-50 text-xs uppercase tracking-wider text-neutral-600 border-b border-neutral-200">
                      <tr>
                        <th className="py-2.5 px-4">Plot No.</th>
                        <th className="py-2.5 px-4">Area</th>
                        <th className="py-2.5 px-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-100">
                      {project.plot_units.map((u) => (
                        <tr key={u.unit} className="hover:bg-neutral-50">
                          <td className="py-2.5 px-4 font-bold text-neutral-900">{u.unit}</td>
                          <td className="py-2.5 px-4 text-neutral-700">{u.area_sqft}</td>
                          <td className="py-2.5 px-4">
                            <span
                              className={`inline-block px-2 py-0.5 text-[11px] font-bold uppercase rounded ${
                                u.status === 'sold'
                                  ? 'bg-neutral-200 text-neutral-600'
                                  : u.status === 'reserved'
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-emerald-100 text-emerald-800'
                              }`}
                            >
                              {u.status || 'available'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Highlights / Amenities */}
            {project.highlights.length > 0 && (
              <div className="bg-white p-6 rounded border border-neutral-200 shadow-sm">
                <h2 className="font-heading text-lg font-bold uppercase tracking-wider text-neutral-900 pb-3 mb-4 border-b border-neutral-200">
                  Project Highlights &amp; Amenities
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-neutral-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Nearby Advantages */}
            {(project.nearby_connectivity.length > 0 ||
              project.nearby_schools.length > 0 ||
              project.nearby_hospitals.length > 0) && (
              <div className="bg-white p-6 rounded border border-neutral-200 shadow-sm space-y-6">
                <h2 className="font-heading text-lg font-bold uppercase tracking-wider text-neutral-900 pb-3 border-b border-neutral-200">
                  Location Advantages
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {project.nearby_connectivity.length > 0 && (
                    <div>
                      <h3 className="flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-wider text-brand mb-3">
                        <Navigation className="w-4 h-4" />
                        Connectivity
                      </h3>
                      <ul className="space-y-1.5 text-sm text-neutral-600 list-disc list-inside">
                        {project.nearby_connectivity.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.nearby_hospitals.length > 0 && (
                    <div>
                      <h3 className="flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-wider text-brand mb-3">
                        <Hospital className="w-4 h-4" />
                        Hospitals Nearby
                      </h3>
                      <ul className="space-y-1.5 text-sm text-neutral-600 list-disc list-inside">
                        {project.nearby_hospitals.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {project.nearby_schools.length > 0 && (
                  <div>
                    <h3 className="flex items-center gap-2 font-heading text-sm font-bold uppercase tracking-wider text-brand mb-3">
                      <GraduationCap className="w-4 h-4" />
                      Schools &amp; Colleges Nearby
                    </h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm text-neutral-600 list-disc list-inside">
                      {project.nearby_schools.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* Video Embed */}
            {embedVideo && (
              <div className="bg-white p-6 rounded border border-neutral-200 shadow-sm">
                <h2 className="font-heading text-lg font-bold uppercase tracking-wider text-neutral-900 pb-3 mb-4 border-b border-neutral-200">
                  Property Video
                </h2>
                <div className="aspect-video rounded overflow-hidden bg-black">
                  <iframe
                    src={embedVideo}
                    title={`${project.title} video`}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            {/* Location Map */}
            {project.map_embed_url && (
              <div className="bg-white p-6 rounded border border-neutral-200 shadow-sm">
                <h2 className="font-heading text-lg font-bold uppercase tracking-wider text-neutral-900 pb-3 mb-4 border-b border-neutral-200">
                  Location Map
                </h2>
                <div className="h-[340px] rounded overflow-hidden border border-neutral-200">
                  <iframe
                    src={project.map_embed_url}
                    title={`${project.title} map`}
                    className="w-full h-full border-0"
                    loading="lazy"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Right Sticky Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-16">
            {/* Brochure Download Box */}
            {project.brochure_url && (
              <div className="bg-brand text-white p-5 rounded shadow-sm">
                <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-white mb-1">
                  Project Brochure
                </h3>
                <p className="text-xs text-white/85 mb-4">
                  Download the official PDF brochure with full location and approval details.
                </p>
                <a
                  href={project.brochure_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-2.5 bg-white text-brand hover:bg-neutral-100 text-xs font-heading font-bold uppercase tracking-wider rounded-[3px] transition-colors"
                >
                  <FileDown className="w-4 h-4" />
                  Download PDF
                </a>
              </div>
            )}

            {/* Request Viewing / Enquire Card */}
            <div className="bg-white p-6 rounded border border-neutral-200 shadow-sm">
              <div className="border-b border-neutral-200 pb-3 mb-4">
                <h3 className="font-heading text-base font-bold uppercase tracking-wider text-neutral-900">
                  Request Site Visit
                </h3>
                <p className="text-xs text-neutral-500 mt-0.5">
                  Get complete pricing, layout map &amp; guided visit for {project.title}
                </p>
              </div>
              <EnquiryForm
                source="project_detail"
                projectId={project.id}
                projectTitle={project.title}
                compact
                submitLabel="Book Site Visit"
              />
            </div>

            {/* Direct Call Box */}
            <div className="bg-white p-5 rounded border border-neutral-200 shadow-sm flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-light text-brand flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <span className="block text-[11px] uppercase tracking-wider text-neutral-400">
                  Speak to an Advisor
                </span>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="text-lg font-bold text-neutral-900 hover:text-brand"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Similar Properties */}
      {similarProjects.length > 0 && (
        <section className="bg-white border-t border-neutral-200 py-14">
          <div className="max-w-[1200px] mx-auto px-4">
            <h2 className="font-heading text-2xl font-bold uppercase tracking-wider text-neutral-900 mb-8">
              Similar Properties
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {similarProjects.map((item) => (
                <PropertyCard key={item.id} project={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

