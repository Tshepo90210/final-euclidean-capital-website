import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DUAL_ARENAS } from '../data/siteData';
import { ActionButton, SectionHeader } from '../components/UI';
import { ExperienceFunnel } from '../components/ExperienceFunnel';
import { UniqueResearchVenn } from '../components/UniqueResearchVenn';

gsap.registerPlugin(ScrollTrigger);

export function ApproachPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title =
      'Euclidean Capital: investment strategies for institutions in Sandton';
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.approach-hero-reveal', {
        y: 18,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.arena-card', {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#arenas',
          start: 'top 80%',
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef}>
      {/* 1. HERO: MULTI-HORIZON PREMISE + INTERACTIVE PHILOSOPHY & RESEARCH DIAGRAMS */}
      <section
        id="approach"
        aria-labelledby="approach-h"
        className="pt-12 sm:pt-16 pb-10 sm:pb-14"
      >
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="approach-hero-reveal">
            <SectionHeader
              id="approach-h"
              as="h1"
              eyebrow="Investment approach"
              title="Structured Thinking Across Multiple-Time Horizons"
              // lede="Dispassionate active management decomposes the market into three distinct horizons — tactical, fundamental and structural — and sizes every position to the horizon it belongs to, holding it only while the evidence behind it stands."
              align="left"
            />
          </div>

          {/* Two custom interactive GSAP components seamlessly integrated into the Hero */}
          <div className="approach-hero-reveal mt-10 sm:mt-12 pt-8 sm:pt-10 border-t border-white/15">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
              <ExperienceFunnel />
              <UniqueResearchVenn />
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE TWO ARENAS */}
      <section id="arenas" aria-labelledby="arenas-h" className="pt-10 pb-16 sm:pb-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16">
          <SectionHeader
            id="arenas-h"
            title="Investment Capabilities"
            align="center"
            withRule
          />

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {DUAL_ARENAS.map((arena) => (
              <article
                key={arena.id}
                className="arena-card flex flex-col justify-between gap-6 border border-white/20 bg-white/[0.025] rounded-[2px] p-7 sm:p-8"
              >
                <div className="flex flex-col gap-5">
                  <h3 className="font-display font-normal text-[28px] leading-[1.2] text-white">
                    {arena.title}
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-[#CFD9E4]">
                    {arena.summary}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 pt-2">
                    {arena.capabilities.map((cap) => (
                      <li
                        key={cap.heading}
                        className="text-[13px] leading-[1.5] tracking-[0.04em] uppercase text-[#AEBDCD]"
                      >
                        <strong className="block font-medium text-white tracking-[0.06em] mb-0.5">
                          {cap.heading}
                        </strong>
                        {cap.detail}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-5 pt-5 border-t border-white/20">
                  <div className="flex flex-col gap-1.5 text-[13px] text-[#AEBDCD]">
                    {arena.rules.map((rule) => (
                      <span key={rule}>{rule}</span>
                    ))}
                  </div>
                  <div>
                    <ActionButton to="/contact#inquiry" variant="light" withArrow>
                      {arena.ctaLabel}
                    </ActionButton>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
