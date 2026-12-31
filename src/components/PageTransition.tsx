'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';

const MIN_DISPLAY_MS = 1400;
const FADE_OUT_MS = 350;
const SAFETY_TIMEOUT_MS = 15000;

export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<'idle' | 'drawing' | 'exiting'>('drawing');
  const [runId, setRunId] = useState(0);
  const minTimerRef = useRef<number | null>(null);
  const exitTimerRef = useRef<number | null>(null);
  const safetyTimerRef = useRef<number | null>(null);
  const pendingPathRef = useRef<string | null>(null);
  const minElapsedRef = useRef(false);
  const routeArrivedRef = useRef(false);
  const initialDoneRef = useRef(false);

  const clearTimers = () => {
    if (minTimerRef.current) window.clearTimeout(minTimerRef.current);
    if (exitTimerRef.current) window.clearTimeout(exitTimerRef.current);
    if (safetyTimerRef.current) window.clearTimeout(safetyTimerRef.current);
    minTimerRef.current = null;
    exitTimerRef.current = null;
    safetyTimerRef.current = null;
  };

  const finishTransition = () => {
    if (pendingPathRef.current === null) return;
    pendingPathRef.current = null;
    minElapsedRef.current = false;
    routeArrivedRef.current = false;
    if (safetyTimerRef.current) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }

    // Wait for a paint + any images inside <main> to finish loading
    const waitForReady = () => {
      const main = document.querySelector('main');
      const imgs = main
        ? Array.from(main.querySelectorAll('img')).filter((img) => !img.complete)
        : [];

      const startExit = () => {
        setPhase('exiting');
        exitTimerRef.current = window.setTimeout(() => {
          setPhase('idle');
        }, FADE_OUT_MS);
      };

      if (imgs.length === 0) {
        requestAnimationFrame(() => requestAnimationFrame(startExit));
        return;
      }

      let remaining = imgs.length;
      let done = false;
      const onSettled = () => {
        if (done) return;
        remaining -= 1;
        if (remaining <= 0) {
          done = true;
          requestAnimationFrame(startExit);
        }
      };

      imgs.forEach((img) => {
        img.addEventListener('load', onSettled, { once: true });
        img.addEventListener('error', onSettled, { once: true });
      });

      // Cap image wait so a slow external image never traps the user
      window.setTimeout(() => {
        if (!done) {
          done = true;
          startExit();
        }
      }, 4000);
    };

    waitForReady();
  };

  // Play the NR logo draw animation on initial site load
  useEffect(() => {
    if (initialDoneRef.current) return;
    initialDoneRef.current = true;

    let minDone = false;
    let pageLoaded = document.readyState === 'complete';

    const tryExit = () => {
      if (!minDone || !pageLoaded) return;
      if (safetyTimerRef.current) {
        window.clearTimeout(safetyTimerRef.current);
        safetyTimerRef.current = null;
      }
      setPhase('exiting');
      exitTimerRef.current = window.setTimeout(() => {
        setPhase('idle');
      }, FADE_OUT_MS);
    };

    const onLoad = () => {
      pageLoaded = true;
      tryExit();
    };

    if (!pageLoaded) {
      window.addEventListener('load', onLoad, { once: true });
    }

    minTimerRef.current = window.setTimeout(() => {
      minDone = true;
      tryExit();
    }, MIN_DISPLAY_MS);

    safetyTimerRef.current = window.setTimeout(() => {
      setPhase('exiting');
      exitTimerRef.current = window.setTimeout(() => {
        setPhase('idle');
      }, FADE_OUT_MS);
    }, SAFETY_TIMEOUT_MS);

    return () => {
      window.removeEventListener('load', onLoad);
      clearTimers();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Detect when the destination pathname has mounted
  useEffect(() => {
    if (pendingPathRef.current !== null && phase === 'drawing') {
      routeArrivedRef.current = true;
      if (minElapsedRef.current) {
        finishTransition();
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, phase]);

  // Intercept internal link clicks
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a');
      if (!anchor) return;

      if (anchor.hasAttribute('download')) return;
      const targetAttr = anchor.getAttribute('target');
      if (targetAttr && targetAttr !== '_self') return;

      const rawHref = anchor.getAttribute('href');
      if (!rawHref) return;
      if (
        rawHref.startsWith('#') ||
        rawHref.startsWith('mailto:') ||
        rawHref.startsWith('tel:') ||
        rawHref.startsWith('javascript:')
      ) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      // Don't trigger for admin routes
      if (url.pathname.startsWith('/admin')) return;

      const currentUrl = new URL(window.location.href);
      if (url.pathname === currentUrl.pathname && url.search === currentUrl.search) {
        return;
      }

      e.preventDefault();
      clearTimers();

      const nextHref = `${url.pathname}${url.search}${url.hash}`;
      pendingPathRef.current = url.pathname;
      minElapsedRef.current = false;
      routeArrivedRef.current = false;
      setRunId((n) => n + 1);
      setPhase('drawing');

      // Start loading the next page immediately while the logo draws
      router.push(nextHref);

      // Keep the overlay until at least MIN_DISPLAY_MS has passed AND the route has arrived
      minTimerRef.current = window.setTimeout(() => {
        minElapsedRef.current = true;
        if (routeArrivedRef.current) {
          finishTransition();
        }
      }, MIN_DISPLAY_MS);

      // Safety fallback so the overlay can never get permanently stuck
      safetyTimerRef.current = window.setTimeout(() => {
        pendingPathRef.current = null;
        minElapsedRef.current = false;
        routeArrivedRef.current = false;
        setPhase('exiting');
        exitTimerRef.current = window.setTimeout(() => {
          setPhase('idle');
        }, FADE_OUT_MS);
      }, SAFETY_TIMEOUT_MS);
    };

    document.addEventListener('click', handleClick, true);
    return () => {
      document.removeEventListener('click', handleClick, true);
      clearTimers();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  if (phase === 'idle') return null;

  return (
    <div
      aria-hidden="true"
      className={`nr-transition-overlay fixed inset-0 z-[100] flex items-center justify-center bg-white transition-opacity duration-200 ${
        phase === 'exiting' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <svg
        key={runId}
        viewBox="0 0 240 210"
        className="w-40 h-36 sm:w-48 sm:h-44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left / outer overlapping roofline */}
        <path
          d="M 50 158 L 28 158 L 28 64 L 92 14 L 166 78 L 166 108"
          stroke="#c8161d"
          strokeWidth="6.5"
          strokeLinecap="square"
          strokeLinejoin="miter"
          pathLength="1"
          className="nr-draw-path nr-draw-roof-left"
        />

        {/* Right / inner overlapping roofline */}
        <path
          d="M 74 128 L 62 128 L 62 66 L 122 14 L 198 76 L 198 92 L 184 92"
          stroke="#c8161d"
          strokeWidth="6.5"
          strokeLinecap="square"
          strokeLinejoin="miter"
          pathLength="1"
          className="nr-draw-path nr-draw-roof-right"
        />

        {/* Bold serif-inspired NR monogram — outline draws in, then fills solid red */}
        <text
          x="74"
          y="174"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontWeight="700"
          fontSize="102"
          stroke="#c8161d"
          strokeWidth="3.2"
          fill="#c8161d"
          strokeLinejoin="round"
          pathLength="1"
          className="nr-draw-path nr-draw-letter-n nr-fill-letter"
        >
          N
        </text>
        <text
          x="146"
          y="174"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontWeight="700"
          fontSize="102"
          stroke="#c8161d"
          strokeWidth="3.2"
          fill="#c8161d"
          strokeLinejoin="round"
          pathLength="1"
          className="nr-draw-path nr-draw-letter-r nr-fill-letter"
        >
          R
        </text>
      </svg>
    </div>
  );
}
