import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface UniqueResearchVennProps {
  /** Bind the choreography to page scroll instead of auto-looping (default: false) */
  scrubOnScroll?: boolean;
  /** Total duration in seconds for one complete auto-loop cycle (default: 18) */
  loopDuration?: number;
  /** Scroll distance multiplier when scrubOnScroll is enabled (default: '+=550%') */
  scrollEnd?: string;
  /** Optional wrapper classes */
  className?: string;
}

const CENTERS = {
  p1: { x: 300, y: 171 },
  p2: { x: 379.67, y: 309 },
  p3: { x: 220.33, y: 309 },
  core: { x: 300, y: 263 },
};

export const UniqueResearchVenn: React.FC<UniqueResearchVennProps> = ({
  scrubOnScroll = false,
  loopDuration = 18,
  scrollEnd = '+=550%',
  className = '',
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const isCompleteRef = useRef<boolean>(false);

  const quickRef = useRef<{
    p1X?: gsap.QuickToFunc;
    p1Y?: gsap.QuickToFunc;
    p1Scale?: gsap.QuickToFunc;
    p2X?: gsap.QuickToFunc;
    p2Y?: gsap.QuickToFunc;
    p2Scale?: gsap.QuickToFunc;
    p3X?: gsap.QuickToFunc;
    p3Y?: gsap.QuickToFunc;
    p3Scale?: gsap.QuickToFunc;
    coreX?: gsap.QuickToFunc;
    coreY?: gsap.QuickToFunc;
    coreScale?: gsap.QuickToFunc;
  }>({});

  const resetInteractions = () => {
    const q = quickRef.current;
    q.p1X?.(0);
    q.p1Y?.(0);
    q.p1Scale?.(1);
    q.p2X?.(0);
    q.p2Y?.(0);
    q.p2Scale?.(1);
    q.p3X?.(0);
    q.p3Y?.(0);
    q.p3Scale?.(1);
    q.coreX?.(0);
    q.coreY?.(0);
    q.coreScale?.(1);

    if (!rootRef.current) return;
    gsap.to(['.p1-interact', '.p2-interact', '.p3-interact'], {
      opacity: 1,
      duration: 0.45,
      ease: 'power2.out',
      overwrite: 'auto',
    });
    gsap.to(['.p1-circle', '.p2-circle', '.p3-circle'], {
      fill: 'rgba(255, 255, 255, 0)',
      duration: 0.45,
      ease: 'power2.out',
      overwrite: 'auto',
    });
    gsap.to('.venn-core-shape', {
      fill: 'rgba(255, 255, 255, 0.22)',
      duration: 0.45,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.set(['.p1-interact', '.p2-interact', '.p3-interact'], {
        transformOrigin: '0px 0px',
      });
      gsap.set('.venn-core-interact', {
        transformOrigin: '300px 263px',
      });

      quickRef.current = {
        p1X: gsap.quickTo('.p1-interact', 'x', { duration: 0.55, ease: 'power3.out' }),
        p1Y: gsap.quickTo('.p1-interact', 'y', { duration: 0.55, ease: 'power3.out' }),
        p1Scale: gsap.quickTo('.p1-interact', 'scale', { duration: 0.55, ease: 'power3.out' }),
        p2X: gsap.quickTo('.p2-interact', 'x', { duration: 0.55, ease: 'power3.out' }),
        p2Y: gsap.quickTo('.p2-interact', 'y', { duration: 0.55, ease: 'power3.out' }),
        p2Scale: gsap.quickTo('.p2-interact', 'scale', { duration: 0.55, ease: 'power3.out' }),
        p3X: gsap.quickTo('.p3-interact', 'x', { duration: 0.55, ease: 'power3.out' }),
        p3Y: gsap.quickTo('.p3-interact', 'y', { duration: 0.55, ease: 'power3.out' }),
        p3Scale: gsap.quickTo('.p3-interact', 'scale', { duration: 0.55, ease: 'power3.out' }),
        coreX: gsap.quickTo('.venn-core-interact', 'x', { duration: 0.5, ease: 'power3.out' }),
        coreY: gsap.quickTo('.venn-core-interact', 'y', { duration: 0.5, ease: 'power3.out' }),
        coreScale: gsap.quickTo('.venn-core-interact', 'scale', { duration: 0.5, ease: 'power3.out' }),
      };

      // Ambient breathing pulse on the completed central intersection
      gsap.to('.venn-core-pulse', {
        opacity: 0.45,
        scale: 1.03,
        transformOrigin: '300px 263px',
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.fromTo(
        '.venn-core-wave',
        { scale: 0.85, opacity: 0.42, transformOrigin: '300px 263px' },
        {
          scale: 1.55,
          opacity: 0,
          duration: 3.2,
          repeat: -1,
          ease: 'power2.out',
        }
      );

      const mm = gsap.matchMedia();

      // Static accessible fallback for reduced-motion preferences
      mm.add('(prefers-reduced-motion: reduce)', () => {
        isCompleteRef.current = true;
        gsap.set('.p1-group', { x: 300, y: 171, scale: 1, opacity: 1 });
        gsap.set('.p2-group', { x: 379.67, y: 309, scale: 1, opacity: 1 });
        gsap.set('.p3-group', { x: 220.33, y: 309, scale: 1, opacity: 1 });

        gsap.set('.p1-label', { x: 0, y: -52, opacity: 1 });
        gsap.set('.p2-label', { x: 46, y: 36, opacity: 1 });
        gsap.set('.p3-label', { x: -46, y: 36, opacity: 1 });

        gsap.set('.venn-core', { opacity: 1, scale: 1 });
        gsap.set('.venn-core-wave', { opacity: 0 });
      });

      // Full motion choreography
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set(['.p1-group', '.p2-group', '.p3-group'], {
          x: 300,
          y: 263,
          scale: 1.18,
          opacity: 0,
        });
        gsap.set(['.p1-label', '.p2-label', '.p3-label'], {
          x: 0,
          y: 8,
          opacity: 0,
        });
        gsap.set('.venn-core', { opacity: 0, scale: 0.88, transformOrigin: '300px 263px' });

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
        // 0.0s – 2.2s | PILLAR 1: MACRO-POLITICAL (Clean Solo Reveal)
        // ============================================================
        tl.to('.p1-group', { opacity: 1, scale: 1.24, duration: 0.65, ease: 'power2.out' }, 0)
          .to('.p1-label', { y: 0, opacity: 1, duration: 0.65, ease: 'power2.out' }, 0.15)
          .to('.p1-group', { opacity: 0, scale: 1.28, duration: 0.55, ease: 'power2.in' }, 1.65)
          .to('.p1-label', { opacity: 0, duration: 0.4 }, 1.65);

        // ============================================================
        // 2.2s – 4.4s | PILLAR 2: QUANTITATIVE (Clean Solo Reveal)
        // ============================================================
        tl.to('.p2-group', { opacity: 1, scale: 1.24, duration: 0.65, ease: 'power2.out' }, 2.2)
          .to('.p2-label', { y: 0, opacity: 1, duration: 0.65, ease: 'power2.out' }, 2.35)
          .to('.p2-group', { opacity: 0, scale: 1.28, duration: 0.55, ease: 'power2.in' }, 3.85)
          .to('.p2-label', { opacity: 0, duration: 0.4 }, 3.85);

        // ============================================================
        // 4.4s – 6.8s | PILLAR 3: FUNDAMENTAL (Clean Solo Reveal)
        // ============================================================
        tl.to('.p3-group', { opacity: 1, scale: 1.24, duration: 0.65, ease: 'power2.out' }, 4.4)
          .to('.p3-label', { y: 0, opacity: 1, duration: 0.65, ease: 'power2.out' }, 4.55)
          .to('.p3-group', { opacity: 0, scale: 1.28, duration: 0.55, ease: 'power2.in' }, 6.2)
          .to('.p3-label', { opacity: 0, duration: 0.4 }, 6.2);

        // ============================================================
        // 6.8s – 9.8s | CONVERGENCE INTO EQUILATERAL VENN DIAGRAM
        // ============================================================
        tl.set(['.p1-group', '.p2-group', '.p3-group'], { x: 300, y: 263, scale: 1.15 }, 6.8)
          .to(
            '.p1-group',
            { x: 300, y: 171, scale: 1, opacity: 1, duration: 2.1, ease: 'power3.inOut' },
            6.9
          )
          .to(
            '.p2-group',
            { x: 379.67, y: 309, scale: 1, opacity: 1, duration: 2.1, ease: 'power3.inOut' },
            6.9
          )
          .to(
            '.p3-group',
            { x: 220.33, y: 309, scale: 1, opacity: 1, duration: 2.1, ease: 'power3.inOut' },
            6.9
          )
          .to('.p1-label', { x: 0, y: -52, opacity: 1, duration: 1.0 }, 8.1)
          .to('.p2-label', { x: 46, y: 36, opacity: 1, duration: 1.0 }, 8.1)
          .to('.p3-label', { x: -46, y: 36, opacity: 1, duration: 1.0 }, 8.1)
          .to('.venn-core', { opacity: 1, scale: 1, duration: 1.1, ease: 'power2.out' }, 8.6);

        // ============================================================
        // 15.8s – 18.0s | SEAMLESS RESET (Auto-Loop Mode Only)
        // ============================================================
        if (!scrubOnScroll) {
          tl.to('.venn-core', { opacity: 0, scale: 0.88, duration: 0.65 }, 15.8)
            .to(['.p1-label', '.p2-label', '.p3-label'], { opacity: 0, duration: 0.5 }, 16.0)
            .to(
              ['.p1-group', '.p2-group', '.p3-group'],
              {
                x: 300,
                y: 263,
                scale: 0.78,
                opacity: 0,
                duration: 1.65,
                ease: 'power3.in',
              },
              16.35
            );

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
    const my = ((e.clientY - rect.top) / rect.height) * 500;

    const getProximity = (cx: number, cy: number, radius = 230, maxPull = 14) => {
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

    const p1 = getProximity(CENTERS.p1.x, CENTERS.p1.y);
    const p2 = getProximity(CENTERS.p2.x, CENTERS.p2.y);
    const p3 = getProximity(CENTERS.p3.x, CENTERS.p3.y);
    const core = getProximity(CENTERS.core.x, CENTERS.core.y, 140, 8);

    const q = quickRef.current;
    const inCore = core.dist < 68;

    if (inCore) {
      q.p1X?.(0);
      q.p1Y?.(7);
      q.p1Scale?.(1.02);

      q.p2X?.(-6);
      q.p2Y?.(-3.5);
      q.p2Scale?.(1.02);

      q.p3X?.(6);
      q.p3Y?.(-3.5);
      q.p3Scale?.(1.02);

      q.coreX?.(core.tx * 0.5);
      q.coreY?.(core.ty * 0.5);
      q.coreScale?.(1.07);

      gsap.to(['.p1-interact', '.p2-interact', '.p3-interact'], {
        opacity: 1,
        duration: 0.35,
        overwrite: 'auto',
      });
      gsap.to(['.p1-circle', '.p2-circle', '.p3-circle'], {
        fill: 'rgba(255, 255, 255, 0.04)',
        duration: 0.35,
        overwrite: 'auto',
      });
      gsap.to('.venn-core-shape', {
        fill: 'rgba(255, 255, 255, 0.38)',
        duration: 0.35,
        overwrite: 'auto',
      });
      return;
    }

    q.p1X?.(p1.tx);
    q.p1Y?.(p1.ty);
    q.p1Scale?.(1 + 0.045 * p1.ease);

    q.p2X?.(p2.tx);
    q.p2Y?.(p2.ty);
    q.p2Scale?.(1 + 0.045 * p2.ease);

    q.p3X?.(p3.tx);
    q.p3Y?.(p3.ty);
    q.p3Scale?.(1 + 0.045 * p3.ease);

    q.coreX?.(core.tx);
    q.coreY?.(core.ty);
    q.coreScale?.(1 + 0.04 * core.ease);

    const overP1 = p1.dist < 148;
    const overP2 = p2.dist < 148;
    const overP3 = p3.dist < 148;
    const anyOver = overP1 || overP2 || overP3;

    gsap.to('.p1-interact', {
      opacity: !anyOver || overP1 ? 1 : 0.68,
      duration: 0.35,
      overwrite: 'auto',
    });
    gsap.to('.p2-interact', {
      opacity: !anyOver || overP2 ? 1 : 0.68,
      duration: 0.35,
      overwrite: 'auto',
    });
    gsap.to('.p3-interact', {
      opacity: !anyOver || overP3 ? 1 : 0.68,
      duration: 0.35,
      overwrite: 'auto',
    });

    gsap.to('.p1-circle', {
      fill: overP1 ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0)',
      duration: 0.35,
      overwrite: 'auto',
    });
    gsap.to('.p2-circle', {
      fill: overP2 ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0)',
      duration: 0.35,
      overwrite: 'auto',
    });
    gsap.to('.p3-circle', {
      fill: overP3 ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255, 255, 255, 0)',
      duration: 0.35,
      overwrite: 'auto',
    });
    gsap.to('.venn-core-shape', {
      fill: 'rgba(255, 255, 255, 0.22)',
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
        Unique Research Approach
      </h2>

      <svg
        ref={svgRef}
        viewBox="0 0 600 500"
        onMouseMove={handleMouseMove}
        onMouseLeave={resetInteractions}
        className="block w-full max-w-[620px] h-auto bg-transparent cursor-default"
        role="img"
        aria-label="Unique Research Approach Venn diagram combining Macro-Political, Fundamental, and Quantitative research"
      >
        {/* PILLAR 1: MACRO-POLITICAL (Top Lobe) */}
        <g className="p1-group">
          <g className="p1-interact">
            <circle
              className="p1-circle"
              cx="0"
              cy="0"
              r="148"
              fill="rgba(255, 255, 255, 0)"
              stroke="#FFFFFF"
              strokeWidth="5"
            />
            <text
              className="p1-label"
              x="0"
              y="0"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#FFFFFF"
              fontSize="12.5"
              fontWeight="500"
              letterSpacing="0.06em"
              fontFamily="Inter, system-ui, -apple-system, sans-serif"
            >
              MACRO-POLITICAL
            </text>
          </g>
        </g>

        {/* PILLAR 3: FUNDAMENTAL (Bottom-Left Lobe) */}
        <g className="p3-group">
          <g className="p3-interact">
            <circle
              className="p3-circle"
              cx="0"
              cy="0"
              r="148"
              fill="rgba(255, 255, 255, 0)"
              stroke="#FFFFFF"
              strokeWidth="5"
            />
            <text
              className="p3-label"
              x="0"
              y="0"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#FFFFFF"
              fontSize="12.5"
              fontWeight="500"
              letterSpacing="0.06em"
              fontFamily="Inter, system-ui, -apple-system, sans-serif"
            >
              FUNDAMENTAL
            </text>
          </g>
        </g>

        {/* PILLAR 2: QUANTITATIVE (Bottom-Right Lobe) */}
        <g className="p2-group">
          <g className="p2-interact">
            <circle
              className="p2-circle"
              cx="0"
              cy="0"
              r="148"
              fill="rgba(255, 255, 255, 0)"
              stroke="#FFFFFF"
              strokeWidth="5"
            />
            <text
              className="p2-label"
              x="0"
              y="0"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#FFFFFF"
              fontSize="12.5"
              fontWeight="500"
              letterSpacing="0.06em"
              fontFamily="Inter, system-ui, -apple-system, sans-serif"
            >
              QUANTITATIVE
            </text>
          </g>
        </g>

        {/* REULEAUX CENTRAL INTERSECTION (White-shaded + ambient pulse) */}
        <g className="venn-core">
          <g className="venn-core-interact">
            <path
              className="venn-core-wave"
              d="M 300 184.28 A 148 148 0 0 1 368.18 302.36 A 148 148 0 0 1 231.82 302.36 A 148 148 0 0 1 300 184.28 Z"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="1.5"
            />
            <path
              className="venn-core-shape"
              d="M 300 184.28 A 148 148 0 0 1 368.18 302.36 A 148 148 0 0 1 231.82 302.36 A 148 148 0 0 1 300 184.28 Z"
              fill="rgba(255, 255, 255, 0.22)"
            />
            <path
              className="venn-core-pulse"
              d="M 300 184.28 A 148 148 0 0 1 368.18 302.36 A 148 148 0 0 1 231.82 302.36 A 148 148 0 0 1 300 184.28 Z"
              fill="rgba(255, 255, 255, 0.24)"
              opacity="0.1"
            />
          </g>
        </g>
      </svg>
    </div>
  );
};

export default UniqueResearchVenn;