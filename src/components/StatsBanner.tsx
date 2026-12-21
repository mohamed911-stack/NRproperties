'use client';

import { useEffect, useRef, useState } from 'react';
import { SITE_CONFIG } from '@/lib/site-config';

function CounterNumber({ target, suffix }: { target: number; suffix: string }) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const duration = 1200;
          const startTime = performance.now();
          const step = (now: number) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-4xl sm:text-5xl font-heading font-bold text-white mb-2">
      {value}
      {suffix}
    </div>
  );
}

export function StatsBanner() {
  return (
    <section
      className="relative py-20 bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('/images/hero-1.webp')" }}
    >
      <div className="absolute inset-0 bg-neutral-950/78" />
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 text-center">
        <h2 className="font-heading text-2xl sm:text-3xl font-bold uppercase tracking-[1.5px] text-white mb-2">
          {SITE_CONFIG.name}
        </h2>
        <p className="text-sm text-white/80 max-w-xl mx-auto mb-12">
          {SITE_CONFIG.tagline} — Trusted residential plots and real estate investments across
          Chennai&apos;s fastest-growing corridors.
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {SITE_CONFIG.stats.map((stat) => (
            <div
              key={stat.label}
              className="p-6 rounded bg-white/5 border border-white/10 backdrop-blur-[2px]"
            >
              <CounterNumber target={stat.value} suffix={stat.suffix} />
              <span className="block h-0.5 w-10 bg-brand mx-auto mb-3" />
              <span className="font-heading text-xs font-bold uppercase tracking-[1.8px] text-white/90">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

