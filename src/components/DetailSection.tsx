import { useCallback, useEffect, useRef } from 'react';

/*
  DetailSection
  --------------------------------------------------------------
  A scroll-driven "viewfinder" section: it sits at a fixed,
  modest height (like any other section on the page — no
  scroll-jacking, no pinning), and as it crosses the viewport
  while you scroll, a small rounded frame around one detail of
  an image expands to fill the section, literalizing
  "the details do the talking."

  HOW IT'S TRIGGERED
  Progress goes from 0 -> 1 as the section's top travels from
  the bottom of the viewport up to `revealDistance * 100vh`
  above that. So the reveal starts the moment the section
  enters view (not when it reaches the top of the page), and
  finishes well before you've scrolled a full screen — tune
  `revealDistance` to taste (smaller = finishes sooner).

  HOW TO USE
  1. Drop this file into your project (e.g. src/components/DetailSection.tsx).
  2. Replace IMAGE_SRC below with your own photo.
  3. Render it as a normal section between other sections:
       <DetailSection />
  4. Fonts: loads Fraunces + JetBrains Mono via a <style> tag.
     Delete the @import line if your project manages fonts itself.
  5. Colors: reads your --pink / --ink / --border custom properties
     directly from :root.
*/

const IMAGE_SRC = 'https://picsum.photos/seed/detailwork/1600/2000'; // placeholder — swap for your own work
const TITLE_TEXT = '';
const CAPTION_EYEBROW = '';
const CAPTION_NAME = '';

const clamp = (v: number, a: number, b: number): number => (v < a ? a : v > b ? b : v);

const smoothstep = (edge0: number, edge1: number, x: number): number => {
  const t = clamp((x - edge0) / (edge1 - edge0 || 1e-6), 0, 1);
  return t * t * (3 - 2 * t);
};

export interface DetailSectionProps {
  src?: string;
  title?: string;
  eyebrow?: string;
  name?: string;
  scrollHint?: string;
  /** CSS height of the section, e.g. '70vh', '600px'. Keep this modest — it's a filler, not a hero. */
  sectionHeight?: string;
  startWidth?: number;
  startHeight?: number;
  startRadius?: number;
  endRadius?: number;
  mediaZoom?: number;
  /** Fraction of viewport height the section needs to scroll through before it's fully revealed. Lower = shorter, snappier scroll. */
  revealDistance?: number;
  smoothing?: number;
  overlayScrim?: number;
}

const DetailSection = ({
  src = IMAGE_SRC,
  title = TITLE_TEXT,
  eyebrow = CAPTION_EYEBROW,
  name = CAPTION_NAME,
  scrollHint = 'Scroll',
  sectionHeight = '20vh',
  startWidth = 40,
  startHeight = 52,
  startRadius = 18,
  endRadius = 0,
  mediaZoom = 1.3,
  revealDistance = 0.65,
  smoothing = 0.1,
  overlayScrim = 0.5,
}: DetailSectionProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLImageElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const bracketsRef = useRef<HTMLDivElement>(null);

  type Config = {
    startWidth: number;
    startHeight: number;
    startRadius: number;
    endRadius: number;
    mediaZoom: number;
    revealDistance: number;
    smoothing: number;
    overlayScrim: number;
  };

  const propsRef = useRef<Config>({
    startWidth,
    startHeight,
    startRadius,
    endRadius,
    mediaZoom,
    revealDistance,
    smoothing,
    overlayScrim,
  });
  propsRef.current = {
    startWidth,
    startHeight,
    startRadius,
    endRadius,
    mediaZoom,
    revealDistance,
    smoothing,
    overlayScrim,
  };

  const applyProgress = useCallback((p: number) => {
    const frame = frameRef.current;
    const media = mediaRef.current;
    if (!frame || !media) return;
    const c = propsRef.current;

    const e = smoothstep(0, 1, p);

    const w = c.startWidth + (100 - c.startWidth) * e;
    const h = c.startHeight + (100 - c.startHeight) * e;
    const ix = Math.max(0, (100 - w) / 2);
    const iy = Math.max(0, (100 - h) / 2);
    const r = c.startRadius + (c.endRadius - c.startRadius) * e;
    frame.style.clipPath = `inset(${iy}% ${ix}% ${iy}% ${ix}% round ${r}px)`;

    media.style.transform = `scale(${c.mediaZoom + (1 - c.mediaZoom) * e})`;

    if (scrimRef.current) scrimRef.current.style.opacity = `${c.overlayScrim * e}`;

    if (bracketsRef.current) {
      const fade = 1 - smoothstep(0, 0.3, p);
      bracketsRef.current.style.opacity = `${fade}`;
    }

    if (titleRef.current) {
      const out = smoothstep(0.45, 0.9, p);
      titleRef.current.style.opacity = `${1 - out}`;
      titleRef.current.style.transform = `translate3d(0, ${-24 * out}px, 0) scale(${1 + 0.04 * out})`;
    }

    if (hintRef.current) {
      const gone = smoothstep(0, 0.15, p);
      hintRef.current.style.opacity = `${1 - gone}`;
      hintRef.current.style.transform = `translate3d(0, ${8 * gone}px, 0)`;
    }

    if (captionRef.current) {
      const inn = smoothstep(0.7, 1, p);
      captionRef.current.style.opacity = `${inn}`;
      captionRef.current.style.transform = `translate3d(0, ${16 * (1 - inn)}px, 0)`;
    }
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let raf = 0;
    let current = 0;
    let target = 0;
    let running = false;

    const readProgress = (): number => {
      const c = propsRef.current;
      const viewportH = window.innerHeight;
      const rectTop = root.getBoundingClientRect().top;
      const span = Math.max(1, viewportH * c.revealDistance);
      const traveled = viewportH - rectTop;
      return clamp(traveled / span, 0, 1);
    };

    const tick = () => {
      const c = propsRef.current;
      const k = c.smoothing <= 0 ? 1 : 1 - Math.exp(-1 / (60 * c.smoothing));
      current += (target - current) * k;
      if (Math.abs(target - current) < 0.0004) {
        current = target;
        running = false;
      }
      applyProgress(current);
      raf = running ? requestAnimationFrame(tick) : 0;
    };

    const kick = () => {
      if (running) return;
      running = true;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      target = readProgress();
      if (propsRef.current.smoothing <= 0 || reduceMotion) {
        current = target;
        applyProgress(current);
        return;
      }
      kick();
    };

    const onResize = () => {
      const w = root.clientWidth || window.innerHeight;
      root.style.setProperty('--ds-title-size', `${clamp(w * 0.06, 20, 60)}px`);
      target = readProgress();
      current = target;
      applyProgress(current);
    };

    onResize();

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    const ro = new ResizeObserver(onResize);
    ro.observe(root);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      ro.disconnect();
    };
  }, [applyProgress]);

  return (
    <div ref={rootRef} className="detail-section" style={{ height: sectionHeight }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,300;0,500;1,500&family=JetBrains+Mono:wght@400;500&display=swap');

        .detail-section {
          --font-display: 'Fraunces', ui-serif, Georgia, serif;
          --font-mono: 'JetBrains Mono', ui-monospace, Menlo, monospace;
          --ds-title-size: 3.5rem;
          position: relative;
          width: 100%;
          overflow: hidden;
          background: var(--bg-paper);
        }

        .detail-section__frame {
          position: absolute;
          inset: 0;
          clip-path: inset(24% 30% 24% 30% round 18px);
          will-change: clip-path;
          box-shadow: 0 1px 0 var(--border);
        }

        .detail-section__media {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          will-change: transform;
          transform-origin: center;
          user-select: none;
          -webkit-user-drag: none;
          filter: saturate(1.05) contrast(1.03);
        }

        .detail-section__scrim {
          position: absolute;
          inset: 0;
          pointer-events: none;
          background: linear-gradient(to top, rgba(43, 38, 32, 0.78), rgba(43, 38, 32, 0.04) 45%, rgba(168, 71, 122, 0.28));
          opacity: 0;
        }

        .detail-section__brackets {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 2;
        }
        .detail-section__brackets span {
          position: absolute;
          width: 22px;
          height: 22px;
          border: 1.5px solid var(--pink-strong);
        }
        .detail-section__brackets span:nth-child(1) { top: calc(24% - 10px); left: calc(30% - 10px); border-right: none; border-bottom: none; }
        .detail-section__brackets span:nth-child(2) { top: calc(24% - 10px); right: calc(30% - 10px); border-left: none; border-bottom: none; }
        .detail-section__brackets span:nth-child(3) { bottom: calc(24% - 10px); left: calc(30% - 10px); border-right: none; border-top: none; }
        .detail-section__brackets span:nth-child(4) { bottom: calc(24% - 10px); right: calc(30% - 10px); border-left: none; border-top: none; }

        .detail-section__title {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0;
          padding: 0 9%;
          text-align: center;
          font-family: var(--font-display);
          font-style: italic;
          font-weight: 500;
          font-size: var(--ds-title-size);
          letter-spacing: -0.01em;
          line-height: 1.08;
          color: var(--bg-card);
          text-shadow: 0 2px 28px rgba(43, 38, 32, 0.55);
          pointer-events: none;
          will-change: opacity, transform;
        }

        .detail-section__hint {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 1.25rem;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--ink-soft);
          pointer-events: none;
          will-change: opacity, transform;
        }
        .detail-section__hint::after {
          content: '';
          width: 1px;
          height: 14px;
          background: currentColor;
          opacity: 0.6;
          animation: ds-hint-move 1.6s ease-in-out infinite;
        }
        @keyframes ds-hint-move {
          0%, 100% { transform: translateY(0); opacity: 0.15; }
          50% { transform: translateY(6px); opacity: 0.6; }
        }

        .detail-section__caption {
          position: absolute;
          left: 6%;
          right: 6%;
          bottom: 5%;
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 1rem;
          opacity: 0;
          will-change: opacity, transform;
        }
        .detail-section__eyebrow {
          font-family: var(--font-mono);
          font-size: 0.6875rem;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          color: var(--pink-soft);
        }
        .detail-section__name {
          font-family: var(--font-display);
          font-size: 1rem;
          color: var(--bg-card);
        }

        @media (prefers-reduced-motion: reduce) {
          .detail-section__hint::after { animation: none; }
        }
      `}</style>

      <div ref={frameRef} className="detail-section__frame">
        <img ref={mediaRef} className="detail-section__media" src={src} alt="" draggable={false} />
        <div ref={scrimRef} className="detail-section__scrim" />
        <div ref={captionRef} className="detail-section__caption">
          <span className="detail-section__eyebrow">{eyebrow}</span>
          <span className="detail-section__name">{name}</span>
        </div>
      </div>

      <div ref={bracketsRef} className="detail-section__brackets">
        <span />
        <span />
        <span />
        <span />
      </div>

      <h2 ref={titleRef} className="detail-section__title">
        {title}
      </h2>

      <div ref={hintRef} className="detail-section__hint">
        {scrollHint}
      </div>
    </div>
  );
};

export default DetailSection;
