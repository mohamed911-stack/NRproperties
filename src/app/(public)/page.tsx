import { Phone } from 'lucide-react';
import { getActivePosters, getPublishedProjects } from '@/lib/data';
import { SITE_CONFIG } from '@/lib/site-config';
import { HeroSlider } from '@/components/HeroSlider';
import { HomeProjectsSection } from '@/components/HomeProjectsSection';
import { StatsBanner } from '@/components/StatsBanner';
import { TestimonialsSlider } from '@/components/TestimonialsSlider';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [posters, projects] = await Promise.all([
    getActivePosters(),
    getPublishedProjects(),
  ]);

  return (
    <>
      {/* 1. Full-Width Hero Poster Slider */}
      <HeroSlider posters={posters} />

      {/* 2. Ongoing / Completed Projects 3-Column Grid */}
      <HomeProjectsSection projects={projects} />

      {/* 3. Call-To-Action Strip (Bold Red Band) */}
      <section className="bg-brand py-10">
        <div className="max-w-[1200px] mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold uppercase tracking-wide text-white mb-1">
              Less than a minute of your time or simply call us
            </h2>
            <p className="text-lg sm:text-xl font-bold text-white/95">
              @ {SITE_CONFIG.phoneDisplay}
            </p>
          </div>
          <a
            href={SITE_CONFIG.phoneHref}
            className="inline-flex items-center gap-2 px-7 py-3 bg-white text-brand hover:bg-neutral-100 text-xs font-heading font-bold uppercase tracking-[1.5px] rounded-[3px] shadow transition-colors shrink-0"
          >
            <Phone className="w-4 h-4" />
            Call Now
          </a>
        </div>
      </section>

      {/* 4. Stats / Counter Banner */}
      <StatsBanner />

      {/* 5. Client Testimonials Slider */}
      <TestimonialsSlider />
    </>
  );
}

