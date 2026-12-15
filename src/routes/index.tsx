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

type SectionId = "home" | "about";

const NAV_ITEMS: { id: SectionId; label: string; icon: SectionId }[] = [
  { id: "home", label: "Home", icon: "home" },
  { id: "about", label: "About", icon: "about" },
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
            ) : (
              <div className="home-view" aria-hidden="true" />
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

  const handleCertificateError = (id: string, target: HTMLImageElement) => {
    if (target.dataset["fallbackTried"] !== "true") {
      target.dataset["fallbackTried"] = "true";
      target.src = `/assets/certificates/${id}.jpeg`;
      return;
    }
    target.dataset["missing"] = "true";
    console.warn(`Missing certificate image: /assets/certificates/${id}.jpg or .jpeg`);
  };

  useEffect(() => {
    const aboutElement = about.current;
    const scrollContainer = aboutElement?.parentElement as HTMLElement | null;
    const section = aboutElement?.nextElementSibling as HTMLElement | null;
    const papers = Array.from(
      section?.querySelectorAll<HTMLImageElement>(".cert-paper") ?? [],
    );
    if (!aboutElement || !scrollContainer || !section || !papers.length) return;

    const power2In = gsap.parseEase("power2.in");
    const power2Out = gsap.parseEase("power2.out");
    const power2InOut = gsap.parseEase("power2.inOut");
    const sineInOut = gsap.parseEase("sine.inOut");
    const scatterRotations = [-18, 12, -8, 15, -14, 19, -11, 9, -16, 17];
    const windDirections: Array<readonly [number, number]> = [
      [-1, 0],
      [1, -1],
      [0, 1],
      [-1, -1],
      [1, 0],
      [-1, 1],
      [0, -1],
      [1, 1],
      [-1, 0],
      [1, -1],
    ];
    const frameChrome = section.querySelector<HTMLElement>(".cert-frame-chrome");
    const frameOuter = section.querySelector<HTMLElement>(".cert-frame-outer");
    const gridStage = section.querySelector<HTMLElement>(".cert-sticky-stage");
    const webDesignSection = section.nextElementSibling as HTMLElement | null;
    const studioSubtitle = webDesignSection?.querySelector<HTMLElement>(".web-design-subtitle");
    const studioHeadingWrap =
      webDesignSection?.querySelector<HTMLElement>(".web-design-heading-wrap");
    const studioHeadingChars = Array.from(
      webDesignSection?.querySelectorAll<HTMLElement>(".studio-heading-char") ?? [],
    );
    const studioHeadingCursors = Array.from(
      webDesignSection?.querySelectorAll<HTMLElement>(".studio-cursor-marker") ?? [],
    );
    const studioUnderlines =
      webDesignSection?.querySelector<HTMLElement>(".web-design-underlines");
    const studioFolder = webDesignSection?.querySelector<HTMLElement>(".web-design-item");
    const studioLetters = Array.from(
      webDesignSection?.querySelectorAll<HTMLElement>(".web-design-letter") ?? [],
    );
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const gridCells = Array.from(section.querySelectorAll<HTMLElement>(".cert-grid-cell"));
    let maxProgress = 0;
    let studioRevealStarted = prefersReducedMotion;
    let studioReversed = false;
    let studioTl: gsap.core.Timeline | null = null;
    let scrollRafId = 0;
    let resizeRafId = 0;
    let isDisposed = false;
    const objectUrls: string[] = [];
    const lastShadowStates = new Array<string>(papers.length).fill("");
    const lastWillChanges = new Array<string>(papers.length).fill("");
    let lastFrameWillChange = "";

    if (studioSubtitle) {
      gsap.set(studioSubtitle, {
        autoAlpha: 0,
        fontSize: "clamp(38px, min(7.2vw, 11vh), 120px)",
        lineHeight: 1.05,
        color: "#93C5FD",
      });
    }
    if (studioLetters.length) {
      gsap.set(studioLetters, {
        opacity: prefersReducedMotion ? 1 : 0,
        y: prefersReducedMotion ? 0 : 40,
        force3D: true,
      });
    }
    if (studioHeadingWrap) {
      gsap.set(studioHeadingWrap, { autoAlpha: prefersReducedMotion ? 1 : 0 });
    }
    if (studioHeadingChars.length) {
      gsap.set(studioHeadingChars, { autoAlpha: prefersReducedMotion ? 1 : 0 });
    }
    if (studioHeadingCursors.length) {
      gsap.set(studioHeadingCursors, { autoAlpha: 0 });
    }
    if (studioUnderlines) {
      gsap.set(studioUnderlines, { autoAlpha: prefersReducedMotion ? 1 : 0 });
    }
    if (studioFolder) {
      gsap.set(studioFolder, {
        autoAlpha: prefersReducedMotion ? 1 : 0,
        pointerEvents: prefersReducedMotion ? "auto" : "none",
      });
    }

    type CellMetrics = {
      targetW: number;
      targetH: number;
      gridX: number;
      gridY: number;
      targetScale: number;
    };
    let layout = {
      viewportHeight: 0,
      certStart: 0,
      travelDistance: 760,
      totalScrollDistance: 1,
      panelWidth: 640,
      panelHeight: 452,
      stageWidth: 1,
      stageHeight: 1,
      cells: [] as CellMetrics[],
    };

    const measureLayout = () => {
      const viewportHeight = scrollContainer.clientHeight || window.innerHeight;
      const panelWidth = Math.max(1, (frameOuter?.clientWidth ?? 688) - 48);
      const panelHeight = Math.max(1, (frameOuter?.clientHeight ?? 500) - 48);
      const stageWidth = gridStage?.clientWidth || window.innerWidth;
      const stageHeight = gridStage?.clientHeight || window.innerHeight;
      const cells: CellMetrics[] = papers.map((_, index) => {
        const cell = gridCells[index];
        const cellW = cell ? cell.offsetWidth : panelWidth;
        const cellH = cell ? cell.offsetHeight : panelHeight;
        const targetW = Math.round(cellW * 0.8);
        const targetH = Math.round(cellH * 0.8);
        const gridX = Math.round(cell ? cell.offsetLeft + cellW / 2 - stageWidth / 2 : 0);
        const gridY = Math.round(cell ? cell.offsetTop + cellH / 2 - stageHeight / 2 : 0);
        const targetScale = Math.min(targetW / panelWidth, targetH / panelHeight);
        return { targetW, targetH, gridX, gridY, targetScale };
      });
      layout = {
        viewportHeight,
        certStart: section.offsetTop + viewportHeight,
        travelDistance: Math.max(window.innerWidth * 0.9, viewportHeight * 0.9, 760),
        totalScrollDistance: Math.max(1, section.offsetHeight - viewportHeight * 2),
        panelWidth,
        panelHeight,
        stageWidth,
        stageHeight,
        cells,
      };
      papers.forEach((paper) => {
        paper.style.width = `${panelWidth}px`;
        paper.style.height = `${panelHeight}px`;
      });
    };

    const preparePaperTexture = async (paper: HTMLImageElement, index: number) => {
      if (isDisposed || paper.dataset["missing"] === "true") return;
      try {
        await paper.decode();
      } catch {
        // Ignore decode rejection for incomplete/broken images
      }
      if (isDisposed || paper.dataset["downscaled"] === "true") return;
      const naturalW = paper.naturalWidth;
      const naturalH = paper.naturalHeight;
      if (!naturalW || !naturalH) return;
      const cell = layout.cells[index];
      const maxDisplayW = Math.max(layout.panelWidth, cell?.targetW ?? layout.panelWidth);
      const maxDisplayH = Math.max(layout.panelHeight, cell?.targetH ?? layout.panelHeight);
      const targetMaxDim = Math.max(256, Math.round(Math.max(maxDisplayW, maxDisplayH) * 2));
      const longestSide = Math.max(naturalW, naturalH);
      if (longestSide <= targetMaxDim) {
        paper.dataset["downscaled"] = "true";
        return;
      }
      const scale = targetMaxDim / longestSide;
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(naturalW * scale));
      canvas.height = Math.max(1, Math.round(naturalH * scale));
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(paper, 0, 0, canvas.width, canvas.height);
      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, "image/jpeg", 0.92),
      );
      if (!blob || isDisposed) return;
      const objectUrl = URL.createObjectURL(blob);
      objectUrls.push(objectUrl);
      paper.dataset["downscaled"] = "true";
      paper.src = objectUrl;
      try {
        await paper.decode();
      } catch {
        // Ignore decode rejection
      }
    };

    const paperLoadHandlers = papers.map((paper, index) => {
      const onLoad = () => {
        void preparePaperTexture(paper, index);
      };
      paper.addEventListener("load", onLoad);
      return { paper, onLoad };
    });

    const applyProgress = () => {
      const scrollTop = scrollContainer.scrollTop;
      const { certStart, travelDistance, totalScrollDistance, stageWidth, stageHeight, cells } =
        layout;
      const flyScrollDistance = totalScrollDistance * (10 / 15);
      const currentProgress = Math.min(
        1,
        Math.max(0, (scrollTop - certStart) / flyScrollDistance),
      );
      maxProgress = Math.max(maxProgress, currentProgress);

      const spreadStart = flyScrollDistance;
      const spreadRange = totalScrollDistance * (2.2 / 15);
      const rawSpread = Math.min(
        1,
        Math.max(0, (scrollTop - certStart - spreadStart) / Math.max(1, spreadRange)),
      );
      const spread = maxProgress >= 1 ? power2Out(rawSpread) : 0;

      const eraseStart = spreadStart;
      const eraseRange = spreadRange * 0.85;
      const rawErase = Math.min(
        1,
        Math.max(0, (scrollTop - certStart - eraseStart) / Math.max(1, eraseRange)),
      );
      const erase = maxProgress >= 1 ? power2InOut(rawErase) : 0;
      if (frameChrome) {
        const nextFrameWillChange = erase > 0 && erase < 1 ? "transform, opacity" : "auto";
        if (lastFrameWillChange !== nextFrameWillChange) {
          lastFrameWillChange = nextFrameWillChange;
          frameChrome.style.willChange = nextFrameWillChange;
        }
        gsap.set(frameChrome, {
          opacity: 1 - erase,
          scale: 1 - 0.08 * erase,
          force3D: true,
        });
      }

      const scatterStart = spreadStart + spreadRange + totalScrollDistance * (0.4 / 15);
      const scatterRange = totalScrollDistance * (2.2 / 15);
      const rawScatter = Math.min(
        1,
        Math.max(0, (scrollTop - certStart - scatterStart) / Math.max(1, scatterRange)),
      );
      const scatter = maxProgress >= 1 && rawSpread >= 1 ? power2In(rawScatter) : 0;
      if (gridStage) {
        gridStage.style.setProperty("--wall-opacity", `${(1 - scatter).toFixed(3)}`);
        gridStage.style.pointerEvents = scatter > 0 ? "none" : "auto";
      }
      if (webDesignSection) {
        const showNextPage = scatter > 0;
        webDesignSection.style.top = `${scrollTop}px`;
        webDesignSection.style.opacity = showNextPage ? "1" : "0";
        webDesignSection.style.visibility = showNextPage ? "visible" : "hidden";
        webDesignSection.style.pointerEvents = scatter >= 0.75 ? "auto" : "none";
      }

      if (prefersReducedMotion) {
        const ready = scatter >= 1;
        if (studioHeadingWrap) gsap.set(studioHeadingWrap, { autoAlpha: ready ? 1 : 0 });
        if (studioUnderlines) gsap.set(studioUnderlines, { autoAlpha: ready ? 1 : 0 });
        if (studioFolder) {
          gsap.set(studioFolder, {
            autoAlpha: ready ? 1 : 0,
            pointerEvents: ready ? "auto" : "none",
          });
        }
      } else if (studioSubtitle && scatter >= 1 && !studioRevealStarted) {
        studioRevealStarted = true;
        studioReversed = false;
        studioTl = gsap.timeline();
        studioTl.set(studioSubtitle, { autoAlpha: 1 });
        if (studioLetters.length) {
          studioTl.to(studioLetters, {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.5,
            ease: "power2.out",
            force3D: true,
          });
        }
        // Hold full sentence in the centre for 1.5 seconds, then fade out and remove
        studioTl.to({}, { duration: 1.5 });
        studioTl.to(studioSubtitle, {
          autoAlpha: 0,
          duration: 0.8,
          ease: "power2.inOut",
        });
        // Typewriter reveal for FROM THE STUDIO in the top-left corner after sentence removal
        if (studioHeadingWrap) {
          const typeStart = studioTl.duration();
          studioTl.set(studioHeadingWrap, { autoAlpha: 1 }, typeStart);
          let prevCursor: HTMLElement | null = null;
          studioHeadingChars.forEach((charEl, idx) => {
            const pos = typeStart + idx * 0.08;
            const cursorEl = studioHeadingCursors[idx];
            studioTl?.to(charEl, { autoAlpha: 1, duration: 0.001, ease: "none" }, pos);
            if (cursorEl) {
              studioTl?.set(cursorEl, { autoAlpha: 1 }, pos + 0.001);
              if (prevCursor) {
                studioTl?.set(prevCursor, { autoAlpha: 0 }, pos + 0.001);
              }
              prevCursor = cursorEl;
            }
          });
          if (studioUnderlines) {
            studioTl.to(
              studioUnderlines,
              { autoAlpha: 1, duration: 0.35, ease: "power2.out" },
              typeStart,
            );
          }
        }
        if (studioFolder) {
          studioTl.to(studioFolder, {
            autoAlpha: 1,
            duration: 0.6,
            ease: "power2.out",
            onStart: () => {
              studioFolder.style.pointerEvents = "auto";
            },
            onReverseComplete: () => {
              studioFolder.style.pointerEvents = "none";
            },
          });
        }
      } else if (studioRevealStarted && studioTl) {
        if (scatter < 1 && !studioReversed) {
          studioReversed = true;
          studioTl.timeScale(2.5).reverse();
        } else if (scatter >= 1 && studioReversed) {
          studioReversed = false;
          studioTl.timeScale(1).play();
        }
      }
      aboutElement.style.visibility = scatter > 0 ? "hidden" : "visible";

      const stepSize = 1 / papers.length;
      papers.forEach((paper, index) => {
        if (paper.dataset["missing"] === "true") return;
        const [rawDirX, rawDirY] = windDirections[index % windDirections.length] ?? [-1, 0];
        const dirLen = Math.hypot(rawDirX, rawDirY) || 1;
        const dirX = rawDirX / dirLen;
        const dirY = rawDirY / dirLen;
        const originX = dirX * travelDistance;
        const originY = dirY * travelDistance;
        const perpX = -dirY;
        const perpY = dirX;
        const dirSign = index % 2 === 0 ? 1 : -1;

        const stepStart = index * stepSize;
        const localProgress = Math.min(1, Math.max(0, (maxProgress - stepStart) / stepSize));

        if (localProgress <= 0) {
          if (lastWillChanges[index] !== "auto") {
            lastWillChanges[index] = "auto";
            paper.style.willChange = "auto";
          }
          if (lastShadowStates[index] !== "none") {
            lastShadowStates[index] = "none";
            paper.style.boxShadow = "0 0 0 rgba(0, 0, 0, 0)";
          }
          gsap.set(paper, {
            xPercent: -50,
            yPercent: -50,
            x: originX,
            y: originY,
            scale: 1,
            rotation: dirSign * 9,
            autoAlpha: 0,
            force3D: true,
            zIndex: index + 2,
          });
          return;
        }

        const flyProgress = Math.min(1, localProgress / 0.92);
        const eased = sineInOut(flyProgress) * 0.65 + power2Out(flyProgress) * 0.35;
        const envelope = Math.sin(flyProgress * Math.PI);
        const sway = envelope * 72 * Math.sin(flyProgress * Math.PI * 1.8 + index * 1.1);
        const lift = envelope * -30 * Math.cos(flyProgress * Math.PI * 1.35 + index * 0.5);
        const rawTumble =
          dirSign * 9 * (1 - eased) +
          7 * Math.sin(flyProgress * Math.PI * 2.1 + index * 1.3) * envelope * (1 - eased * 0.5);
        const paperRotation = flyProgress >= 1 ? 0 : Math.max(-10, Math.min(10, rawTumble));
        const attached = flyProgress >= 1;

        const cell = cells[index];
        const targetW = cell?.targetW ?? layout.panelWidth;
        const targetH = cell?.targetH ?? layout.panelHeight;
        const gridX = cell?.gridX ?? 0;
        const gridY = cell?.gridY ?? 0;
        const targetScale = cell?.targetScale ?? 1;

        const baseX = attached ? 0 : originX * (1 - eased) + perpX * sway;
        const baseY = attached ? 0 : originY * (1 - eased) + perpY * sway + lift;
        const nextX = baseX + (gridX - baseX) * spread;
        const nextY = baseY + (gridY - baseY) * spread;
        const nextScale = 1 + (targetScale - 1) * spread;

        const outLen = Math.hypot(gridX, gridY) || 1;
        const scatterDist =
          (Math.hypot(stageWidth * 0.5, stageHeight * 0.5) + Math.max(targetW, targetH)) * 1.15;
        const scatterX = gridX + (gridX / outLen) * scatterDist * scatter;
        const scatterY = gridY + (gridY / outLen) * scatterDist * scatter;
        const scatterRot = (scatterRotations[index % scatterRotations.length] ?? 14) * scatter;
        const scatterOpacity = Math.max(0, 1 - scatter);

        const isAnimating =
          !attached || (spread > 0 && spread < 1) || (scatter > 0 && scatter < 1);
        const nextWillChange = isAnimating ? "transform, opacity" : "auto";
        if (lastWillChanges[index] !== nextWillChange) {
          lastWillChanges[index] = nextWillChange;
          paper.style.willChange = nextWillChange;
        }

        const nextShadowState = spread >= 1 ? "none" : attached ? "attached" : "flying";
        if (lastShadowStates[index] !== nextShadowState) {
          lastShadowStates[index] = nextShadowState;
          paper.style.boxShadow =
            nextShadowState === "none"
              ? "0 0 0 rgba(0, 0, 0, 0)"
              : nextShadowState === "attached"
                ? "0 14px 32px rgba(0, 0, 0, 0.42), 0 4px 10px rgba(0, 0, 0, 0.28)"
                : "0 18px 34px rgba(0, 0, 0, 0.26), 0 6px 14px rgba(0, 0, 0, 0.16)";
        }

        gsap.set(paper, {
          xPercent: -50,
          yPercent: -50,
          x: scatter > 0 ? scatterX : spread >= 1 ? gridX : attached && spread === 0 ? 0 : nextX,
          y: scatter > 0 ? scatterY : spread >= 1 ? gridY : attached && spread === 0 ? 0 : nextY,
          scale: spread >= 1 ? targetScale : attached && spread === 0 ? 1 : nextScale,
          rotation:
            scatter > 0
              ? scatterRot
              : spread > 0
                ? paperRotation * (1 - spread)
                : paperRotation,
          autoAlpha: scatter > 0 ? scatterOpacity : 1,
          force3D: true,
          zIndex: index + 2,
        });
      });
    };

    const scheduleProgress = () => {
      if (scrollRafId !== 0) return;
      scrollRafId = window.requestAnimationFrame(() => {
        scrollRafId = 0;
        applyProgress();
      });
    };

    const handleResize = () => {
      if (resizeRafId !== 0) return;
      resizeRafId = window.requestAnimationFrame(() => {
        resizeRafId = 0;
        measureLayout();
        applyProgress();
      });
    };

    measureLayout();
    papers.forEach((paper, index) => {
      if (paper.complete) {
        void preparePaperTexture(paper, index);
      }
    });
    applyProgress();
    scrollContainer.addEventListener("scroll", scheduleProgress, { passive: true });
    window.addEventListener("resize", handleResize);
    return () => {
      isDisposed = true;
      if (scrollRafId !== 0) window.cancelAnimationFrame(scrollRafId);
      if (resizeRafId !== 0) window.cancelAnimationFrame(resizeRafId);
      paperLoadHandlers.forEach(({ paper, onLoad }) => {
        paper.removeEventListener("load", onLoad);
      });
      objectUrls.forEach((url) => URL.revokeObjectURL(url));
      aboutElement.style.removeProperty("visibility");
      if (webDesignSection) {
        webDesignSection.style.removeProperty("top");
        webDesignSection.style.removeProperty("opacity");
        webDesignSection.style.removeProperty("visibility");
        webDesignSection.style.removeProperty("pointer-events");
      }
      if (studioSubtitle) {
        studioTl?.kill();
        studioTl = null;
        gsap.killTweensOf(studioSubtitle);
        studioSubtitle.style.removeProperty("opacity");
        studioSubtitle.style.removeProperty("visibility");
        studioSubtitle.style.removeProperty("transform");
        studioSubtitle.style.removeProperty("font-size");
        studioSubtitle.style.removeProperty("line-height");
        studioSubtitle.style.removeProperty("color");
      }
      if (studioHeadingWrap) {
        gsap.killTweensOf(studioHeadingWrap);
        studioHeadingWrap.style.removeProperty("opacity");
        studioHeadingWrap.style.removeProperty("visibility");
      }
      if (studioHeadingChars.length) {
        gsap.killTweensOf(studioHeadingChars);
        studioHeadingChars.forEach((node) => {
          node.style.removeProperty("opacity");
          node.style.removeProperty("visibility");
        });
      }
      if (studioHeadingCursors.length) {
        gsap.killTweensOf(studioHeadingCursors);
        studioHeadingCursors.forEach((node) => {
          node.style.removeProperty("opacity");
          node.style.removeProperty("visibility");
        });
      }
      if (studioUnderlines) {
        gsap.killTweensOf(studioUnderlines);
        studioUnderlines.style.removeProperty("opacity");
        studioUnderlines.style.removeProperty("visibility");
      }
      if (studioLetters.length) {
        gsap.killTweensOf(studioLetters);
        studioLetters.forEach((node) => {
          node.style.removeProperty("opacity");
          node.style.removeProperty("transform");
        });
      }
      if (studioFolder) {
        gsap.killTweensOf(studioFolder);
        studioFolder.style.removeProperty("opacity");
        studioFolder.style.removeProperty("visibility");
        studioFolder.style.removeProperty("pointer-events");
      }
      scrollContainer.removeEventListener("scroll", scheduleProgress);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    const aboutElement = about.current;
    const scrollContainer = aboutElement?.parentElement as HTMLElement | null;
    const nextSection = aboutElement?.nextElementSibling as HTMLElement | null;
    const nextStage = nextSection?.querySelector<HTMLElement>(".cert-sticky-stage");
    if (!aboutElement || !scrollContainer || !nextSection || !nextStage) return;

    const power2InOut = gsap.parseEase("power2.inOut");
    let circleRafId = 0;
    let circleResizeRafId = 0;
    let circleLayout = {
      viewportWidth: 1,
      viewportHeight: 1,
      aboutTop: 0,
      triggerStart: 0,
      endRadius: 1,
    };

    const measureCircleLayout = () => {
      const viewportWidth = scrollContainer.clientWidth || window.innerWidth;
      const viewportHeight = scrollContainer.clientHeight || window.innerHeight;
      const aboutTop = Math.min(0, viewportHeight - aboutElement.offsetHeight);
      aboutElement.style.top = `${aboutTop}px`;
      circleLayout = {
        viewportWidth,
        viewportHeight,
        aboutTop,
        triggerStart: nextSection.offsetTop,
        endRadius: Math.hypot(viewportWidth * 0.5, viewportHeight * 0.5) * 1.05,
      };
    };

    const updateCircleReveal = () => {
      const { viewportWidth, viewportHeight, triggerStart, endRadius } = circleLayout;
      const transitionDistance = Math.max(1, viewportHeight);
      const rawProgress = Math.min(
        1,
        Math.max(0, (scrollContainer.scrollTop - triggerStart) / transitionDistance),
      );

      if (rawProgress <= 0) {
        nextStage.style.opacity = "0";
        nextStage.style.visibility = "hidden";
        nextStage.style.clipPath = "circle(0px at 50% 50%)";
        return;
      }

      if (rawProgress >= 1) {
        nextStage.style.opacity = "1";
        nextStage.style.visibility = "visible";
        nextStage.style.clipPath = "none";
        return;
      }

      const eased = power2InOut(rawProgress);
      const startRadius = viewportWidth * 0.075;
      const radius = startRadius + (endRadius - startRadius) * eased;

      nextStage.style.opacity = "1";
      nextStage.style.visibility = "visible";
      nextStage.style.clipPath = `circle(${radius.toFixed(1)}px at 50% 50%)`;
    };

    const scheduleCircleReveal = () => {
      if (circleRafId !== 0) return;
      circleRafId = window.requestAnimationFrame(() => {
        circleRafId = 0;
        updateCircleReveal();
      });
    };

    const handleCircleResize = () => {
      if (circleResizeRafId !== 0) return;
      circleResizeRafId = window.requestAnimationFrame(() => {
        circleResizeRafId = 0;
        measureCircleLayout();
        updateCircleReveal();
      });
    };

    measureCircleLayout();
    updateCircleReveal();
    scrollContainer.addEventListener("scroll", scheduleCircleReveal, { passive: true });
    window.addEventListener("resize", handleCircleResize);
    return () => {
      if (circleRafId !== 0) window.cancelAnimationFrame(circleRafId);
      if (circleResizeRafId !== 0) window.cancelAnimationFrame(circleResizeRafId);
      aboutElement.style.removeProperty("top");
      nextStage.style.removeProperty("opacity");
      nextStage.style.removeProperty("visibility");
      nextStage.style.removeProperty("clip-path");
      scrollContainer.removeEventListener("scroll", scheduleCircleReveal);
      window.removeEventListener("resize", handleCircleResize);
    };
  }, []);

  return (
    <>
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
    <section className="cert-section" aria-label="Certificate frame">
      <div className="cert-sticky-stage">
        <div className="cert-grid" aria-hidden="true">
          {Array.from({ length: 10 }, (_, index) => (
            <div key={index} className="cert-grid-cell" />
          ))}
        </div>
        <div className="cert-frame-outer">
        <div className="cert-frame-chrome" aria-hidden="true">
          <svg
            className="cert-frame-moulding"
            viewBox="0 0 716 528"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="gold-top" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#8A6420" />
                <stop offset="12%" stopColor="#F7DD8A" />
                <stop offset="28%" stopColor="#D4A545" />
                <stop offset="46%" stopColor="#FFF0B8" />
                <stop offset="68%" stopColor="#D4A545" />
                <stop offset="88%" stopColor="#A67C2E" />
                <stop offset="100%" stopColor="#6B4A14" />
              </linearGradient>
              <linearGradient id="gold-bottom" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#6B4A14" />
                <stop offset="14%" stopColor="#C9993B" />
                <stop offset="34%" stopColor="#8A6420" />
                <stop offset="52%" stopColor="#F7DD8A" />
                <stop offset="72%" stopColor="#D4A545" />
                <stop offset="90%" stopColor="#9C7125" />
                <stop offset="100%" stopColor="#6B4A14" />
              </linearGradient>
              <linearGradient id="gold-left" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#8A6420" />
                <stop offset="14%" stopColor="#F7DD8A" />
                <stop offset="30%" stopColor="#D4A545" />
                <stop offset="48%" stopColor="#FFF0B8" />
                <stop offset="70%" stopColor="#D4A545" />
                <stop offset="88%" stopColor="#A67C2E" />
                <stop offset="100%" stopColor="#6B4A14" />
              </linearGradient>
              <linearGradient id="gold-right" x1="1" y1="0" x2="0" y2="0">
                <stop offset="0%" stopColor="#6B4A14" />
                <stop offset="14%" stopColor="#C9993B" />
                <stop offset="34%" stopColor="#8A6420" />
                <stop offset="52%" stopColor="#F7DD8A" />
                <stop offset="72%" stopColor="#D4A545" />
                <stop offset="90%" stopColor="#9C7125" />
                <stop offset="100%" stopColor="#6B4A14" />
              </linearGradient>
              <linearGradient id="gold-sheen" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.18" />
                <stop offset="28%" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="48%" stopColor="#F7DD8A" stopOpacity="0.22" />
                <stop offset="68%" stopColor="#FFFFFF" stopOpacity="0" />
                <stop offset="100%" stopColor="#8A6420" stopOpacity="0.18" />
              </linearGradient>
            </defs>
            <polygon points="0,0 716,0 678,38 38,38" fill="url(#gold-top)" />
            <polygon points="716,0 716,528 678,490 678,38" fill="url(#gold-right)" />
            <polygon points="0,528 716,528 678,490 38,490" fill="url(#gold-bottom)" />
            <polygon points="0,0 38,38 38,490 0,528" fill="url(#gold-left)" />
            <rect x="0" y="0" width="716" height="528" fill="url(#gold-sheen)" />
            <g stroke="#6B4A14" strokeOpacity="0.55" strokeWidth="1.2">
              <line x1="0" y1="0" x2="38" y2="38" />
              <line x1="716" y1="0" x2="678" y2="38" />
              <line x1="716" y1="528" x2="678" y2="490" />
              <line x1="0" y1="528" x2="38" y2="490" />
            </g>
            <rect x="1" y="1" width="714" height="526" fill="none" stroke="#F7DD8A" strokeWidth="2" />
            <rect x="37" y="37" width="642" height="454" fill="none" stroke="#6B4A14" strokeWidth="2" />
          </svg>
          <div className="cert-frame-panel">
            <svg className="cert-ribbon ribbon-tl" viewBox="0 0 120 120" aria-hidden="true">
              <polygon points="0,78 78,0 112,0 0,112" fill="#7A1F2B" />
              <polygon points="0,78 78,0 112,0 0,112" fill="url(#ribbon-sheen-tl)" />
              <defs>
                <linearGradient id="ribbon-sheen-tl" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#3E0C12" stopOpacity="0.5" />
                  <stop offset="45%" stopColor="#9B2C3B" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#3E0C12" stopOpacity="0.55" />
                </linearGradient>
              </defs>
              <line x1="0" y1="78" x2="78" y2="0" stroke="#E8C27A" strokeWidth="2.5" />
              <line x1="0" y1="112" x2="112" y2="0" stroke="#E8C27A" strokeWidth="3" />
            </svg>
            <svg className="cert-ribbon ribbon-br" viewBox="0 0 120 120" aria-hidden="true">
              <polygon points="120,42 42,120 8,120 120,8" fill="#7A1F2B" />
              <polygon points="120,42 42,120 8,120 120,8" fill="url(#ribbon-sheen-br)" />
              <defs>
                <linearGradient id="ribbon-sheen-br" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#3E0C12" stopOpacity="0.55" />
                  <stop offset="55%" stopColor="#9B2C3B" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#3E0C12" stopOpacity="0.5" />
                </linearGradient>
              </defs>
              <line x1="120" y1="42" x2="42" y2="120" stroke="#E8C27A" strokeWidth="2.5" />
              <line x1="120" y1="8" x2="8" y2="120" stroke="#E8C27A" strokeWidth="3" />
            </svg>
            <svg className="cert-filigree filigree-tr" viewBox="0 0 96 96" fill="none" aria-hidden="true">
              <g transform="translate(1,1)" stroke="#6B4A14" strokeOpacity="0.45" strokeWidth="2.4" strokeLinecap="round">
                <path d="M90 6C62 6 38 14 22 24C44 20 62 24 72 34C60 32 48 36 42 46C54 44 64 50 66 62C74 48 84 28 90 6Z" />
                <path d="M90 6C90 34 82 58 72 74C76 52 72 34 62 24" />
                <path d="M54 18C44 10 30 10 18 16C28 20 38 22 48 20" />
                <path d="M78 42C86 52 86 66 80 78C76 68 74 58 76 48" />
                <circle cx="78" cy="18" r="3.5" />
              </g>
              <path d="M90 6C62 6 38 14 22 24C44 20 62 24 72 34C60 32 48 36 42 46C54 44 64 50 66 62C74 48 84 28 90 6Z" fill="#D4A545" stroke="#F7DD8A" strokeWidth="1.4" strokeLinejoin="round" />
              <path d="M90 6C90 34 82 58 72 74C76 52 72 34 62 24" stroke="#F7DD8A" strokeWidth="2" strokeLinecap="round" />
              <path d="M54 18C44 10 30 10 18 16C28 20 38 22 48 20" fill="#D4A545" stroke="#F7DD8A" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M78 42C86 52 86 66 80 78C76 68 74 58 76 48" fill="#D4A545" stroke="#F7DD8A" strokeWidth="1.4" strokeLinecap="round" />
              <circle cx="78" cy="18" r="3.5" fill="#F7DD8A" stroke="#8A6420" strokeWidth="1" />
            </svg>
            <svg className="cert-filigree filigree-bl" viewBox="0 0 96 96" fill="none" aria-hidden="true">
              <g transform="translate(1,1)" stroke="#6B4A14" strokeOpacity="0.45" strokeWidth="2.4" strokeLinecap="round">
                <path d="M6 90C34 90 58 82 74 72C52 76 34 72 24 62C36 64 48 60 54 50C42 52 32 46 30 34C22 48 12 68 6 90Z" />
                <path d="M6 90C6 62 14 38 24 22C20 44 24 62 34 72" />
                <path d="M42 78C52 86 66 86 78 80C68 76 58 74 48 76" />
                <path d="M18 54C10 44 10 30 16 18C20 28 22 38 20 48" />
                <circle cx="18" cy="78" r="3.5" />
              </g>
              <path d="M6 90C34 90 58 82 74 72C52 76 34 72 24 62C36 64 48 60 54 50C42 52 32 46 30 34C22 48 12 68 6 90Z" fill="#D4A545" stroke="#F7DD8A" strokeWidth="1.4" strokeLinejoin="round" />
              <path d="M6 90C6 62 14 38 24 22C20 44 24 62 34 72" stroke="#F7DD8A" strokeWidth="2" strokeLinecap="round" />
              <path d="M42 78C52 86 66 86 78 80C68 76 58 74 48 76" fill="#D4A545" stroke="#F7DD8A" strokeWidth="1.4" strokeLinecap="round" />
              <path d="M18 54C10 44 10 30 16 18C20 28 22 38 20 48" fill="#D4A545" stroke="#F7DD8A" strokeWidth="1.4" strokeLinecap="round" />
              <circle cx="18" cy="78" r="3.5" fill="#F7DD8A" stroke="#8A6420" strokeWidth="1" />
            </svg>
          </div>
        </div>
        {["01", "02", "03", "04", "05", "06", "07", "08", "09", "10"].map((id) => (
          <img
            key={id}
            className="cert-paper"
            src={`/assets/certificates/${id}.jpg`}
            alt={`Certificate ${id}`}
            loading="eager"
            decoding="async"
            onError={(event) => handleCertificateError(id, event.currentTarget)}
          />
        ))}
      </div>
      </div>
    </section>
    <section className="web-design-section" aria-label="Web Design">
      <p className="web-design-subtitle">
        {"Designing spaces that feel like a moment worth remembering"
          .split(" ")
          .map((word, wordIndex, words) => (
            <span key={wordIndex} className="web-design-word">
              {word.split("").map((char, charIndex) => (
                <span key={`${wordIndex}-${charIndex}`} className="web-design-letter">
                  {char}
                </span>
              ))}
              {wordIndex < words.length - 1 ? " " : null}
            </span>
          ))}
      </p>
      <div className="web-design-inner">
        <div className="web-design-heading-wrap">
          <h2 className="web-design-heading" aria-label="FROM THE STUDIO">
            {"FROM THE STUDIO".split("").map((char, charIndex) => (
              <span key={charIndex} className="studio-heading-char">
                {char === " " ? "\u00A0" : char}
                <span className="studio-cursor-marker" aria-hidden="true" />
              </span>
            ))}
          </h2>
          <span className="web-design-underlines" aria-hidden="true">
            <span className="web-design-line" />
            <span className="web-design-line" />
          </span>
        </div>
        <a
          className="web-design-item"
          href="https://web-design-dun-nu.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="web-design-title">MH Decorators</span>
          <span className="web-design-type">Stage &amp; Flower Decorators (Web Design)</span>
        </a>
      </div>
    </section>
    </>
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
.view-about{display:block;overflow-y:auto;overscroll-behavior:contain}
.about-layout{height:auto;min-height:100%;overflow-y:visible}
.cert-section{display:grid;place-items:center;width:100%;min-height:100vh;background:#0B1224}
.cert-frame-outer{box-sizing:content-box;width:fit-content;padding:24px;background:#C9A24A;border:2px solid #E8C27A}
.cert-frame-panel{position:relative;box-sizing:border-box;width:min(640px,calc(100vw - 80px));aspect-ratio:640/452;background:#FBF6EC;box-shadow:0 0 0 3px #7A5A22}
.cert-frame-panel::after{content:"";position:absolute;inset:12px;border:1px solid #C9A24A;pointer-events:none}
.cert-section{align-items:start;min-height:950vh;margin-top:-100vh;position:relative;z-index:2;background:transparent;overflow:clip;pointer-events:none}
.about-layout{position:sticky;top:0;z-index:1}
.cert-frame-outer{position:relative;width:min(640px,calc(100vw - 80px));aspect-ratio:640/452;background:transparent;border-color:transparent}
.cert-sticky-stage{position:sticky;top:0;display:grid;place-items:center;width:100vw;height:100vh;background:transparent;opacity:0;visibility:hidden;pointer-events:auto;clip-path:circle(0px at 50% 50%)}
.cert-sticky-stage::before{content:"";position:absolute;inset:0;z-index:0;background-color:#C9B79C;background-image:radial-gradient(ellipse 20% 38% at 22% 0%,rgba(245,214,138,.88) 0%,rgba(245,214,138,.3) 42%,rgba(245,214,138,0) 76%),radial-gradient(ellipse 22% 40% at 50% 0%,rgba(245,214,138,.92) 0%,rgba(245,214,138,.34) 45%,rgba(245,214,138,0) 78%),radial-gradient(ellipse 20% 38% at 78% 0%,rgba(245,214,138,.88) 0%,rgba(245,214,138,.3) 42%,rgba(245,214,138,0) 76%),radial-gradient(ellipse 18% 26% at 25% 100%,rgba(245,214,138,.42) 0%,rgba(245,214,138,0) 75%),radial-gradient(ellipse 18% 26% at 50% 100%,rgba(245,214,138,.45) 0%,rgba(245,214,138,0) 75%),radial-gradient(ellipse 18% 26% at 75% 100%,rgba(245,214,138,.42) 0%,rgba(245,214,138,0) 75%),url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='80' viewBox='0 0 120 80'%3E%3Crect width='120' height='80' fill='%23A89074'/%3E%3Cdefs%3E%3ClinearGradient id='b' x1='0' y1='0' x2='0' y2='1'%3E%3Cstop offset='0%25' stop-color='%23E0CDB0'/%3E%3Cstop offset='25%25' stop-color='%23C9B79C'/%3E%3Cstop offset='85%25' stop-color='%23C1AE92'/%3E%3Cstop offset='100%25' stop-color='%23B49E82'/%3E%3C/linearGradient%3E%3C/defs%3E%3Cg stroke='%23E0CDB0' stroke-opacity='.55' stroke-width='1'%3E%3Crect x='2' y='2' width='116' height='36' rx='2' fill='url(%23b)'/%3E%3Crect x='-58' y='42' width='116' height='36' rx='2' fill='url(%23b)'/%3E%3Crect x='62' y='42' width='116' height='36' rx='2' fill='url(%23b)'/%3E%3C/g%3E%3C/svg%3E");background-repeat:no-repeat,no-repeat,no-repeat,no-repeat,no-repeat,no-repeat,repeat;background-size:100% 100%,100% 100%,100% 100%,100% 100%,100% 100%,100% 100%,120px 80px;opacity:var(--wall-opacity,1);pointer-events:none}
.cert-grid{position:absolute;inset:0;display:grid;grid-template-columns:repeat(5,1fr);grid-template-rows:repeat(2,1fr);gap:0;width:100vw;height:100vh;pointer-events:none}
.cert-frame-chrome{position:absolute;inset:-14px;z-index:1;box-sizing:border-box;padding:38px;background:#D4A545;border:0;box-shadow:0 0 28px rgba(245,214,138,.35),0 22px 48px rgba(58,40,18,.48);pointer-events:none;will-change:transform,opacity}
.cert-frame-moulding{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}
.cert-frame-chrome .cert-frame-panel{position:relative;overflow:hidden;width:100%;height:100%;background:#FBF6EC;box-shadow:0 0 0 2px #6B4A14,inset 0 4px 12px rgba(107,74,20,.24),inset 0 0 22px rgba(212,165,69,.14)}
.cert-frame-chrome .cert-frame-panel::after{inset:10px;border:1.2px solid #C9A24A;z-index:1}
.cert-ribbon,.cert-filigree{position:absolute;pointer-events:none}
.cert-ribbon{width:96px;height:96px;z-index:2}
.cert-ribbon.ribbon-tl{top:0;left:0}
.cert-ribbon.ribbon-br{bottom:0;right:0}
.cert-filigree{width:84px;height:84px}
.cert-filigree.filigree-tr{top:10px;right:10px}
.cert-filigree.filigree-bl{bottom:10px;left:10px}
.cert-paper{position:absolute;top:50%;left:50%;z-index:2;box-sizing:border-box;display:block;border:6px solid #FFFFFF;background:transparent;object-fit:contain;image-rendering:high-quality;opacity:0;visibility:hidden;pointer-events:none}
.web-design-section{position:relative;z-index:3;box-sizing:border-box;display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-start;width:100%;min-height:60vh;padding:60px clamp(1.5rem,5vw,5rem) 2rem;background:#000000;color:#f5efdc;font-family:"Bebas Neue",Impact,sans-serif;text-transform:uppercase}
.web-design-inner{position:relative;z-index:3;display:flex;flex-direction:column;align-items:flex-start;gap:2rem;width:min(1120px,100%);margin:0 auto;text-align:left}
.web-design-heading-wrap{width:fit-content;max-width:100%;opacity:0;visibility:hidden}
.web-design-heading{margin:0;color:#F5EFDC;-webkit-text-fill-color:#F5EFDC;-webkit-text-stroke:2px #2563EB;paint-order:stroke fill;font:700 clamp(36px,6vw,64px)/1.1 "Bebas Neue",Impact,sans-serif;letter-spacing:.03em}
.studio-heading-char{display:inline-block;opacity:0;visibility:hidden}
.studio-cursor-marker{position:relative;display:inline-block;width:0;height:0;vertical-align:baseline;opacity:0;visibility:hidden}
.studio-cursor-marker::after{position:absolute;bottom:-.05em;left:2px;width:3px;height:.95em;background:#2563EB;content:"";animation:about-caret .8s steps(2,start) infinite}
.web-design-underlines{display:flex;flex-direction:column;gap:3px;width:100%;margin-top:8px;opacity:0;visibility:hidden}
.web-design-line{display:block;width:100%;height:2px;border-radius:999px;background-color:#F97316;box-shadow:0 0 8px #F97316;animation:studio-underline-cycle 6s ease-in-out infinite}
@keyframes studio-underline-cycle{0%,100%{background-color:#F97316;box-shadow:0 0 8px #F97316}33%{background-color:#EF4444;box-shadow:0 0 8px #EF4444}66%{background-color:#22C55E;box-shadow:0 0 8px #22C55E}}
@media(prefers-reduced-motion:reduce){.web-design-line,.studio-cursor-marker::after{animation:none}}
.web-design-subtitle{position:absolute;inset:0;z-index:4;box-sizing:border-box;width:min(1120px,90vw);height:fit-content;margin:auto;padding:0;border:0;border-radius:0;background:transparent;box-shadow:none;text-shadow:none;filter:none;color:#93C5FD;font:400 clamp(38px,min(7.2vw,11vh),120px)/1.05 'Playfair Display',Georgia,serif;letter-spacing:normal;text-align:center;text-transform:uppercase;opacity:0;visibility:hidden;pointer-events:none}
.web-design-item{box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5rem;width:min(360px,100%);height:220px;margin:0;padding:1.5rem;border:1px solid rgba(245,239,220,.45);border-radius:14px;background:rgba(11,18,36,.94);color:#f5efdc;text-align:center;text-decoration:none;cursor:pointer;opacity:0;visibility:hidden;pointer-events:none;transition:border-color .25s ease,transform .25s ease}
.web-design-item:hover,.web-design-item:focus-visible{border-color:#2563EB;transform:translateY(-4px);outline:none}
.web-design-title{color:#f5efdc;font:700 28px/1.2 "Bebas Neue",Impact,sans-serif;letter-spacing:.04em}
.web-design-type{color:rgba(245,239,220,.75);font:700 14px/1.3 "Bebas Neue",Impact,sans-serif;letter-spacing:.06em}
.web-design-section{position:absolute;top:0;left:0;z-index:1;width:100%;height:100vh;min-height:100vh;opacity:0;visibility:hidden;pointer-events:none}
.web-design-word{display:inline-block;white-space:pre}
.web-design-letter{display:inline-block}
`;
