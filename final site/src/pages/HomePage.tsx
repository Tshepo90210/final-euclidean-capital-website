import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import heroNetworkImg from '../assets/hero-network.png';
import {
  BRIEFINGS,
  FRAMEWORK_PILLARS,
  HOME_STRATEGIES,
  PEDIGREE_FIRMS,
} from '../data/siteData';
import { ActionButton, SectionHeader } from '../components/UI';
import {
  ChartIcon,
  ColumnsIcon,
  GlobeLineIcon,
  LayersIcon,
  ScalesIcon,
} from '../components/Icons';
import { BriefingCard } from '../components/BriefingCard';
import { GlobeScrollytelling } from '../components/GlobeScrollytelling';

gsap.registerPlugin(ScrollTrigger);

const FRAMEWORK_ICONS = {
  alpha: ChartIcon,
  style: ScalesIcon,
  dual: LayersIcon,
  pedigree: ColumnsIcon,
} as const;

const PEDIGREE_ICONS = {
  'sp-global': ChartIcon,
  bloomberg: GlobeLineIcon,
  coronation: ColumnsIcon,
  steyn: ScalesIcon,
} as const;

export function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = 'Euclidean Capital: independent asset management in Sandton';
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      gsap.utils.toArray<HTMLElement>('.ec-stagger-group').forEach((group) => {
        const items = group.querySelectorAll('.ec-stagger-item');
        if (!items.length) return;
        gsap.from(items, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          stagger: 0.09,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const homeBriefings = BRIEFINGS.filter((b) => b.featuredOnHome).slice(0, 3);

  return (
    <div ref={pageRef}>
      {/* 1. HERO SECTION */}
      <section
        aria-labelledby="hero-h"
        className="relative min-h-[calc(100svh-72px)] flex items-center justify-center overflow-hidden isolate py-16"
      >
        <img
          src={heroNetworkImg}
          alt="A network of linked spheres representing connected global markets"
          className="absolute inset-0 w-full h-full object-cover object-center -z-20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-b from-[#12182B]/45 via-[#12182B]/35 to-[#12182B]/70"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16 w-full">
          <div className="max-w-[880px] mx-auto text-center flex flex-col items-center gap-8">
            <h1
              id="hero-h"
              className="hero-reveal font-display font-normal text-[clamp(1.65rem,2.4vw,2.15rem)] leading-[1.42] text-white"
            >Dispassionate, Style-Agnostic Active Investment Management can deliver consistent superior risk adjusted returns if and only if the appropriate research is conducted and executed upon efficiently, across various time horizons.
            </h1>
                          {/* Dispassionate, style-agnostic active investment management can deliver
              consistent <span className="ec-alpha-word">alpha</span> if and only if the
              appropriate research is conducted and executed efficiently, across various
              time horizons. */}

            <div className="hero-reveal flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4 w-full sm:w-auto">
              <ActionButton to="/approach" variant="primary" withArrow>
                Our investment approach
              </ActionButton>
              {/* <ActionButton to="/insights" variant="light">
                Read weekly insights
              </ActionButton> */}
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE SYMBIOTIC FIDUCIARY FRAMEWORK */}
      <section id="framework" aria-labelledby="framework-h" className="py-14 sm:py-18 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16">
          <SectionHeader
            id="framework-h"
            title="The Symbiotic Fiduciary Framework"
            align="center"
            withRule
          />

          <div className="ec-stagger-group mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FRAMEWORK_PILLARS.map((pillar) => {
              const Icon = FRAMEWORK_ICONS[pillar.id as keyof typeof FRAMEWORK_ICONS];
              return (
                <article
                  key={pillar.id}
                  className="ec-stagger-item border border-white/25 bg-white/[0.03] rounded-[2px] p-6 sm:p-7 flex flex-col gap-3.5 hover:border-[#749DCB]/60 transition-colors"
                >
                  <span className="text-[#749DCB]">
                    <Icon className="w-7 h-7" />
                  </span>
                  <h3 className="font-display font-normal text-[22px] leading-[1.22] text-white">
                    {pillar.title}
                  </h3>
                  <p className="text-[15px] leading-[1.62] text-[#CFD9E4]">
                    {pillar.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. OUR STRATEGIES */}
      <section id="strategies" aria-labelledby="strategies-h" className="pt-4 pb-16 sm:pb-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16">
          <SectionHeader id="strategies-h" title="Our Strategies" align="left" withRule />

          <div className="ec-stagger-group mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {HOME_STRATEGIES.map((strategy) => (
              <article
                key={strategy.id}
                className="ec-stagger-item border border-white/25 bg-white/[0.03] rounded-[2px] p-7 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div className="flex flex-col gap-4">
                  <h3 className="font-display font-normal text-2xl sm:text-[26px] leading-[1.22] text-white">
                    {strategy.title}
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-[#CFD9E4]">
                    {strategy.summary}
                  </p>
                  <ul className="flex flex-col gap-3 pt-1">
                    {strategy.bullets.map((b) => (
                      <li
                        key={b.lead}
                        className="grid grid-cols-[14px_1fr] gap-3 text-sm leading-[1.58] text-[#CFD9E4]"
                      >
                        <span
                          aria-hidden="true"
                          className="w-2.5 h-2.5 mt-1.5 rounded-full border border-[#749DCB]"
                        />
                        <span>
                          <strong className="font-medium text-white">{b.lead}</strong>{' '}
                          {b.body}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/15">
                  <ActionButton to={strategy.ctaTo} variant="light">
                    {strategy.ctaLabel}
                  </ActionButton>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. GEOECONOMIC COMMENTARY & SCROLLYTELLING GLOBE (HOME ONLY) */}
      <GlobeScrollytelling />

      {/* 5. BRIEFINGS ROW CONNECTED DIRECTLY UNDER THE GLOBE */}
      <section
        id="briefings"
        aria-label="Latest desk briefings"
        className="pt-10 pb-14 sm:pb-18 bg-[#12182B]/40"
      >
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="ec-stagger-group grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {homeBriefings.map((article) => (
              <div key={article.slug} className="ec-stagger-item flex">
                <BriefingCard article={article} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. INSTITUTIONAL PEDIGREE */}
      <section id="pedigree" aria-labelledby="pedigree-h" className="py-14 sm:py-18 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <SectionHeader
                id="pedigree-h"
                eyebrow="Institutional heritage · global standards"
                title="Institutional experience Built at Global Leaders"
                lede="Euclidean capital synthesises over two decades of tier one institutional corporate,financial and economic knowledge into an independent african investment boutique"
                align="left"
              />
            </div>
            <div className="lg:col-span-5 flex lg:justify-end">
              <ActionButton to="/about" variant="light">
                Meet the team
              </ActionButton>
            </div>
          </div>

          {/* <div className="ec-stagger-group mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PEDIGREE_FIRMS.map((firm) => {
              const Icon = PEDIGREE_ICONS[firm.id as keyof typeof PEDIGREE_ICONS];
              return (
                <div
                  key={firm.id}
                  className="ec-stagger-item grid grid-cols-[30px_1fr] gap-3.5 items-center p-5 border border-white/25 rounded-[2px] bg-white/[0.02]"
                >
                  <span className="text-[#749DCB]">
                    <Icon className="w-7 h-7" />
                  </span>
                  <div>
                    <span className="block text-sm font-medium text-white">
                      {firm.name}
                    </span>
                    <span className="block text-xs text-[#AEBDCD]">{firm.role}</span>
                  </div>
                </div>
              );
            })}
          </div> */}
        </div>
      </section>
    </div>
  );
}
