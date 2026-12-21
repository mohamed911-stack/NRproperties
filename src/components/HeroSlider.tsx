'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Poster } from '@/lib/types';

export function HeroSlider({ posters }: { posters: Poster[] }) {
  const [current, setCurrent] = useState(0);
  const count = posters.length;

  useEffect(() => {
    if (count <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % count);
    }, 5500);
    return () => clearInterval(timer);
  }, [count]);

  if (count === 0) return null;

  const prev = () => setCurrent((c) => (c - 1 + count) % count);
  const next = () => setCurrent((c) => (c + 1) % count);

  return (
    <section className="relative w-full bg-white overflow-hidden">
      {posters.map((poster, index) => {
        const isActive = index === current;
        return (
          <div
            key={poster.id}
            className={`transition-opacity duration-700 ${
              isActive
                ? 'relative opacity-100 z-10'
                : 'absolute inset-0 opacity-0 z-0 pointer-events-none'
            }`}
          >
            {poster.mobile_image_url ? (
              <>
                <img
                  src={poster.mobile_image_url}
                  alt={poster.title}
                  className="block sm:hidden w-full h-auto max-h-[340px] object-contain mx-auto"
                />
                <img
                  src={poster.image_url}
                  alt={poster.title}
                  className="hidden sm:block w-full h-auto max-h-[560px] object-contain mx-auto"
                />
              </>
            ) : (
              <img
                src={poster.image_url}
                alt={poster.title}
                className="w-full h-auto max-h-[340px] sm:max-h-[560px] object-contain mx-auto block"
              />
            )}
          </div>
        );
      })}

      {/* Arrow controls */}
      {count > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/35 hover:bg-brand text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-black/35 hover:bg-brand text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </>
      )}

      {/* Bullet Indicators */}
      {count > 1 && (
        <div className="absolute bottom-2.5 sm:bottom-5 right-3 sm:right-6 z-20 flex items-center gap-2">
          {posters.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setCurrent(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                idx === current ? 'w-7 bg-brand border border-white' : 'w-2.5 bg-white/60 hover:bg-white'
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}

