import { Suspense } from 'react';
import { Phone } from 'lucide-react';
import { getPublishedProjects } from '@/lib/data';
import { SITE_CONFIG } from '@/lib/site-config';
import { ProjectsBrowser } from '@/components/ProjectsBrowser';

export const dynamic = 'force-dynamic';

export default async function ProjectsPage() {
  const projects = await getPublishedProjects();

  return (
    <>
      <section className="bg-brand text-white py-12">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h1 className="font-heading text-3xl sm:text-4xl font-bold uppercase tracking-[2px] text-white mb-2">
            Our Properties
          </h1>
          <p className="text-sm text-white/85">
            Browse our ongoing and completed DTCP &amp; RERA approved developments in Chennai
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-[1200px] mx-auto px-4">
          <Suspense fallback={<div className="py-12 text-center text-sm text-neutral-500">Loading properties...</div>}>
            <ProjectsBrowser projects={projects} />
          </Suspense>
        </div>
      </section>

      <section className="bg-brand py-10">
        <div className="max-w-[1200px] mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold uppercase tracking-wide text-white mb-1">
              Less than a minute of your time or simply call us
            </h2>
            <p className="text-lg font-bold text-white/95">@ {SITE_CONFIG.phoneDisplay}</p>
          </div>
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center gap-2 px-7 py-3 bg-white text-brand hover:bg-neutral-100 text-xs font-heading font-bold uppercase tracking-[1.5px] rounded-[3px] transition-colors shrink-0"
          >
            <Phone className="w-4 h-4" />
            Call Now
          </a>
        </div>
      </section>
    </>
  );
}

