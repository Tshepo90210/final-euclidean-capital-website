import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import langaImg from '../assets/team-langa-malimela.png';
import { BRIEFINGS } from '../data/siteData';
import { ArrowGlyph, SectionHeader } from '../components/UI';
import { BriefingCard } from '../components/BriefingCard';

gsap.registerPlugin(ScrollTrigger);

export function InsightsPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title =
      'Euclidean Capital: institutional research and market intelligence in Sandton';
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.insights-reveal', {
        y: 18,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.insights-card', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#all',
          start: 'top 80%',
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const [featured, ...archive] = BRIEFINGS;

  return (
    <div ref={pageRef}>
      {/* 1. THE DESK */}
      <section id="desk" aria-labelledby="desk-h" className="pt-12 sm:pt-16 pb-6 sm:pb-8">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="insights-reveal">
            <SectionHeader
              id="desk-h"
              as="h1"
              title="A Euclidean Perspective"
              lede="Insights From Our Intersectional Research"
              align="center"
            />
          </div>
        </div>
      </section>

      {/* 2. THE FEATURED BRIEFING */}
      <section id="featured" aria-labelledby="featured-h" className="py-6 sm:py-8">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="insights-reveal w-full border border-white/25 bg-white/[0.03] rounded-[3px] p-7 sm:p-10">
            <span className="block text-[12px] font-medium tracking-[0.18em] uppercase text-[#749DCB] mb-3.5">
              Institutional research &middot; Markets analysis &middot; Geopolitics
            </span>
            <h2
              id="featured-h"
              className="font-display font-normal text-[clamp(1.75rem,2.6vw,2.5rem)] leading-[1.15] text-white max-w-4xl"
            >
              <Link
                to={`/insights/${featured.slug}`}
                className="hover:text-[#D9E7F7] transition-colors"
              >
                {featured.title}
              </Link>
            </h2>
            <p className="mt-4 text-[clamp(1rem,1.1vw,1.125rem)] leading-[1.65] text-[#D5DEE8] max-w-4xl">
              An analysis of how emerging market supply chains are adjusting to shifting
              trade policies, and where asymmetric equity opportunities are emerging on the
              JSE. Forensic evaluation reveals deep mispricings across defensive industrial
              export platforms facing structurally decoupled demand.
            </p>

            <div className="mt-6 grid grid-cols-[56px_1fr] sm:grid-cols-[56px_1fr_auto] gap-4 items-center border border-white/20 px-4 py-3 rounded-[2px] max-w-2xl">
              <img
                src={langaImg}
                alt={featured.author}
                className="w-14 h-14 object-cover object-top rounded-[3px]"
              />
              <div>
                <strong className="block text-base font-medium text-white">
                  {featured.author}
                </strong>
                <span className="text-sm text-[#AEBDCD]">{featured.authorRole}</span>
              </div>
              <p className="col-span-2 sm:col-span-1 text-sm text-[#AEBDCD]">
                {featured.date} &middot; {featured.readTime}
              </p>
            </div>

            <hr className="my-6 border-white/20" />

            <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#AEBDCD]">
              <Link
                to={`/insights/${featured.slug}`}
                className="ec-arrow-btn inline-flex items-center gap-2 text-sm font-medium text-white hover:text-[#749DCB] transition-colors"
              >
                <span>Read full briefing</span>
                <ArrowGlyph className="w-3.5 h-3.5" />
              </Link>
              <a
                href="#all"
                className="ec-arrow-btn inline-flex items-center gap-2 text-[#749DCB] hover:text-white transition-colors uppercase tracking-[0.1em]"
              >
                <span>View all insights</span>
                <ArrowGlyph className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ALL THE BRIEFINGS */}
      <section id="all" aria-labelledby="all-h" className="pt-10 pb-16 sm:pb-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16">
          <SectionHeader id="all-h" title="Insights" align="center" withRule />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {archive.map((article) => (
              <div key={article.slug} className="insights-card flex">
                <BriefingCard
                  article={article}
                  footerLeft={`${article.tags[1] ?? article.author} · ${article.readTime}`}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
