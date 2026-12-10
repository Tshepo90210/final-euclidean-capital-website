import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface ExperienceFunnelProps {
  /** Bind the choreography to page scroll instead of auto-looping (default: false) */
  scrubOnScroll?: boolean;
  /** Total duration in seconds for one complete auto-loop cycle (default: 18) */
  loopDuration?: number;
  /** Scroll distance multiplier when scrubOnScroll is enabled (default: '+=550%') */
  scrollEnd?: string;
  /** Optional wrapper classes */
  className?: string;
}

const TARGETS = {
  c1: { x: 214, y: 178 },
  c2: { x: 386, y: 178 },
  c3: { x: 300, y: 302 },
  output: { x: 300, y: 455 },
};

export const ExperienceFunnel: React.FC<ExperienceFunnelProps> = ({
  scrubOnScroll = false,
  loopDuration = 18,
  scrollEnd = '+=550%',
  className = '',
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const isCompleteRef = useRef<boolean>(false);

  const quickRef = useRef<{
    c1X?: gsap.QuickToFunc;
    c1Y?: gsap.QuickToFunc;
    c1Scale?: gsap.QuickToFunc;
    c2X?: gsap.QuickToFunc;
    c2Y?: gsap.QuickToFunc;
    c2Scale?: gsap.QuickToFunc;
    c3X?: gsap.QuickToFunc;
    c3Y?: gsap.QuickToFunc;
    c3Scale?: gsap.QuickToFunc;
    outY?: gsap.QuickToFunc;
    outScale?: gsap.QuickToFunc;
  }>({});

  const resetInteractions = () => {
    const q = quickRef.current;
    q.c1X?.(0);
    q.c1Y?.(0);
    q.c1Scale?.(1);
    q.c2X?.(0);
    q.c2Y?.(0);
    q.c2Scale?.(1);
    q.c3X?.(0);
    q.c3Y?.(0);
    q.c3Scale?.(1);
    q.outY?.(0);
    q.outScale?.(1);

    if (!rootRef.current) return;
    gsap.to(['.f-c1-interact', '.f-c2-interact', '.f-c3-interact'], {
      opacity: 1,
      duration: 0.45,
      ease: 'power2.out',
      overwrite: 'auto',
    });
    gsap.to(['.f-c1-circle', '.f-c2-circle', '.f-c3-circle'], {
      fill: 'rgba(255, 255, 255, 0)',
      duration: 0.45,
      ease: 'power2.out',
      overwrite: 'auto',
    });
    gsap.to('.f-output-fill', {
      fill: 'rgba(255, 255, 255, 0.16)',
      duration: 0.45,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.set(['.f-c1-interact', '.f-c2-interact', '.f-c3-interact'], {
        transformOrigin: '0px 0px',
      });
      gsap.set('.f-output-interact', {
        transformOrigin: '300px 460px',
      });

      quickRef.current = {
        c1X: gsap.quickTo('.f-c1-interact', 'x', { duration: 0.55, ease: 'power3.out' }),
        c1Y: gsap.quickTo('.f-c1-interact', 'y', { duration: 0.55, ease: 'power3.out' }),
        c1Scale: gsap.quickTo('.f-c1-interact', 'scale', { duration: 0.55, ease: 'power3.out' }),
        c2X: gsap.quickTo('.f-c2-interact', 'x', { duration: 0.55, ease: 'power3.out' }),
        c2Y: gsap.quickTo('.f-c2-interact', 'y', { duration: 0.55, ease: 'power3.out' }),
        c2Scale: gsap.quickTo('.f-c2-interact', 'scale', { duration: 0.55, ease: 'power3.out' }),
        c3X: gsap.quickTo('.f-c3-interact', 'x', { duration: 0.55, ease: 'power3.out' }),
        c3Y: gsap.quickTo('.f-c3-interact', 'y', { duration: 0.55, ease: 'power3.out' }),
        c3Scale: gsap.quickTo('.f-c3-interact', 'scale', { duration: 0.55, ease: 'power3.out' }),
        outY: gsap.quickTo('.f-output-interact', 'y', { duration: 0.5, ease: 'power3.out' }),
        outScale: gsap.quickTo('.f-output-interact', 'scale', { duration: 0.5, ease: 'power3.out' }),
      };

      // Ambient breathing pulse on the downward arrow & philosophy badge
      gsap.to('.f-output-pulse', {
        opacity: 0.36,
        scale: 1.025,
        transformOrigin: '300px 460px',
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      const mm = gsap.matchMedia();

      // Static accessible fallback for reduced-motion preferences
      mm.add('(prefers-reduced-motion: reduce)', () => {
        isCompleteRef.current = true;
        gsap.set('.f-c1-group', { x: TARGETS.c1.x, y: TARGETS.c1.y, scale: 1, opacity: 1 });
        gsap.set('.f-c2-group', { x: TARGETS.c2.x, y: TARGETS.c2.y, scale: 1, opacity: 1 });
        gsap.set('.f-c3-group', { x: TARGETS.c3.x, y: TARGETS.c3.y, scale: 1, opacity: 1 });
        gsap.set(['.f-c1-label', '.f-c2-label', '.f-c3-label'], { y: 0, opacity: 1 });
        gsap.set(['.f-funnel-structure', '.f-output-group'], { opacity: 1, y: 0 });
      });

      // Full 18.0s Swiss-editorial motion choreography
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set(['.f-c1-group', '.f-c2-group', '.f-c3-group'], {
          x: 300,
          y: 235,
          scale: 1.38,
          opacity: 0,
        });
        gsap.set(['.f-c1-label', '.f-c2-label', '.f-c3-label'], {
          y: 8,
          opacity: 0,
        });
        gsap.set('.f-funnel-structure', { opacity: 0, y: -12 });
        gsap.set('.f-output-group', { opacity: 0, y: -14 });

        const updateInteractiveState = function (this: gsap.core.Timeline) {
          const t = this.time();
          const active = scrubOnScroll ? t >= 8.6 : t >= 8.6 && t <= 15.8;
          if (active !== isCompleteRef.current) {
            isCompleteRef.current = active;
            if (!active) resetInteractions();
          }
        };

        const tl = gsap.timeline(
          scrubOnScroll
            ? {
                onUpdate: updateInteractiveState,
                scrollTrigger: {
                  trigger: root,
                  start: 'top top',
                  end: scrollEnd,
                  pin: true,
                  scrub: 1.8,
                  anticipatePin: 1,
                },
              }
            : {
                repeat: -1,
                onUpdate: updateInteractiveState,
                defaults: { ease: 'power3.inOut' },
              }
        );

        // ============================================================
        // 0.0s – 2.2s | PILLAR 1: MANAGEMENT CONSULTING & INVESTMENT BANKING
        // ============================================================
        tl.to('.f-c1-group', { opacity: 1, scale: 1.45, duration: 0.65, ease: 'power2.out' }, 0)
          .to('.f-c1-label', { y: 0, opacity: 1, duration: 0.65, ease: 'power2.out' }, 0.15)
          .to('.f-c1-group', { opacity: 0, scale: 1.5, duration: 0.55, ease: 'power2.in' }, 1.65)
          .to('.f-c1-label', { opacity: 0, duration: 0.4 }, 1.65);

        // ============================================================
        // 2.2s – 4.4s | PILLAR 2: GEO-ECONOMICS
        // ============================================================
        tl.to('.f-c2-group', { opacity: 1, scale: 1.45, duration: 0.65, ease: 'power2.out' }, 2.2)
          .to('.f-c2-label', { y: 0, opacity: 1, duration: 0.65, ease: 'power2.out' }, 2.35)
          .to('.f-c2-group', { opacity: 0, scale: 1.5, duration: 0.55, ease: 'power2.in' }, 3.85)
          .to('.f-c2-label', { opacity: 0, duration: 0.4 }, 3.85);

        // ============================================================
        // 4.4s – 6.8s | PILLAR 3: ENTREPRENEURSHIP
        // ============================================================
        tl.to('.f-c3-group', { opacity: 1, scale: 1.45, duration: 0.65, ease: 'power2.out' }, 4.4)
          .to('.f-c3-label', { y: 0, opacity: 1, duration: 0.65, ease: 'power2.out' }, 4.55)
          .to('.f-c3-group', { opacity: 0, scale: 1.5, duration: 0.55, ease: 'power2.in' }, 6.2)
          .to('.f-c3-label', { opacity: 0, duration: 0.4 }, 6.2);

        // ============================================================
        // 6.8s – 9.8s | FUNNEL ASSEMBLY & SYNTHESIS FLOW
        // ============================================================
        tl.to('.f-funnel-structure', { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out' }, 6.8)
          .set('.f-c1-group', { x: 214, y: 75, scale: 0.88 }, 6.95)
          .set('.f-c2-group', { x: 386, y: 75, scale: 0.88 }, 6.95)
          .set('.f-c3-group', { x: 300, y: 125, scale: 0.88 }, 6.95)
          .to(
            '.f-c1-group',
            { x: TARGETS.c1.x, y: TARGETS.c1.y, scale: 1, opacity: 1, duration: 1.85, ease: 'power3.out' },
            7.05
          )
          .to(
            '.f-c2-group',
            { x: TARGETS.c2.x, y: TARGETS.c2.y, scale: 1, opacity: 1, duration: 1.85, ease: 'power3.out' },
            7.15
          )
          .to(
            '.f-c3-group',
            { x: TARGETS.c3.x, y: TARGETS.c3.y, scale: 1, opacity: 1, duration: 1.85, ease: 'power3.out' },
            7.25
          )
          .to(['.f-c1-label', '.f-c2-label', '.f-c3-label'], { y: 0, opacity: 1, duration: 0.8 }, 8.0)
          .to('.f-output-group', { opacity: 1, y: 0, duration: 1.0, ease: 'power3.out' }, 8.6);

        // ============================================================
        // 15.8s – 18.0s | SEAMLESS RESET (Auto-Loop Mode Only)
        // ============================================================
        if (!scrubOnScroll) {
          tl.to('.f-output-group', { opacity: 0, y: 10, duration: 0.6 }, 15.8)
            .to(['.f-c1-label', '.f-c2-label', '.f-c3-label'], { opacity: 0, duration: 0.45 }, 15.95)
            .to(
              ['.f-c1-group', '.f-c2-group', '.f-c3-group'],
              {
                y: '+=24',
                scale: 0.84,
                opacity: 0,
                duration: 1.25,
                ease: 'power3.in',
              },
              16.2
            )
            .to('.f-funnel-structure', { opacity: 0, duration: 0.9 }, 16.6);

          if (loopDuration > 0) {
            tl.duration(loopDuration);
          }
        }
      });
    }, root);

    return () => ctx.revert();
  }, [scrubOnScroll, loopDuration, scrollEnd]);

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!isCompleteRef.current || !svgRef.current) return;

    const rect = svgRef.current.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const mx = ((e.clientX - rect.left) / rect.width) * 600;
    const my = ((e.clientY - rect.top) / rect.height) * 560;

    const getProximity = (cx: number, cy: number, radius = 165, maxPull = 10) => {
      const dx = mx - cx;
      const dy = my - cy;
      const dist = Math.hypot(dx, dy);
      const t = Math.max(0, 1 - dist / radius);
      const ease = t * t * (3 - 2 * t);
      return {
        dist,
        ease,
        tx: dist > 0.001 ? (dx / dist) * maxPull * ease : 0,
        ty: dist > 0.001 ? (dy / dist) * maxPull * ease : 0,
      };
    };

    const c1 = getProximity(TARGETS.c1.x, TARGETS.c1.y);
    const c2 = getProximity(TARGETS.c2.x, TARGETS.c2.y);
    const c3 = getProximity(TARGETS.c3.x, TARGETS.c3.y);
    const out = getProximity(TARGETS.output.x, TARGETS.output.y, 150, 6);

    const q = quickRef.current;
    const overOutput = my > 375 && Math.abs(mx - 300) < 210;

    if (overOutput) {
      q.c1X?.(5);
      q.c1Y?.(7);
      q.c1Scale?.(1.02);

      q.c2X?.(-5);
      q.c2Y?.(7);
      q.c2Scale?.(1.02);

      q.c3X?.(0);
      q.c3Y?.(8);
      q.c3Scale?.(1.03);

      q.outY?.(3);
      q.outScale?.(1.04);

      gsap.to(['.f-c1-interact', '.f-c2-interact', '.f-c3-interact'], {
        opacity: 1,
        duration: 0.35,
        overwrite: 'auto',
      });
      gsap.to(['.f-c1-circle', '.f-c2-circle', '.f-c3-circle'], {
        fill: 'rgba(255, 255, 255, 0.05)',
        duration: 0.35,
        overwrite: 'auto',
      });
      gsap.to('.f-output-fill', {
        fill: 'rgba(255, 255, 255, 0.32)',
        duration: 0.35,
        overwrite: 'auto',
      });
      return;
    }

    q.c1X?.(c1.tx);
    q.c1Y?.(c1.ty);
    q.c1Scale?.(1 + 0.05 * c1.ease);

    q.c2X?.(c2.tx);
    q.c2Y?.(c2.ty);
    q.c2Scale?.(1 + 0.05 * c2.ease);

    q.c3X?.(c3.tx);
    q.c3Y?.(c3.ty);
    q.c3Scale?.(1 + 0.05 * c3.ease);

    q.outY?.(out.ty * 0.4);
    q.outScale?.(1 + 0.02 * out.ease);

    const overC1 = c1.dist < 74;
    const overC2 = c2.dist < 74;
    const overC3 = c3.dist < 74;
    const anyOver = overC1 || overC2 || overC3;

    gsap.to('.f-c1-interact', {
      opacity: !anyOver || overC1 ? 1 : 0.68,
      duration: 0.35,
      overwrite: 'auto',
    });
    gsap.to('.f-c2-interact', {
      opacity: !anyOver || overC2 ? 1 : 0.68,
      duration: 0.35,
      overwrite: 'auto',
    });
    gsap.to('.f-c3-interact', {
      opacity: !anyOver || overC3 ? 1 : 0.68,
      duration: 0.35,
      overwrite: 'auto',
    });

    gsap.to('.f-c1-circle', {
      fill: overC1 ? 'rgba(255, 255, 255, 0.10)' : 'rgba(255, 255, 255, 0)',
      duration: 0.35,
      overwrite: 'auto',
    });
    gsap.to('.f-c2-circle', {
      fill: overC2 ? 'rgba(255, 255, 255, 0.10)' : 'rgba(255, 255, 255, 0)',
      duration: 0.35,
      overwrite: 'auto',
    });
    gsap.to('.f-c3-circle', {
      fill: overC3 ? 'rgba(255, 255, 255, 0.10)' : 'rgba(255, 255, 255, 0)',
      duration: 0.35,
      overwrite: 'auto',
    });
    gsap.to('.f-output-fill', {
      fill: 'rgba(255, 255, 255, 0.16)',
      duration: 0.35,
      overwrite: 'auto',
    });
  };

  return (
    <div
      ref={rootRef}
      className={`relative w-full flex flex-col items-center justify-center overflow-hidden select-none bg-transparent ${className}`}
    >
      {/* Static, non-animated white heading */}
      <h2 className="mb-4 text-center text-2xl sm:text-3xl font-medium tracking-wide text-white">
        Unconventional Yet Relevant Experience
      </h2>

      <svg
        ref={svgRef}
        viewBox="0 0 600 560"
        onMouseMove={handleMouseMove}
        onMouseLeave={resetInteractions}
        className="block w-full max-w-[620px] h-auto bg-transparent cursor-default"
        role="img"
        aria-label="Funnel diagram combining Management Consulting & Investment Banking, Geo-Economics, and Entrepreneurship into a Differentiated Investment Philosophy"
      >
        {/* FUNNEL BACK RIM & OUTER BODY WALLS */}
        <g className="f-funnel-structure" fill="none" stroke="#FFFFFF">
          <path d="M 72 110 A 228 46 0 0 1 528 110" strokeWidth="4" />
          <path
            d="M 94 112 A 206 36 0 0 1 506 112"
            strokeWidth="2.5"
            strokeOpacity="0.85"
          />
          <path
            d="M 72 110 L 246 376 Q 300 396 354 376 L 528 110"
            strokeWidth="4"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </g>

        {/* CIRCLE 1: MANAGEMENT CONSULTING & INVESTMENT BANKING (Top-Left) */}
        <g className="f-c1-group">
          <g className="f-c1-interact">
            <circle
              className="f-c1-circle"
              cx="0"
              cy="0"
              r="74"
              fill="rgba(255, 255, 255, 0)"
              stroke="#FFFFFF"
              strokeWidth="5"
            />
            <text
              className="f-c1-label"
              x="0"
              y="0"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="10"
              fontWeight="500"
              letterSpacing="0.04em"
              fontFamily="Inter, system-ui, -apple-system, sans-serif"
            >
              <tspan x="0" dy="-16">
                MANAGEMENT
              </tspan>
              <tspan x="0" dy="13">
                CONSULTING &amp;
              </tspan>
              <tspan x="0" dy="13">
                INVESTMENT
              </tspan>
              <tspan x="0" dy="13">
                BANKING
              </tspan>
            </text>
          </g>
        </g>

        {/* CIRCLE 2: GEO-ECONOMICS (Top-Right) */}
        <g className="f-c2-group">
          <g className="f-c2-interact">
            <circle
              className="f-c2-circle"
              cx="0"
              cy="0"
              r="74"
              fill="rgba(255, 255, 255, 0)"
              stroke="#FFFFFF"
              strokeWidth="5"
            />
            <text
              className="f-c2-label"
              x="0"
              y="0"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#FFFFFF"
              fontSize="10.5"
              fontWeight="500"
              letterSpacing="0.05em"
              fontFamily="Inter, system-ui, -apple-system, sans-serif"
            >
              GEO-ECONOMICS
            </text>
          </g>
        </g>

        {/* CIRCLE 3: ENTREPRENEURSHIP (Bottom-Center) */}
        <g className="f-c3-group">
          <g className="f-c3-interact">
            <circle
              className="f-c3-circle"
              cx="0"
              cy="0"
              r="74"
              fill="rgba(255, 255, 255, 0)"
              stroke="#FFFFFF"
              strokeWidth="5"
            />
            <text
              className="f-c3-label"
              x="0"
              y="0"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#FFFFFF"
              fontSize="10.5"
              fontWeight="500"
              letterSpacing="0.05em"
              fontFamily="Inter, system-ui, -apple-system, sans-serif"
            >
              ENTREPRENEURSHIP
            </text>
          </g>
        </g>

        {/* FUNNEL FRONT RIM ARC */}
        <g className="f-funnel-structure" fill="none" stroke="#FFFFFF">
          <path d="M 72 110 A 228 46 0 0 0 528 110" strokeWidth="4" />
          <path
            d="M 94 112 A 206 36 0 0 0 506 112"
            strokeWidth="2.5"
            strokeOpacity="0.85"
          />
        </g>

        {/* DOWNWARD ARROW & DIFFERENTIATED INVESTMENT PHILOSOPHY OUTPUT */}
        <g className="f-output-group">
          <g className="f-output-interact">
            <path
              className="f-output-fill"
              d="M 286 398 H 314 V 422 H 328 L 300 448 L 272 422 H 286 Z"
              fill="rgba(255, 255, 255, 0.16)"
              stroke="#FFFFFF"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            <path
              className="f-output-pulse"
              d="M 286 398 H 314 V 422 H 328 L 300 448 L 272 422 H 286 Z"
              fill="rgba(255, 255, 255, 0.25)"
              opacity="0.1"
            />

            <rect
              className="f-output-fill"
              x="120"
              y="466"
              width="360"
              height="68"
              rx="14"
              fill="rgba(255, 255, 255, 0.16)"
              stroke="#FFFFFF"
              strokeWidth="3.5"
            />
            <rect
              className="f-output-pulse"
              x="120"
              y="466"
              width="360"
              height="68"
              rx="14"
              fill="rgba(255, 255, 255, 0.22)"
              opacity="0.1"
            />
            <text
              x="300"
              y="494"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="13.5"
              fontWeight="500"
              letterSpacing="0.08em"
              fontFamily="Inter, system-ui, -apple-system, sans-serif"
            >
              <tspan x="300" dy="0">
                DIFFERENTIATED INVESTMENT
              </tspan>
              <tspan x="300" dy="20">
                PHILOSOPHY
              </tspan>
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};

export default ExperienceFunnel;