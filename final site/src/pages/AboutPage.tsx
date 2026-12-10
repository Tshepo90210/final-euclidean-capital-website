import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import leatherPortfolioImg from '../assets/leather-portfolio.png';
import siboImg from '../assets/team-sibo-khumalo.png';
import langaImg from '../assets/team-langa-malimela.png';
import bryanImg from '../assets/team-bryan-shuping.png';
import { TEAM_MEMBERS } from '../data/siteData';
import { SectionHeader } from '../components/UI';

gsap.registerPlugin(ScrollTrigger);

const TEAM_PORTRAITS = {
  sibo: siboImg,
  langa: langaImg,
  bryan: bryanImg,
} as const;

export function AboutPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = 'Euclidean Capital: the people behind an independent asset manager in Sandton';
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 18,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      gsap.from('.convergence-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.14,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '#convergence',
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from('.team-card', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.team-grid',
          start: 'top 82%',
          once: true,
        },
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef}>
      {/* 1. THE FIRM AND ITS DICTIONARY CARD */}
      <section id="about" aria-labelledby="about-h" className="py-12 sm:py-16 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="about-reveal lg:col-span-6 flex flex-col gap-5">
              <span className="text-[12px] font-medium tracking-[0.18em] uppercase text-[#749DCB]">
                Institutional foundation
              </span>
              <h1
                id="about-h"
                className="font-display font-normal text-[clamp(2rem,3vw,2.75rem)] leading-[1.12] text-white"
              >
                About Euclidean Capital
              </h1>
              <p className="text-[clamp(1rem,1.1vw,1.125rem)] leading-[1.68] text-[#D5DEE8]">
                Euclidean Capital is a level one BBBEE investment manager established in 2023. The firm was started with the aim to bring the expertise of its investment team to the market in order to assist clients to meet and exceed their wealth creation goals. Euclidean intends to be an investment manager that represents the rich tapestry of South Africa, while competing with the best-in-class peers locally and globally. 
              </p>
            </div>

            <div className="about-reveal lg:col-span-6">
              <aside
                aria-label="Definition of Euclidean Capital"
                className="border border-white/40 rounded-[4px] bg-white/[0.03] p-7 sm:p-8 flex flex-col gap-4"
              >
                <p className="font-display text-[32px] leading-tight text-white">
                  Euclidean Capital
                </p>
                <div className="flex flex-col gap-1">
                  <p className="text-[13px] tracking-[0.08em] uppercase text-[#749DCB]">
                    /ju&#720;&#712;kl&#618;i.d&#601;n &#712;k&#230;p.&#618;.t&#601;l/ &middot; noun
                  </p>
                  <p className="text-[13px] tracking-[0.08em] uppercase text-[#749DCB]">
                    Finance &middot; Active asset management
                  </p>
                </div>

                <blockquote className="p-5 border border-white/25 rounded-[3px] bg-[#12182B]/35 text-[15px] leading-[1.65] text-[#DBE4EE]">
                  &ldquo;Named after Euclid, the ancient Greek mathematician known as the
                  &lsquo;Father of Geometry&rsquo;,  whose principles of logic, structure and reasoning continue to shape modern science and thought.These principles inform Euclidean's intersectional research process.{' '}
                  {/* <strong className="font-medium text-white">Euclidean Capital</strong>{' '}
                  &mdash; investment philosophy and research methodology.&rdquo; */}
                </blockquote>

                {/* <p className="pt-4 border-t border-white/20 text-xs tracking-[0.12em] uppercase text-[#AEBDCD]">
                  Structured thinking &middot; Active management &middot; Enduring value
                </p> */}
              </aside>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE ANALYTICAL CONVERGENCE BAND */}
      <section
        id="convergence"
        aria-labelledby="convergence-h"
        className="relative overflow-hidden isolate py-18 sm:py-24 flex items-center"
      >
        <img
          src={leatherPortfolioImg}
          alt="The firm's EC monogram pressed into dark leather"
          className="absolute inset-0 w-full h-full object-cover object-[50%_42%] -z-20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-b from-[#12182B]/70 via-[#12182B]/55 to-[#12182B]/80"
        />

        <div className="relative z-10 max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16 w-full">
          <div className="convergence-reveal">
            <SectionHeader
              id="convergence-h"
              // eyebrow="Our analytical convergence"
              title="Our Vision and Mission"
              align="center"
            />
          </div>

          <div className="mt-8 max-w-[920px] mx-auto text-center flex flex-col gap-5">
            <p className="convergence-reveal text-[15px] leading-[1.8] tracking-[0.02em] uppercase text-[#E4EBF3]">
               To be the preeminent southern african investment management company that competes with the best in class local and international peers. to build a natural springboard for South African investment finance professionals to hone their skills  and advance their careers in our industry. 
            </p> AND
            <p className="convergence-reveal text-[15px] leading-[1.8] tracking-[0.02em] uppercase text-[#E4EBF3]">
             To be a responsible custodian of stakeholder financial capital and resources, continuously striving to generate sustainable as well as commendable value, both economic and social, from the trust bestowed by stakeholders. 
            </p>
          </div>
        </div>
      </section>

      {/* 3. THE TEAM */}
      <section id="team" aria-labelledby="team-h" className="py-14 sm:py-18 lg:py-20">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-10 lg:px-16">
          <SectionHeader
            id="team-h"
            eyebrow="Our team"
            title="The partners behind the desk"
            lede="“Structured thinking. Active management. Enduring value.”"
            align="center"
          />

          <div className="team-grid mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {TEAM_MEMBERS.map((member) => (
              <figure key={member.name} className="team-card flex flex-col gap-3.5">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[6px] border border-white/15 bg-[#1B2338]">
                  <img
                    src={TEAM_PORTRAITS[member.imageKey]}
                    alt={`${member.name}, ${member.role}`}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#12182B]/40 to-transparent pointer-events-none"
                  />
                </div>
                <figcaption>
                  <h3 className="font-display font-normal text-[23px] text-white">
                    {member.name}
                  </h3>
                  <p className="text-[13px] text-[#AEBDCD] mt-0.5">{member.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
