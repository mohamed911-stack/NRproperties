'use client';

import { useState } from 'react';
import { Quote } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/site-config';

export function TestimonialsSlider() {
  const [active, setActive] = useState(0);
  const items = SITE_CONFIG.testimonials;
  const current = items[active];

  return (
    <section
      className="relative py-20 bg-cover bg-center"
      style={{ backgroundImage: "url('/images/hero-2.webp')" }}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, rgba(127,13,18,0.92) 0%, rgba(24,24,27,0.88) 100%)',
        }}
      />

      <div className="relative z-10 max-w-[1000px] mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold uppercase tracking-[1.5px] text-white mb-2">
            What Our Clients Say About Us
          </h2>
          <span className="block h-0.5 w-14 bg-white mx-auto" />
        </div>

        {/* 6-Avatar Interactive Selector (matching Golden Nest layout) */}
        <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-10">
          {items.map((item, idx) => {
            const isSelected = idx === active;
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => setActive(idx)}
                aria-label={`Read testimonial from ${item.name}`}
                className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center font-heading text-sm font-bold transition-all cursor-pointer border-2 ${
                  isSelected
                    ? 'bg-white text-brand border-white scale-110 shadow-lg'
                    : 'bg-white/15 text-white border-white/40 hover:bg-white/25'
                }`}
              >
                {item.initials}
              </button>
            );
          })}
        </div>

        {/* Active Quote Card */}
        <div className="bg-white/10 border border-white/15 rounded-md p-7 sm:p-10 text-center backdrop-blur-[2px]">
          <Quote className="w-8 h-8 text-white/60 mx-auto mb-4" />
          <p className="text-base sm:text-lg text-white leading-relaxed italic max-w-2xl mx-auto mb-6">
            &ldquo;{current.quote}&rdquo;
          </p>
          <div className="inline-flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white text-brand font-heading font-bold text-xs flex items-center justify-center">
              {current.initials}
            </div>
            <div className="text-left">
              <div className="font-heading text-sm font-bold uppercase tracking-wider text-white">
                {current.name}
              </div>
              <div className="text-xs text-white/80">{current.location}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

