import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "S. Mohamed Harish — Portfolio Intro" },
      { name: "description", content: "A cinematic name reveal for S. Mohamed Harish's portfolio." },
      { property: "og:title", content: "S. Mohamed Harish — Portfolio Intro" },
      { property: "og:description", content: "A cinematic name reveal for S. Mohamed Harish's portfolio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Anton&family=Playfair+Display:wght@700;900&display=swap",
      },
    ],
  }),
  component: Index,
});

const DESKTOP_LINES = ["S. MOHAMED HARISH"];
const MOBILE_LINES = ["S. MOHAMED", "HARISH"];
const FONT_SIZE = 160;
const SKEW_DEGREES = -10;

type TextBounds = {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  centerY: number;
};

function Index() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const q = gsap.utils.selector(el);
    const strokes = q<SVGTextElement>(".stroke-text .nm");
    strokes.forEach((t) => {
      const len = 3000;
      t.style.strokeDasharray = `${len}`;
      t.style.strokeDashoffset = `${len}`;
    });
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });
      tl.fromTo(".mono", { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 1, ease: "power3.out" })
        .fromTo(".bar", { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: "power2.inOut" }, 0.9)
        .fromTo(".mono", { backgroundPosition: "150% 0%, 0% 0%" }, { backgroundPosition: "-50% 0%, 0% 0%", duration: 1.4, ease: "power2.inOut" }, 1.0)
        .to(".bar-wrap", { opacity: 0, duration: 0.3 }, 2.6)
        .set(".mono", { filter: "none" }, 2.8)
        .to(".mono", { scale: 14, duration: 1.5, ease: "power3.inOut" }, 2.8)
        .to(".mono", { opacity: 0, duration: 0.6, ease: "power2.in" }, 3.6)
        .to(".loader", { opacity: 0, duration: 0.5 }, 3.8)
        .set(".loader", { display: "none" })
        .set(".reveal", { opacity: 1 }, 4.1)
        .set(".wipe, .sweep", { xPercent: 0 }, 4.1)
        .to(".stroke-text .nm", { strokeDashoffset: 0, duration: 8, ease: "power1.inOut" }, 4.2)
        .to(".wipe", { xPercent: 100, duration: 3, ease: "power1.inOut" }, 13.2)
        .to(".stroke-text", { opacity: 0, duration: 1.5, ease: "power1.out" }, 13.2)
        .fromTo(".sweep", { xPercent: 0 }, { xPercent: 100, duration: 2, ease: "power2.inOut" }, 16.2);
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="intro-root">
      <style>{css}</style>

      <section className="reveal" aria-label="S. Mohamed Harish">
        <NameSvg id="d" lines={DESKTOP_LINES} />
        <NameSvg id="m" lines={MOBILE_LINES} />
      </section>

      <section className="loader" aria-label="Loading">
        <div className="mono-wrap">
          <div className="mono">
            MH
          </div>
          <div className="bar-wrap"><div className="bar" /></div>
        </div>
      </section>
    </div>
  );
}

function NameSvg({ id, lines }: { id: string; lines: string[] }) {
  const W = 1100;
  const lh = 170;
  const H = lines.length * lh + 40;
  const textRefs = useRef<Array<SVGTextElement | null>>([]);
  const [bounds, setBounds] = useState<TextBounds>({
    minX: 30,
    maxX: W - 30,
    minY: 20,
    maxY: H - 20,
    centerY: H / 2,
  });

  useEffect(() => {
    let cancelled = false;

    const measure = () => {
      if (cancelled) return;
      const boxes = textRefs.current.flatMap((node) => {
        if (!node) return [];
        const box = node.getBBox();
        return box.width > 0 && box.height > 0 ? [box] : [];
      });
      if (boxes.length !== lines.length) return;

      const minX = Math.min(...boxes.map((box) => box.x));
      const maxX = Math.max(...boxes.map((box) => box.x + box.width));
      const minY = Math.min(...boxes.map((box) => box.y));
      const maxY = Math.max(...boxes.map((box) => box.y + box.height));
      const centerY = (minY + maxY) / 2;
      const skew = Math.tan((SKEW_DEGREES * Math.PI) / 180);
      const corners = boxes.flatMap((box) => [
        { x: box.x, y: box.y },
        { x: box.x + box.width, y: box.y },
        { x: box.x, y: box.y + box.height },
        { x: box.x + box.width, y: box.y + box.height },
      ]);
      const skewedX = corners.map((point) => point.x + skew * (point.y - centerY));
      const next = {
        minX: Math.min(...skewedX),
        maxX: Math.max(...skewedX),
        minY,
        maxY,
        centerY,
      };

      setBounds((current) =>
        Object.keys(next).every((key) => Math.abs(current[key as keyof TextBounds] - next[key as keyof TextBounds]) < 0.1)
          ? current
          : next,
      );
    };

    const frame = requestAnimationFrame(measure);
    document.fonts.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", measure);
    };
  }, [lines]);

  const texts = lines.map((line, index) => (
    <text
      key={line}
      ref={(node) => {
        textRefs.current[index] = node;
      }}
      x={W / 2}
      y={20 + lh * (index + 1) - 25}
      textAnchor="middle"
      className="nm"
    >
      {line}
    </text>
  ));
  const clipTexts = lines.map((line, index) => (
    <text key={line} x={W / 2} y={20 + lh * (index + 1) - 25} textAnchor="middle" className="nm">
      {line}
    </text>
  ));

  const marginX = FONT_SIZE * 0.2;
  const marginY = FONT_SIZE * 0.2;
  const viewX = bounds.minX - marginX;
  const viewY = bounds.minY - marginY;
  const viewWidth = bounds.maxX - bounds.minX + marginX * 2;
  const viewHeight = bounds.maxY - bounds.minY + marginY * 2;
  const contentWidth = bounds.maxX - bounds.minX;
  const wipeWidth = contentWidth * 1.5 + marginX * 2;
  const wipeX = bounds.minX - marginX - wipeWidth;
  const sweepWidth = contentWidth * 2 + marginX * 4;
  const sweepX = bounds.minX - marginX - sweepWidth;
  const skew = `translate(0 ${bounds.centerY}) skewX(${SKEW_DEGREES}) translate(0 ${-bounds.centerY})`;

  return (
    <svg
      viewBox={`${viewX} ${viewY} ${viewWidth} ${viewHeight}`}
      className={`reveal-svg svg-${id}`}
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label={lines.join(" ")}
    >
      <defs>
        <clipPath id={`clip-${id}`}>{clipTexts}</clipPath>
        <filter id={`stone-${id}`} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.02" numOctaves="4" seed="3" result="mott" />
          <feColorMatrix in="mott" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.4 0 0 0 -0.35" result="mA" />
          <feFlood floodColor="#d9d9d9" result="light" />
          <feFlood floodColor="#4a4a4a" result="dark" />
          <feComposite in="dark" in2="mA" operator="in" result="darkM" />
          <feMerge result="base"><feMergeNode in="light" /><feMergeNode in="darkM" /></feMerge>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="grain" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.2 1.25" result="grainA" />
          <feComposite in="dark" in2="grainA" operator="in" result="speck" />
          <feTurbulence type="turbulence" baseFrequency="0.035 0.06" numOctaves="2" seed="11" result="crk" />
          <feComponentTransfer in="crk" result="crkA">
            <feFuncA type="discrete" tableValues="1 0 0 0 0 0 0 0 0 0 0 0" />
          </feComponentTransfer>
          <feFlood floodColor="#1a1a1a" result="black" />
          <feComposite in="black" in2="crkA" operator="in" result="cracks" />
          <feMerge><feMergeNode in="base" /><feMergeNode in="speck" /><feMergeNode in="cracks" /></feMerge>
        </filter>
        <linearGradient id={`wg-${id}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.76" stopColor="#fff" />
          <stop offset="0.9" stopColor="#777" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask id={`mask-${id}`} maskUnits="userSpaceOnUse" x={viewX} y={viewY} width={viewWidth} height={viewHeight}>
          <rect x={viewX} y={viewY} width={viewWidth} height={viewHeight} fill="#000" />
          <rect className="wipe" x={wipeX} y={viewY} width={wipeWidth} height={viewHeight} fill={`url(#wg-${id})`} />
        </mask>
        <linearGradient id={`sg-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.485" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.5" />
          <stop offset="0.515" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g transform={skew}>
        <g clipPath={`url(#clip-${id})`} mask={`url(#mask-${id})`}>
          <rect x={viewX} y={viewY} width={viewWidth} height={viewHeight} filter={`url(#stone-${id})`} />
          <rect className="sweep" x={sweepX} y={viewY} width={sweepWidth} height={viewHeight} fill={`url(#sg-${id})`} />
        </g>
        <g className="stroke-text">{texts}</g>
      </g>
    </svg>
  );
}

const css = `
html,body{margin:0;background:#050507;overflow:hidden}
.intro-root{position:fixed;inset:0;background:#050507;overflow:hidden;font-family:'Playfair Display',Georgia,serif}
.loader,.reveal{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;
  background:radial-gradient(circle at center, rgba(120,120,140,.12) 0%, rgba(5,5,7,0) 55%), #050507}
.reveal{opacity:0;overflow:visible;background:#000}
.mono-wrap{display:flex;flex-direction:column;align-items:center;gap:2rem}
.mono{position:relative;overflow:hidden;font-weight:900;font-size:clamp(5rem,22vw,14rem);line-height:1;letter-spacing:-.02em;
  background:linear-gradient(100deg,transparent 40%,rgba(255,255,255,.9) 50%,transparent 60%) 150% 0%/250% 100% no-repeat,linear-gradient(180deg,#ffffff 0%,#c9ccd3 35%,#7d818a 55%,#e8eaee 75%,#9a9ea7 100%);
  -webkit-background-clip:text;background-clip:text;color:transparent;
  filter:drop-shadow(0 0 24px rgba(210,215,225,.28));will-change:transform;padding:0 .05em}
.shine{position:absolute;inset:0;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.55),transparent);mix-blend-mode:overlay}
.bar-wrap{width:min(220px,50vw);height:1px;background:rgba(255,255,255,.08)}
.bar{height:100%;background:linear-gradient(90deg,transparent,#d8dbe0,transparent);transform-origin:left;transform:scaleX(0)}
.reveal-svg{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:block;width:85vw;height:auto;max-height:90vh;overflow:visible}
.svg-m{visibility:hidden}
@media (max-width:640px){.svg-d{visibility:hidden}.svg-m{visibility:visible;width:92vw}}
.nm{font-family:'Anton',Impact,sans-serif;font-size:${FONT_SIZE}px;text-transform:uppercase;white-space:nowrap}
.stroke-text .nm{fill:none;stroke:#ff2d3d;stroke-width:2;stroke-dasharray:3000;stroke-dashoffset:3000}
`;
