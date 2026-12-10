import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowGlyph } from './UI';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_FRAMES = 299;

function getFrameUrl(index: number): string {
  const clamped = Math.max(1, Math.min(TOTAL_FRAMES, index + 1));
  return `/globe-frames/ezgif-frame-${String(clamped).padStart(3, '0')}.jpg`;
}

export function GlobeScrollytelling() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(new Array(TOTAL_FRAMES).fill(null));
  const currentFrameRef = useRef<number>(0);
  const [firstFrameReady, setFirstFrameReady] = useState(false);

  const findNearestLoadedImage = (targetIndex: number): HTMLImageElement | null => {
    const imgs = imagesRef.current;
    const exact = imgs[targetIndex];
    if (exact && exact.complete && exact.naturalWidth > 0) return exact;

    for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
      const prev = targetIndex - offset;
      if (prev >= 0) {
        const img = imgs[prev];
        if (img && img.complete && img.naturalWidth > 0) return img;
      }
      const next = targetIndex + offset;
      if (next < TOTAL_FRAMES) {
        const img = imgs[next];
        if (img && img.complete && img.naturalWidth > 0) return img;
      }
    }
    return null;
  };

  const renderFrame = (frameIndex: number) => {
    const canvas = canvasRef.current;
    const img = findNearestLoadedImage(frameIndex);
    if (!canvas || !img) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const targetW = Math.max(1, Math.floor(rect.width * dpr));
    const targetH = Math.max(1, Math.floor(rect.height * dpr));

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const canvasAspect = targetW / targetH;
    const imgAspect = img.naturalWidth / img.naturalHeight;

    let drawW: number;
    let drawH: number;
    let offsetX: number;
    let offsetY: number;

    if (canvasAspect > imgAspect) {
      drawW = targetW;
      drawH = targetW / imgAspect;
      offsetX = 0;
      offsetY = (targetH - drawH) * 0.42;
    } else {
      drawH = targetH;
      drawW = targetH * imgAspect;
      offsetX = (targetW - drawW) * 0.5;
      offsetY = 0;
    }

    ctx.clearRect(0, 0, targetW, targetH);
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  };

  useEffect(() => {
    let mounted = true;
    const imgs = imagesRef.current;

    // Prioritize key frames first (0, every 6th frame), then remaining frames for smooth scrubbing
    const loadOrder: number[] = [];
    const seen = new Set<number>();
    const addIndex = (idx: number) => {
      if (!seen.has(idx)) {
        seen.add(idx);
        loadOrder.push(idx);
      }
    };

    addIndex(0);
    for (let i = 0; i < TOTAL_FRAMES; i += 6) addIndex(i);
    for (let i = 0; i < TOTAL_FRAMES; i++) addIndex(i);

    let cursor = 0;
    const CONCURRENCY = 10;

    const loadNext = () => {
      if (!mounted || cursor >= loadOrder.length) return;
      const idx = loadOrder[cursor++];
      const img = new Image();
      img.decoding = 'async';
      img.src = getFrameUrl(idx);
      img.onload = () => {
        if (!mounted) return;
        imgs[idx] = img;
        if (idx === 0) {
          setFirstFrameReady(true);
          renderFrame(currentFrameRef.current);
        } else if (Math.abs(currentFrameRef.current - idx) <= 2) {
          renderFrame(currentFrameRef.current);
        }
        loadNext();
      };
      img.onerror = () => {
        if (mounted) loadNext();
      };
    };

    for (let c = 0; c < CONCURRENCY; c++) {
      loadNext();
    }

    const handleResize = () => {
      renderFrame(currentFrameRef.current);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      mounted = false;
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      renderFrame(0);
      return;
    }

    const ctx = gsap.context(() => {
      const state = { frame: 0 };

      gsap.to(state, {
        frame: TOTAL_FRAMES - 1,
        snap: 'frame',
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top 72px',
          end: '+=1150',
          pin: true,
          scrub: 0.45,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
        onUpdate: () => {
          const next = Math.round(state.frame);
          if (next !== currentFrameRef.current) {
            currentFrameRef.current = next;
            renderFrame(next);
          }
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="commentary-h"
      className="relative w-full h-[78svh] min-h-[540px] max-h-[860px] overflow-hidden bg-[#0b101d] flex items-end"
    >
      {!firstFrameReady && (
        <img
          src="/globe-frames/ezgif-frame-001.jpg"
          alt="The earth at night, seen from space"
          className="absolute inset-0 w-full h-full object-cover object-[50%_42%]"
        />
      )}

      <canvas
        ref={canvasRef}
        aria-label="Interactive rotating globe seen from space"
        className="absolute inset-0 w-full h-full block"
      />

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-[#12182B] via-[#12182B]/70 to-transparent pointer-events-none"
      />

      <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16 pb-10 sm:pb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/20 pb-5">
          <h2
            id="commentary-h"
            className="font-display font-normal text-[clamp(1.65rem,2.7vw,2.625rem)] leading-[1.12] text-white"
          >
            Euclidean Perspectives &middot; Geoeconomic Commentary
          </h2>
          <Link
            to="/insights"
            className="ec-arrow-btn inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase text-[#D5DEE8] hover:text-[#749DCB] transition-colors shrink-0 pb-1"
          >
            <span>View all insights</span>
            <ArrowGlyph className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
