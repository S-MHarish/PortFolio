import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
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
        href: "https://fonts.googleapis.com/css2?family=Anton&family=Bebas+Neue&family=Playfair+Display:wght@700;900&display=swap",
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

type SectionId = "home" | "about" | "projects" | "skills" | "contact";

const NAV_ITEMS: { id: SectionId; label: string; icon: SectionId }[] = [
  { id: "home", label: "Home", icon: "home" },
  { id: "about", label: "About", icon: "about" },
  { id: "projects", label: "Projects", icon: "projects" },
  { id: "skills", label: "Skills", icon: "skills" },
  { id: "contact", label: "Contact", icon: "contact" },
];

const ABOUT_PARAGRAPHS = [
  "I'm S. Mohamed Harish, an aspiring developer with a keen interest in design, technology and creative problem-solving.",
  "I enjoy crafting intuitive digital experiences, exploring modern web design and bringing ideas to life through code.",
  "With a growing foundation in Java and programming, I'm driven to understand not just how things look, but how they work.",
  "I believe in continuous learning, thoughtful creation and building things that make an impression.",
];
const ABOUT_TAGLINE = "TURNING CREATIVE VISION INTO MEANINGFUL EXPERIENCES";

function Index() {
  const root = useRef<HTMLDivElement>(null);
  const reveal = useRef<HTMLElement>(null);
  const sectionView = useRef<HTMLDivElement>(null);
  const menuTrack = useRef<HTMLDivElement>(null);
  const menuUnderline = useRef<HTMLSpanElement>(null);
  const transitionLocked = useRef(false);
  const firstView = useRef(true);
  const tabOpening = useRef(false);
  const [introComplete, setIntroComplete] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [displaySection, setDisplaySection] = useState<SectionId>("home");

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
    const readyTimer = window.setTimeout(() => setIntroComplete(true), 18600);
    return () => {
      window.clearTimeout(readyTimer);
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    if (!introComplete) return;
    const moveUnderline = () => {
      const activeButton = menuTrack.current?.querySelector<HTMLButtonElement>(
        `[data-section="${activeSection}"]`,
      );
      if (!activeButton || !menuUnderline.current) return;
      gsap.to(menuUnderline.current, {
        x: activeButton.offsetLeft,
        width: activeButton.offsetWidth,
        duration: 0.45,
        ease: "power3.out",
      });
    };
    moveUnderline();
    window.addEventListener("resize", moveUnderline);
    return () => window.removeEventListener("resize", moveUnderline);
  }, [activeSection, introComplete]);

  useEffect(() => {
    const view = sectionView.current;
    if (!view) return;
    if (firstView.current) {
      firstView.current = false;
      return;
    }
    if (tabOpening.current) {
      tabOpening.current = false;
      return;
    }
    gsap.fromTo(
      view,
      { rotationY: -90, opacity: 0 },
      {
        rotationY: 0,
        opacity: 1,
        duration: 0.5,
        ease: "power3.inOut",
        onComplete: () => {
          transitionLocked.current = false;
        },
      },
    );
    return () => {
      if (!tabOpening.current) gsap.killTweensOf(view);
    };
  }, [displaySection]);

  const selectSection = useCallback((section: SectionId) => {
    if (section === activeSection || transitionLocked.current) return;
    transitionLocked.current = true;
    setActiveSection(section);
    const currentView = sectionView.current;
    if (!currentView) {
      setDisplaySection(section);
      transitionLocked.current = false;
      return;
    }
    if (section === "about" && tabOpening.current) {
      setDisplaySection(section);
      gsap
        .timeline({
          onComplete: () => {
            transitionLocked.current = false;
          },
        })
        .to(reveal.current, { yPercent: -100, duration: 1.2, ease: "power3.inOut" }, 0)
        .fromTo(
          currentView,
          { yPercent: 100 },
          { yPercent: 0, duration: 1.2, ease: "power3.inOut" },
          0,
        );
      return;
    }
    gsap.to(currentView, {
      rotationY: 90,
      opacity: 0,
      duration: 0.5,
      ease: "power3.inOut",
      onComplete: () => {
        if (section === "home" && reveal.current) gsap.set(reveal.current, { yPercent: 0 });
        setDisplaySection(section);
      },
    });
  }, [activeSection]);

  const scrollToAbout = useCallback(() => {
    if (!introComplete || activeSection !== "home" || transitionLocked.current) return;
    tabOpening.current = true;
    selectSection("about");
  }, [activeSection, introComplete, selectSection]);

  useEffect(() => {
    if (!introComplete) return;
    let touchStartY = 0;
    const onWheel = (event: WheelEvent) => {
      if (event.deltaY <= 0) return;
      if (event.target instanceof Element && event.target.closest(".floating-menu")) return;
      if (activeSection === "home") event.preventDefault();
      scrollToAbout();
    };
    const onTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0]?.clientY ?? 0;
    };
    const onTouchEnd = (event: TouchEvent) => {
      if (event.target instanceof Element && event.target.closest(".floating-menu")) return;
      const touchEndY = event.changedTouches[0]?.clientY ?? touchStartY;
      if (touchStartY - touchEndY > 48) scrollToAbout();
    };
    const onTouchMove = (event: TouchEvent) => {
      if (activeSection !== "home") return;
      if (event.target instanceof Element && event.target.closest(".floating-menu")) return;
      const currentY = event.touches[0]?.clientY ?? touchStartY;
      if (touchStartY - currentY > 8) event.preventDefault();
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [introComplete, activeSection, scrollToAbout]);

  return (
    <div ref={root} className="intro-root">
      <style>{css}</style>

      <section className="reveal" ref={reveal} aria-label="S. Mohamed Harish">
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

      <div className="app-shell">
        <header className={`app-header${introComplete ? " menu-ready" : ""}`}>
          <nav className="floating-menu" aria-label="Main navigation" aria-hidden={!introComplete}>
            <div className="menu-items" ref={menuTrack}>
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`menu-item${activeSection === item.id ? " is-active" : ""}`}
                  data-section={item.id}
                  aria-label={item.label}
                  aria-current={activeSection === item.id ? "page" : undefined}
                  onClick={() => selectSection(item.id)}
                  onPointerMove={(event) => tiltMenuIcon(event)}
                  onPointerLeave={(event) => resetMenuIcon(event)}
                >
                  <span className="menu-label" aria-hidden="true">{item.label}</span>
                  <span className="menu-icon"><NavIcon name={item.icon} /></span>
                </button>
              ))}
              <span className="menu-underline" ref={menuUnderline} aria-hidden="true" />
            </div>
          </nav>
        </header>

        <main className="portfolio-stage" aria-live="polite">
          <div
            ref={sectionView}
            className={`portfolio-view view-${displaySection}`}
            style={{ transformOrigin: "50% 50%" }}
          >
            {displaySection === "about" ? (
              <AboutView />
            ) : displaySection === "home" ? (
              <div className="home-view" aria-hidden="true" />
            ) : (
              <section className="coming-soon-card" aria-label={`${NAV_ITEMS.find((item) => item.id === displaySection)?.label} section`}>
                <p>Coming soon</p>
              </section>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

function tiltMenuIcon(event: PointerEvent<HTMLButtonElement>) {
  const bounds = event.currentTarget.getBoundingClientRect();
  const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 12;
  const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * -12;
  event.currentTarget.style.setProperty("--tilt-x", `${x}deg`);
  event.currentTarget.style.setProperty("--tilt-y", `${y}deg`);
}

function resetMenuIcon(event: PointerEvent<HTMLButtonElement>) {
  event.currentTarget.style.removeProperty("--tilt-x");
  event.currentTarget.style.removeProperty("--tilt-y");
}

function NavIcon({ name }: { name: SectionId }) {
  const shared = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };
  switch (name) {
    case "home":
      return <svg {...shared}><path d="m3.5 10 8.5-7 8.5 7" /><path d="M5.5 9v11h13V9M9.5 20v-6h5v6" /></svg>;
    case "about":
      return <svg {...shared}><circle cx="12" cy="8" r="3.3" /><path d="M5 20c.7-3.4 3.1-5.2 7-5.2s6.3 1.8 7 5.2" /></svg>;
    case "projects":
      return <svg {...shared}><path d="M3.5 7.5h7l2 2h8v9.8H3.5z" /><path d="M3.5 7.5V5.8h6l2 1.7" /></svg>;
    case "skills":
      return <svg {...shared}><path d="m8.5 7-5 5 5 5M15.5 7l5 5-5 5M13.5 4l-3 16" /></svg>;
    case "contact":
      return <svg {...shared}><rect x="3.5" y="5.5" width="17" height="13" rx="1.8" /><path d="m4.5 7 7.5 6 7.5-6" /></svg>;
  }
}

function AboutView() {
  const about = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = about.current;
    if (!element) return;
    let cleanupScratch = () => {};
    const context = gsap.context(() => {
      const photo = element.querySelector<HTMLElement>(".about-photo-card");
      const floatCard = element.querySelector<HTMLElement>(".scratch-card-float");
      const cardFrame = element.querySelector<HTMLElement>(".scratch-card-frame");
      const ring = element.querySelector<HTMLElement>(".scratch-ring");
      const scratchCanvas = element.querySelector<HTMLCanvasElement>(".scratch-canvas");
      const scratchFront = element.querySelector<HTMLElement>(".scratch-front");
      const headingCharacters = gsap.utils.toArray<HTMLElement>(".about-heading-letter", element);
      const headingCursors = gsap.utils.toArray<HTMLElement>(".about-heading-letter .about-cursor-marker", element);
      const tagline = element.querySelector<HTMLElement>(".about-tagline");
      const taglineCharacters = gsap.utils.toArray<HTMLElement>(".about-tagline-letter", element);
      const paragraphCharacters = ABOUT_PARAGRAPHS.map((_, index) =>
        gsap.utils.toArray<HTMLElement>(`.about-paragraph-${index + 1} .about-type-char`, element),
      );
      const paragraphCursors = ABOUT_PARAGRAPHS.map((_, index) =>
        gsap.utils.toArray<HTMLElement>(
          `.about-paragraph-${index + 1} .about-type-char .about-cursor-marker`,
          element,
        ),
      );
      const timeline = gsap.timeline();
      let activeCursor: HTMLElement | null = null;
      const typeCharacters = (
        characters: HTMLElement[],
        cursors: HTMLElement[],
        startAt = timeline.duration(),
      ) => {
        characters.forEach((character, index) => {
          const position = startAt + index * 0.04;
          const cursor = cursors[index];
          if (!cursor) throw new Error("About typewriter cursor markup is incomplete.");
          const previousCursor = activeCursor;
          timeline.to(character, { autoAlpha: 1, duration: 0.001, ease: "none" }, position);
          timeline.set(cursor, { autoAlpha: 1 }, position + 0.001);
          if (previousCursor) timeline.set(previousCursor, { autoAlpha: 0 }, position + 0.001);
          activeCursor = cursor;
        });
      };

      if (photo) {
        timeline.fromTo(
          photo,
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.8, ease: "power2.out" },
          0,
        );
      }
      typeCharacters(headingCharacters, headingCursors, 0);
      timeline.to({}, { duration: 0.4 });
      paragraphCharacters.forEach((characters, index) => {
        const cursors = paragraphCursors[index];
        if (!cursors) throw new Error("About paragraph cursor markup is incomplete.");
        typeCharacters(characters, cursors);
        if (index < paragraphCharacters.length - 1) timeline.to({}, { duration: 0.4 });
      });
      if (tagline && taglineCharacters.length) {
        let mergeOffsets: Array<{ x: number; y: number }> = [];
        const measureMergeOffsets = () => {
          const taglineBounds = tagline.getBoundingClientRect();
          const centerX = taglineBounds.left + taglineBounds.width / 2;
          const centerY = taglineBounds.top + taglineBounds.height / 2;
          mergeOffsets = taglineCharacters.map((character) => {
            const bounds = character.getBoundingClientRect();
            return {
              x: centerX - (bounds.left + bounds.width / 2),
              y: centerY - (bounds.top + bounds.height / 2),
            };
          });
        };
        timeline
          .fromTo(
            taglineCharacters,
            { autoAlpha: 0, y: -window.innerHeight },
            {
              autoAlpha: 1,
              y: 0,
              duration: 1.2,
              stagger: { each: 0.15, from: "start" },
              ease: "power2.out",
            },
          )
          .call(measureMergeOffsets)
          .to(taglineCharacters, {
            x: (index) => mergeOffsets[index]?.x ?? 0,
            y: (index) => mergeOffsets[index]?.y ?? 0,
            scaleX: 0.08,
            scaleY: 0.12,
            duration: 0.4,
            ease: "power3.in",
          })
          .to(taglineCharacters, {
            x: 0,
            y: 0,
            scaleX: 1,
            scaleY: 1,
            duration: 0.35,
            ease: "back.out(1.7)",
          });
      }

      if (floatCard) {
        gsap.fromTo(
          floatCard,
          { y: 6, rotation: -1.5 },
          { y: -6, rotation: 1.5, duration: 2, ease: "sine.inOut", repeat: -1, yoyo: true },
        );
      }
      if (ring) gsap.to(ring, { rotation: 360, duration: 4, ease: "none", repeat: -1 });

      if (cardFrame && scratchCanvas && scratchFront) {
        const frontContext = scratchCanvas.getContext("2d");
        const scratchMask = document.createElement("canvas");
        const maskContext = scratchMask.getContext("2d");
        if (!frontContext || !maskContext) throw new Error("Unable to initialize the About scratch card canvas.");

        const ringColors = ["#ff3b4f", "#22c55e", "#3b82f6"] as const;
        let ringColor: string = ringColors[0];
        let revealed = false;
        let activePointer: number | null = null;
        let lastPoint: { x: number; y: number } | null = null;
        let lastScratchTime = 0;
        let totalScratchTime = 0;
        let pixelRatio = 1;

        const drawFace = () => {
          const width = scratchCanvas.width;
          const height = scratchCanvas.height;
          if (!width || !height) return;
          frontContext.globalCompositeOperation = "source-over";
          frontContext.clearRect(0, 0, width, height);
          frontContext.fillStyle = "#0b0b0e";
          frontContext.fillRect(0, 0, width, height);

          const centerX = width / 2;
          const centerY = height / 2;
          frontContext.beginPath();
          frontContext.arc(centerX, centerY, Math.min(width, height) * 0.24, 0, Math.PI * 2);
          frontContext.strokeStyle = ringColor;
          frontContext.lineWidth = 4 * pixelRatio;
          frontContext.stroke();
          frontContext.fillStyle = "#ffffff";
          frontContext.font = `700 ${96 * pixelRatio}px "Bebas Neue", Impact, sans-serif`;
          frontContext.textAlign = "center";
          frontContext.textBaseline = "middle";
          frontContext.fillText("MH", centerX, centerY + 4 * pixelRatio);

          frontContext.globalCompositeOperation = "destination-out";
          frontContext.drawImage(scratchMask, 0, 0);
          frontContext.globalCompositeOperation = "source-over";
        };

        const resizeCanvas = () => {
          const cssWidth = scratchCanvas.clientWidth;
          const cssHeight = scratchCanvas.clientHeight;
          if (!cssWidth || !cssHeight) return;
          const previousMask = document.createElement("canvas");
          previousMask.width = scratchMask.width;
          previousMask.height = scratchMask.height;
          if (previousMask.width && previousMask.height) {
            const previousContext = previousMask.getContext("2d");
            if (!previousContext) throw new Error("Unable to preserve scratch card progress.");
            previousContext.drawImage(scratchMask, 0, 0);
          }
          pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
          const width = Math.round(cssWidth * pixelRatio);
          const height = Math.round(cssHeight * pixelRatio);
          scratchCanvas.width = width;
          scratchCanvas.height = height;
          scratchMask.width = width;
          scratchMask.height = height;
          if (previousMask.width && previousMask.height) {
            maskContext.drawImage(previousMask, 0, 0, previousMask.width, previousMask.height, 0, 0, width, height);
          }
          drawFace();
        };

        const revealPhoto = () => {
          if (revealed) return;
          revealed = true;
          activePointer = null;
          gsap.to(scratchFront, { autoAlpha: 0, duration: 0.6, ease: "power2.out" });
        };

        const updateScratchTime = (now: number) => {
          if (!lastScratchTime) lastScratchTime = now;
          totalScratchTime += now - lastScratchTime;
          lastScratchTime = now;
          if (totalScratchTime >= 3000) revealPhoto();
        };

        const eraseAt = (event: globalThis.PointerEvent) => {
          const bounds = scratchCanvas.getBoundingClientRect();
          const point = {
            x: ((event.clientX - bounds.left) / bounds.width) * scratchCanvas.width,
            y: ((event.clientY - bounds.top) / bounds.height) * scratchCanvas.height,
          };
          maskContext.globalCompositeOperation = "source-over";
          maskContext.strokeStyle = "#ffffff";
          maskContext.fillStyle = "#ffffff";
          maskContext.lineWidth = 48 * pixelRatio;
          maskContext.lineCap = "round";
          maskContext.lineJoin = "round";
          if (lastPoint) {
            maskContext.beginPath();
            maskContext.moveTo(lastPoint.x, lastPoint.y);
            maskContext.lineTo(point.x, point.y);
            maskContext.stroke();
          } else {
            maskContext.beginPath();
            maskContext.arc(point.x, point.y, 24 * pixelRatio, 0, Math.PI * 2);
            maskContext.fill();
          }
          lastPoint = point;
          drawFace();
        };

        const onPointerDown = (event: globalThis.PointerEvent) => {
          if (revealed || activePointer !== null) return;
          event.preventDefault();
          activePointer = event.pointerId;
          lastScratchTime = performance.now();
          lastPoint = null;
          scratchCanvas.setPointerCapture(event.pointerId);
          eraseAt(event);
        };
        const onPointerMove = (event: globalThis.PointerEvent) => {
          if (revealed || activePointer !== event.pointerId) return;
          updateScratchTime(performance.now());
          eraseAt(event);
        };
        const onPointerEnd = (event: globalThis.PointerEvent) => {
          if (activePointer !== event.pointerId) return;
          updateScratchTime(performance.now());
          activePointer = null;
          lastPoint = null;
          if (scratchCanvas.hasPointerCapture(event.pointerId)) {
            scratchCanvas.releasePointerCapture(event.pointerId);
          }
        };

        const colorCycle = gsap.timeline({ repeat: -1 });
        colorCycle
          .to({}, { duration: 4 / 3 })
          .call(() => {
            ringColor = ringColors[1];
            cardFrame.style.setProperty("--ring-color", ringColor);
            drawFace();
          })
          .to({}, { duration: 4 / 3 })
          .call(() => {
            ringColor = ringColors[2];
            cardFrame.style.setProperty("--ring-color", ringColor);
            drawFace();
          })
          .to({}, { duration: 4 / 3 })
          .call(() => {
            ringColor = ringColors[0];
            cardFrame.style.setProperty("--ring-color", ringColor);
            drawFace();
          });

        cardFrame.style.setProperty("--ring-color", ringColor);
        resizeCanvas();
        const resizeObserver = new ResizeObserver(resizeCanvas);
        resizeObserver.observe(scratchCanvas);
        scratchCanvas.addEventListener("pointerdown", onPointerDown);
        scratchCanvas.addEventListener("pointermove", onPointerMove);
        scratchCanvas.addEventListener("pointerup", onPointerEnd);
        scratchCanvas.addEventListener("pointercancel", onPointerEnd);
        document.fonts.ready.then(drawFace);
        cleanupScratch = () => {
          resizeObserver.disconnect();
          scratchCanvas.removeEventListener("pointerdown", onPointerDown);
          scratchCanvas.removeEventListener("pointermove", onPointerMove);
          scratchCanvas.removeEventListener("pointerup", onPointerEnd);
          scratchCanvas.removeEventListener("pointercancel", onPointerEnd);
        };
      }
    }, element);
    return () => {
      cleanupScratch();
      context.revert();
    };
  }, []);

  return (
    <section className="about-layout" ref={about} aria-label="About">
      <div className="about-content">
        <div className="about-photo-card">
          <div className="scratch-card-float">
            <div className="scratch-card-frame">
              <div className="scratch-ring" aria-hidden="true" />
              <div className="scratch-card">
                <img
                  className="scratch-photo"
                  src="/image.jpg"
                  alt="S. Mohamed Harish"
                  width={320}
                  height={420}
                />
                <div className="scratch-front">
                  <canvas className="scratch-canvas" aria-hidden="true" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="about-copy">
          <h2 className="about-heading" aria-label="ABOUT">
            {Array.from("ABOUT").map((character, index) => (
              <span key={index} className="about-heading-letter" aria-hidden="true">
                {character}<span className="about-cursor-marker" />
              </span>
            ))}
          </h2>
          <div className="about-paragraphs">
            {ABOUT_PARAGRAPHS.map((paragraph, index) => (
              <p key={paragraph} className={`about-paragraph about-paragraph-${index + 1}`} aria-label={paragraph}>
                {paragraph.split(/(\s+)/).map((word, wordIndex) =>
                  word.trim() ? (
                    <span key={wordIndex} className="about-word">
                      {Array.from(word).map((character, characterIndex) => (
                        <span key={characterIndex} className="about-type-char" aria-hidden="true">
                          {character}<span className="about-cursor-marker" />
                        </span>
                      ))}
                    </span>
                  ) : (
                    word
                  ),
                )}
              </p>
            ))}
          </div>
        </div>
      </div>
      <p className="about-tagline" aria-label={ABOUT_TAGLINE}>
        {ABOUT_TAGLINE.split(/(\s+)/).map((word, wordIndex) =>
          word.trim() ? (
            <span key={wordIndex} className="about-tagline-word">
              {Array.from(word).map((character, index) => (
                <span key={index} className="about-tagline-letter" aria-hidden="true">{character}</span>
              ))}
            </span>
          ) : (
            word
          ),
        )}
      </p>
    </section>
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

.app-shell{position:absolute;inset:0;z-index:2;pointer-events:none;background:radial-gradient(ellipse at 76% -12%,rgba(212,175,55,.1),transparent 46%)}
.app-header{position:absolute;top:2rem;right:clamp(1rem,5vw,5rem);z-index:5;opacity:0;visibility:hidden;transform:translateY(-8px);transition:opacity .45s ease,transform .45s ease,visibility .45s;pointer-events:none}
.app-header.menu-ready{opacity:1;visibility:visible;transform:translateY(0);pointer-events:auto}
.floating-menu{padding:.32rem;background:rgba(13,14,17,.76);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border:1px solid rgba(192,192,192,.34);border-radius:999px;box-shadow:inset 0 0 20px rgba(212,175,55,.09),0 12px 40px rgba(0,0,0,.32)}
.menu-items{position:relative;display:flex;align-items:center}
.menu-item{position:relative;display:grid;place-items:center;width:3.25rem;height:3.15rem;padding:0;border:0;border-radius:50%;background:transparent;color:#c0c0c0;cursor:pointer;perspective:700px;isolation:isolate}
.menu-item:focus-visible{outline:1px solid #d4af37;outline-offset:2px}
.menu-icon{position:relative;z-index:1;display:grid;place-items:center;width:2.35rem;height:2.35rem;transform-style:preserve-3d;transform:translateZ(0) rotateX(var(--tilt-y,0deg)) rotateY(var(--tilt-x,0deg));transition:transform .22s ease,color .2s ease}
.menu-icon::before{content:"";position:absolute;inset:0;z-index:-1;border:1px solid rgba(212,175,55,.72);border-radius:50%;background:radial-gradient(circle,rgba(212,175,55,.2),rgba(212,175,55,.02) 70%);box-shadow:0 0 18px rgba(212,175,55,.34);opacity:0;transform:scale(.62) translateZ(-5px);transition:opacity .22s ease,transform .22s ease}
.menu-icon svg{width:1.35rem;height:1.35rem;filter:drop-shadow(0 0 0 transparent);transition:filter .22s ease}
.menu-item:hover,.menu-item:focus-visible,.menu-item.is-active{color:#d4af37}
.menu-item:hover .menu-icon,.menu-item:focus-visible .menu-icon{transform:translateZ(14px) rotateX(var(--tilt-y,0deg)) rotateY(var(--tilt-x,0deg)) scale(1.04)}
.menu-item:hover .menu-icon::before,.menu-item:focus-visible .menu-icon::before{opacity:1;transform:scale(1) translateZ(-5px)}
.menu-item.is-active .menu-icon::before{opacity:.42;transform:scale(.88) translateZ(-5px)}
.menu-item:hover .menu-icon svg{filter:drop-shadow(0 0 6px rgba(212,175,55,.6))}
.menu-label{position:absolute;top:-1.55rem;left:50%;z-index:2;color:#d4af37;font:500 .68rem/1 "Playfair Display",Georgia,serif;letter-spacing:.08em;white-space:nowrap;opacity:0;transform:translate(-50%,8px);transition:opacity .2s ease,transform .2s ease;pointer-events:none}
.menu-item:hover .menu-label,.menu-item:focus-visible .menu-label{opacity:1;transform:translate(-50%,0)}
.menu-underline{position:absolute;left:0;bottom:-.46rem;width:0;height:2px;border-radius:2px;background:#d4af37;box-shadow:0 0 10px rgba(212,175,55,.6);pointer-events:none}
.portfolio-stage{position:absolute;inset:0;z-index:1;perspective:1200px;pointer-events:none}
.portfolio-view{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;transform-style:preserve-3d;backface-visibility:hidden;pointer-events:auto}
.home-view{position:absolute;inset:0;pointer-events:none}
.coming-soon-card{display:grid;place-items:center;min-width:min(360px,calc(100vw - 48px));min-height:180px;padding:2rem;border:1px solid rgba(192,192,192,.32);border-radius:24px;background:linear-gradient(145deg,rgba(22,22,24,.82),rgba(8,8,10,.88));box-shadow:inset 0 0 28px rgba(212,175,55,.06),0 24px 70px rgba(0,0,0,.36);color:#fff;font:500 1.1rem/1.5 "Playfair Display",Georgia,serif;letter-spacing:.04em}
.coming-soon-card p{margin:0}
.view-about{overflow:hidden;background:#000000}
.about-layout{position:relative;box-sizing:border-box;display:grid;grid-template-rows:auto minmax(auto,1fr);align-items:stretch;justify-items:center;width:100%;height:100%;overflow-y:auto;overscroll-behavior:contain;padding:calc(4.5rem - 10px) clamp(1.5rem,5vw,5rem) calc(2.5rem - 10px);border:3px solid #22c55e;border-radius:16px;background:#000000;text-transform:uppercase}
.about-content{display:grid;grid-template-columns:326px minmax(0,1fr);align-items:start;gap:clamp(2rem,5vw,5rem);width:min(1120px,100%);margin:0 auto;align-self:start;transform:translateY(-10px)}
.about-photo-card{width:326px;height:426px;max-width:100%;opacity:0}
.scratch-card-float{width:100%;height:100%;transform-origin:center}
.scratch-card-frame{position:relative;width:100%;height:100%;overflow:hidden;border-radius:19px;--ring-color:#ff3b4f}
.scratch-ring{position:absolute;inset:0;z-index:0;border-radius:19px;background:conic-gradient(#ff3b4f 0 25%,#22c55e 25% 50%,#3b82f6 50% 75%,#ff3b4f 75% 100%);will-change:transform}
.scratch-card{position:absolute;inset:3px;z-index:1;overflow:hidden;border-radius:16px;background:#0b0b0e}
.scratch-photo{display:block;width:100%;height:100%;object-fit:cover;object-position:center top}
.scratch-front{position:absolute;inset:0;z-index:1}
.scratch-canvas{display:block;width:100%;height:100%;touch-action:none;cursor:crosshair}
.about-copy{min-width:0;color:#f5efdc;font-family:"Bebas Neue",Impact,sans-serif;font-weight:700;text-shadow:none;filter:none}
.about-heading{margin:0 0 1.3rem;color:#f5efdc;-webkit-text-fill-color:#f5efdc;font:700 48px/1.15 "Bebas Neue",Impact,sans-serif;text-transform:uppercase;-webkit-text-stroke:3px #2563eb;paint-order:stroke fill;text-shadow:none;filter:none}
.about-heading-letter,.about-type-char,.about-tagline-letter{opacity:0;visibility:hidden}
.about-cursor-marker{position:relative;display:inline-block;width:0;height:0;vertical-align:baseline;opacity:0;visibility:hidden}
.about-cursor-marker::after{position:absolute;bottom:-.05em;left:1px;width:2px;height:1em;background:#d4af37;content:"";animation:about-caret .8s steps(2,start) infinite}
@keyframes about-caret{50%{opacity:0}}
.about-tagline{align-self:center;width:100%;margin:0 auto;color:#f5efdc;-webkit-text-fill-color:#f5efdc;font:700 clamp(13px,5vw,48px)/1.2 "Bebas Neue",Impact,sans-serif;text-align:center;text-transform:uppercase;white-space:nowrap;-webkit-text-stroke:3px #2563eb;paint-order:stroke fill;text-shadow:none;filter:none}
.about-tagline-word,.about-word{display:inline-block;white-space:nowrap}
.about-tagline-letter{display:inline-block;white-space:pre}
.about-paragraphs{display:grid;gap:1rem}
.about-paragraph{margin:0;color:#f5efdc;font:700 22px/1.6 "Bebas Neue",Impact,sans-serif;text-transform:uppercase;text-shadow:none;filter:none}
.about-type-char{display:inline}
@media(max-width:760px){.app-header{top:1.2rem;right:1rem}.menu-item{width:2.8rem;height:2.8rem}.menu-icon{width:2.1rem;height:2.1rem}.about-layout{padding:calc(6rem - 10px) 1.25rem calc(2rem - 10px)}.about-content{grid-template-columns:minmax(0,326px);justify-content:center;gap:2.5rem;width:min(560px,100%)}.about-photo-card{justify-self:center}.about-copy{width:100%}}
@media(max-width:380px){.menu-item{width:2.55rem;height:2.7rem}.menu-icon{width:1.95rem;height:1.95rem}.menu-icon svg{width:1.2rem;height:1.2rem}.about-layout{padding-right:1rem;padding-left:1rem}.about-content{grid-template-columns:minmax(0,1fr)}.about-tagline{font-size:clamp(13px,4.8vw,44px)}}
`;
