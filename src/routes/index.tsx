import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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
        href: "https://fonts.googleapis.com/css2?family=Anton&family=Bebas+Neue&family=Caveat:wght@400;500;600&family=Playfair+Display:wght@700;900&display=swap",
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
type MenuTargetId = "about" | "certificates" | "studio" | "contact";

const MENU_ITEMS: { id: MenuTargetId; label: string }[] = [
  { id: "about", label: "About" },
  { id: "certificates", label: "Certificates" },
  { id: "studio", label: "From the Studio" },
  { id: "contact", label: "Contact" },
];

const ABOUT_PARAGRAPHS = [
  "I'm S. Mohamed Harish, an aspiring developer with a keen interest in design, technology and creative problem-solving.",
  "I enjoy crafting intuitive digital experiences, exploring modern web design and bringing ideas to life through code.",
  "With a growing foundation in Java and programming, I'm driven to understand not just how things look, but how they work.",
  "I believe in continuous learning, thoughtful creation and building things that make an impression.",
];
const ABOUT_TAGLINE = "TURNING CREATIVE VISION INTO MEANINGFUL EXPERIENCES";
const CONTACT_LEFT = [
  {
    id: "phone",
    label: "Phone",
    href: "tel:+916369675431",
    icon: "/assets/icons/contact.jpg",
    external: false,
  },
  {
    id: "email",
    label: "Email",
    href: "mailto:mohamedharish1314@gmail.com",
    icon: "/assets/icons/mail.jpg",
    external: false,
  },
] as const;

const CONTACT_RIGHT = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/s-mohamedharish",
    icon: "/assets/icons/link.jpg",
    external: true,
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/S-MHarish",
    icon: "/assets/icons/GitHub_Invertocat_White_Clearspace.png",
    external: true,
  },
] as const;

function Index() {
  const root = useRef<HTMLDivElement>(null);
  const reveal = useRef<HTMLElement>(null);
  const sectionView = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const pendingMenuTarget = useRef<MenuTargetId | null>(null);
  const transitionLocked = useRef(false);
  const firstView = useRef(true);
  const tabOpening = useRef(false);
  const [introComplete, setIntroComplete] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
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
      const tl = gsap.timeline({
        delay: 0.2,
        onComplete: () => setIntroComplete(true),
      });
      tl.fromTo(".mono", { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 1, ease: "power3.out" })
        .fromTo(".bar", { scaleX: 0 }, { scaleX: 1, duration: 1.6, ease: "power2.inOut" }, 0.9)
        .fromTo(".mono", { backgroundPosition: "-50% 0%, 0% 0%" }, { backgroundPosition: "150% 0%, 0% 0%", duration: 1.2, ease: "power2.inOut" }, 1.0)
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
    return () => {
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutsidePointer = (event: MouseEvent | TouchEvent) => {
      const headerEl = menuRef.current;
      if (!headerEl) return;
      if (event.target instanceof Node && !headerEl.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("mousedown", handleOutsidePointer);
    document.addEventListener("touchstart", handleOutsidePointer, { passive: true });
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsidePointer);
      document.removeEventListener("touchstart", handleOutsidePointer);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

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

  const scrollToMenuTarget = useCallback((target: MenuTargetId) => {
    const container = sectionView.current;
    if (!container) return;
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const vh = container.clientHeight || window.innerHeight;
    const certSection = container.querySelector<HTMLElement>(".cert-section");
    const contactSection = container.querySelector<HTMLElement>(".contact-section");
    let targetTop = 0;
    if (target === "certificates" && certSection) {
      targetTop = certSection.offsetTop + vh + 2;
    } else if (target === "studio" && certSection) {
      targetTop = Math.max(0, certSection.offsetTop + certSection.offsetHeight - vh);
    } else if (target === "contact") {
      targetTop = contactSection ? contactSection.offsetTop : container.scrollHeight;
    }
    container.scrollTo({
      top: targetTop,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, []);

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
            const pendingTarget = pendingMenuTarget.current;
            pendingMenuTarget.current = null;
            if (pendingTarget && pendingTarget !== "about") {
              scrollToMenuTarget(pendingTarget);
            }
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
  }, [activeSection, scrollToMenuTarget]);

  const handleMenuItemClick = useCallback(
    (target: MenuTargetId) => {
      setMenuOpen(false);
      if (!introComplete) return;
      if (activeSection !== "about") {
        if (transitionLocked.current) return;
        pendingMenuTarget.current = target;
        tabOpening.current = true;
        selectSection("about");
        return;
      }
      scrollToMenuTarget(target);
    },
    [activeSection, introComplete, scrollToMenuTarget, selectSection],
  );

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
      if (event.target instanceof Element && event.target.closest(".app-header")) return;
      if (activeSection === "home") event.preventDefault();
      scrollToAbout();
    };
    const onTouchStart = (event: TouchEvent) => {
      touchStartY = event.touches[0]?.clientY ?? 0;
    };
    const onTouchEnd = (event: TouchEvent) => {
      if (event.target instanceof Element && event.target.closest(".app-header")) return;
      const touchEndY = event.changedTouches[0]?.clientY ?? touchStartY;
      if (touchStartY - touchEndY > 48) scrollToAbout();
    };
    const onTouchMove = (event: TouchEvent) => {
      if (activeSection !== "home") return;
      if (event.target instanceof Element && event.target.closest(".app-header")) return;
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
        <header ref={menuRef} className={`app-header${introComplete ? " menu-ready" : ""}`}>
          <button
            type="button"
            className={`mh-logo-btn${menuOpen ? " is-open" : ""}`}
            aria-label="Open navigation menu"
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            aria-controls="mh-nav-dropdown"
            tabIndex={introComplete ? 0 : -1}
            onClick={() => {
              if (introComplete) setMenuOpen((open) => !open);
            }}
          >
            <svg
              className="mh-logo-svg"
              width="64"
              height="64"
              viewBox="0 0 64 64"
              aria-hidden="true"
            >
              <defs>
                <filter id="mh-travel-glow" x="-25%" y="-25%" width="150%" height="150%">
                  <feGaussianBlur stdDeviation="2" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <circle cx="32" cy="32" r="30" fill="#0B1224" />
              <circle cx="32" cy="32" r="27" fill="none" stroke="#D4A545" strokeWidth="3" />
              <circle
                className="mh-logo-travel"
                cx="32"
                cy="32"
                r="27"
                fill="none"
                stroke="#F5D68A"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="36 133.65"
                filter="url(#mh-travel-glow)"
              />
              <text
                x="32"
                y="33"
                fill="#F5EFDC"
                fontFamily="'Bebas Neue', Impact, sans-serif"
                fontSize="22"
                textAnchor="middle"
                dominantBaseline="central"
              >
                MH
              </text>
            </svg>
          </button>
          <div
            id="mh-nav-dropdown"
            className={`mh-dropdown${menuOpen ? " is-open" : ""}`}
            role="menu"
            aria-hidden={!menuOpen}
          >
            {MENU_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="menuitem"
                className="mh-dropdown-item"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => handleMenuItemClick(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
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

function AboutView() {
  const about = useRef<HTMLElement>(null);
  const contact = useRef<HTMLElement>(null);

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
    const contactSection = webDesignSection?.nextElementSibling as HTMLElement | null;
    const studioDimOverlay = webDesignSection?.querySelector<HTMLElement>(".studio-dim-overlay");
    const contactBookShadow = contactSection?.querySelector<HTMLElement>(".contact-book-shadow");
    const contactBookCover = contactSection?.querySelector<HTMLElement>(".contact-book-cover");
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
    const studioFolders = Array.from(
      webDesignSection?.querySelectorAll<HTMLElement>(".web-design-item") ?? [],
    );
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
    let lastContactWillChange = "";
    let lastCoverWillChange = "";
    let lastStudioWillChange = "";
    let lastStudioTop = -1;
    let papersSettledHidden = false;
    let bookProgress = 0;
    let latestScatter = 0;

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
    if (studioFolders.length) {
      gsap.set(studioFolders, {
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
      maxWebDesignTop: 0,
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
      const certStart = section.offsetTop + viewportHeight;
      const maxWebDesignTop = Math.max(
        0,
        section.offsetTop + section.offsetHeight - viewportHeight,
      );
      layout = {
        viewportHeight,
        certStart,
        maxWebDesignTop,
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
        frameChrome.style.visibility = erase >= 1 ? "hidden" : "visible";
        gsap.set(frameChrome, {
          opacity: 1 - erase,
          scale: 1 - 0.08 * erase,
          force3D: true,
        });
      }

      const scatterStart = spreadStart + spreadRange;
      const scatterRange = Math.max(1, totalScrollDistance - scatterStart);
      const rawScatter = Math.min(
        1,
        Math.max(0, (scrollTop - certStart - scatterStart) / Math.max(1, scatterRange)),
      );
      const scatter = maxProgress >= 1 && rawSpread >= 1 ? power2In(rawScatter) : 0;
      if (gridStage) {
        gridStage.style.setProperty("--wall-opacity", `${(1 - scatter).toFixed(3)}`);
        gridStage.style.visibility = scatter >= 1 ? "hidden" : "visible";
        gridStage.style.pointerEvents = scatter > 0 ? "none" : "auto";
      }
      latestScatter = scatter;
      const { maxWebDesignTop, viewportHeight } = layout;

      if (webDesignSection && scatter < 1) {
        const showStudio = scatter > 0;
        const studioEnter = maxProgress >= 1 && rawSpread >= 1 ? power2Out(rawScatter) : 0;
        if (lastStudioTop !== maxWebDesignTop) {
          lastStudioTop = maxWebDesignTop;
          webDesignSection.style.top = `${maxWebDesignTop}px`;
        }
        const nextStudioWillChange = showStudio ? "transform, opacity" : "auto";
        if (lastStudioWillChange !== nextStudioWillChange) {
          lastStudioWillChange = nextStudioWillChange;
          webDesignSection.style.willChange = nextStudioWillChange;
        }
        const pinShift = showStudio ? scrollTop - maxWebDesignTop : 0;
        const riseShift =
          showStudio && !prefersReducedMotion ? (1 - studioEnter) * (viewportHeight * 0.25) : 0;
        webDesignSection.classList.remove("studio-in-view");
        webDesignSection.style.zIndex = showStudio ? "2" : "1";
        webDesignSection.style.opacity = showStudio ? `${studioEnter.toFixed(3)}` : "0";
        webDesignSection.style.visibility = showStudio ? "visible" : "hidden";
        webDesignSection.style.pointerEvents = scatter >= 0.75 ? "auto" : "none";
        webDesignSection.style.transform =
          pinShift !== 0 || riseShift !== 0
            ? `translate3d(0, ${(pinShift + riseShift).toFixed(1)}px, 0)`
            : "none";
        if (studioDimOverlay) studioDimOverlay.style.opacity = "0";
      }

      if (scatter < 1 && contactSection) {
        contactSection.classList.remove("contact-in-view");
        contactSection.style.opacity = "0";
        contactSection.style.visibility = "hidden";
        contactSection.style.pointerEvents = "none";
        if (lastContactWillChange !== "auto") {
          lastContactWillChange = "auto";
          contactSection.style.willChange = "auto";
        }
      } else if (scatter >= 1) {
        applyBookProgress(bookProgress);
      }

      if (prefersReducedMotion) {
        const ready = scatter >= 1;
        if (studioHeadingWrap) gsap.set(studioHeadingWrap, { autoAlpha: ready ? 1 : 0 });
        if (studioUnderlines) gsap.set(studioUnderlines, { autoAlpha: ready ? 1 : 0 });
        if (studioFolders.length) {
          gsap.set(studioFolders, {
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
        if (studioFolders.length) {
          studioTl.to(studioFolders, {
            autoAlpha: 1,
            duration: 0.6,
            ease: "power2.out",
            onStart: () => {
              studioFolders.forEach((el) => {
                el.style.pointerEvents = "auto";
              });
            },
            onReverseComplete: () => {
              studioFolders.forEach((el) => {
                el.style.pointerEvents = "none";
              });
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
      aboutElement.classList.toggle("is-offscreen", scrollTop >= certStart);

      if (scatter >= 1 && papersSettledHidden) return;
      if (scatter >= 1) {
        papersSettledHidden = true;
        papers.forEach((paper, index) => {
          if (lastWillChanges[index] !== "auto") {
            lastWillChanges[index] = "auto";
            paper.style.willChange = "auto";
          }
          gsap.set(paper, { autoAlpha: 0 });
        });
        return;
      }
      papersSettledHidden = false;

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

    const applyBookProgress = (rawBook: number) => {
      if (latestScatter < 1) return;
      const scrollTop = scrollContainer.scrollTop;
      const { maxWebDesignTop, viewportHeight } = layout;
      const book = power2InOut(Math.min(1, Math.max(0, rawBook)));

      if (webDesignSection) {
        const showStudio = prefersReducedMotion ? rawBook <= 0 : book < 1;
        if (lastStudioTop !== maxWebDesignTop) {
          lastStudioTop = maxWebDesignTop;
          webDesignSection.style.top = `${maxWebDesignTop}px`;
        }
        const nextStudioWillChange =
          !prefersReducedMotion && book > 0 && book < 1 ? "transform, opacity" : "auto";
        if (lastStudioWillChange !== nextStudioWillChange) {
          lastStudioWillChange = nextStudioWillChange;
          webDesignSection.style.willChange = nextStudioWillChange;
        }
        const pinShift =
          !prefersReducedMotion && book > 0 && book < 1 ? scrollTop - maxWebDesignTop : 0;
        webDesignSection.classList.toggle("studio-in-view", showStudio);
        webDesignSection.style.zIndex = showStudio ? "2" : "1";
        webDesignSection.style.opacity = showStudio ? "1" : "0";
        webDesignSection.style.visibility = showStudio ? "visible" : "hidden";
        webDesignSection.style.pointerEvents = book <= 0 ? "auto" : "none";
        webDesignSection.style.transform =
          pinShift !== 0 ? `translate3d(0, ${pinShift.toFixed(1)}px, 0)` : "none";
        if (studioDimOverlay) {
          studioDimOverlay.style.opacity =
            book > 0 && book < 1 && !prefersReducedMotion ? `${book.toFixed(3)}` : "0";
        }
      }

      if (contactSection) {
        const showContact = prefersReducedMotion ? rawBook > 0 : book > 0;
        contactSection.classList.toggle("contact-in-view", showContact);
        const isAnimating = !prefersReducedMotion && showContact && book < 1;
        const nextContactWillChange = isAnimating ? "transform, opacity" : "auto";
        if (lastContactWillChange !== nextContactWillChange) {
          lastContactWillChange = nextContactWillChange;
          contactSection.style.willChange = nextContactWillChange;
        }
        const pinnedBase =
          showContact && (scrollTop < maxWebDesignTop + viewportHeight || isAnimating)
            ? scrollTop - (maxWebDesignTop + viewportHeight)
            : 0;
        const riseOffset = isAnimating ? (1 - book) * (viewportHeight * 0.34) : 0;
        const contactOpacity = prefersReducedMotion
          ? showContact
            ? 1
            : 0
          : showContact
            ? Math.min(1, book * 4)
            : 0;
        contactSection.style.zIndex = "5";
        contactSection.style.opacity = `${contactOpacity.toFixed(3)}`;
        contactSection.style.visibility = showContact ? "visible" : "hidden";
        contactSection.style.pointerEvents =
          showContact && (prefersReducedMotion || book >= 0.85) ? "auto" : "none";
        contactSection.style.transformOrigin = "center bottom";
        contactSection.style.transform =
          pinnedBase !== 0 || riseOffset !== 0
            ? `translate3d(0, ${(pinnedBase + riseOffset).toFixed(1)}px, 0)`
            : "";

        if (contactBookCover) {
          const coverVisible = isAnimating && book < 0.85;
          const coverWillChange = coverVisible ? "transform, opacity" : "auto";
          if (lastCoverWillChange !== coverWillChange) {
            lastCoverWillChange = coverWillChange;
            contactBookCover.style.willChange = coverWillChange;
          }
          const coverTiltX = isAnimating ? 75 * (1 - book) : 0;
          const coverOpacity = isAnimating ? Math.max(0, 1 - book * 1.25) : 0;
          contactBookCover.style.opacity = `${coverOpacity.toFixed(3)}`;
          contactBookCover.style.visibility = coverVisible ? "visible" : "hidden";
          contactBookCover.style.transform = coverVisible
            ? `perspective(1200px) rotateX(${coverTiltX.toFixed(2)}deg)`
            : "none";
        }
        if (contactBookShadow) {
          const shadowOpacity = isAnimating ? Math.max(0, 1 - book * 1.15) : 0;
          contactBookShadow.style.opacity = `${shadowOpacity.toFixed(3)}`;
        }
      }
    };

    gsap.registerPlugin(ScrollTrigger);
    const bookTrigger = ScrollTrigger.create({
      scroller: scrollContainer,
      start: () => layout.maxWebDesignTop,
      end: () => layout.maxWebDesignTop + Math.max(1, layout.viewportHeight),
      scrub: prefersReducedMotion ? false : 0.6,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        bookProgress = self.progress;
        applyBookProgress(self.progress);
      },
    });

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
        ScrollTrigger.refresh();
      });
    };

    measureLayout();
    papers.forEach((paper, index) => {
      if (paper.complete) {
        void preparePaperTexture(paper, index);
      }
    });
    applyProgress();
    ScrollTrigger.refresh();
    scrollContainer.addEventListener("scroll", scheduleProgress, { passive: true });
    window.addEventListener("resize", handleResize);
    return () => {
      isDisposed = true;
      bookTrigger.kill();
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
      if (studioFolders.length) {
        gsap.killTweensOf(studioFolders);
        studioFolders.forEach((el) => {
          el.style.removeProperty("opacity");
          el.style.removeProperty("visibility");
          el.style.removeProperty("pointer-events");
        });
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

  useEffect(() => {
    const contactElement = contact.current;
    const scrollContainer = about.current?.parentElement as HTMLElement | null;
    if (!contactElement || !scrollContainer) return;

    const thankyouEl = contactElement.querySelector<HTMLElement>(".contact-thankyou");
    const badgeEl = contactElement.querySelector<HTMLElement>(".contact-badge");
    const signatureEl = contactElement.querySelector<SVGSVGElement>(".contact-signature");
    const signatureStrokes = Array.from(
      contactElement.querySelectorAll<SVGPathElement>(".contact-sig-stroke"),
    );
    const locationEl = contactElement.querySelector<HTMLElement>(".contact-location");
    const copyrightEl = contactElement.querySelector<HTMLElement>(".contact-copyright");
    const fadeNodes = [thankyouEl, badgeEl, locationEl, copyrightEl].filter(
      (node): node is HTMLElement => Boolean(node),
    );
    const revealItems = Array.from(
      contactElement.querySelectorAll<HTMLElement>(".contact-icon-link, .contact-resume-btn"),
    );
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const strokeLengths = signatureStrokes.map((stroke) =>
      typeof stroke.getTotalLength === "function" ? Math.max(1, stroke.getTotalLength()) : 120,
    );

    if (prefersReducedMotion) {
      gsap.set(fadeNodes, { autoAlpha: 1, y: 0 });
      if (signatureEl) gsap.set(signatureEl, { autoAlpha: 1 });
      signatureStrokes.forEach((stroke, idx) => {
        const len = strokeLengths[idx] ?? 120;
        stroke.style.strokeDasharray = `${len}`;
        stroke.style.strokeDashoffset = "0";
      });
      gsap.set(revealItems, { autoAlpha: 1, y: 0 });
      return;
    }

    gsap.set(fadeNodes, { autoAlpha: 0, y: 12 });
    if (signatureEl) {
      gsap.set(signatureEl, { autoAlpha: 1 });
    }
    signatureStrokes.forEach((stroke, idx) => {
      const len = strokeLengths[idx] ?? 120;
      stroke.style.strokeDasharray = `${len}`;
      stroke.style.strokeDashoffset = `${len}`;
    });
    gsap.set(revealItems, { autoAlpha: 0, y: 12 });

    let played = false;
    let checkRafId = 0;
    let contactTl: gsap.core.Timeline | null = null;
    const triggerContactReveal = () => {
      if (played) return;
      const vh = scrollContainer.clientHeight || window.innerHeight;
      const scrollTop = scrollContainer.scrollTop;
      const contactTop = contactElement.offsetTop;
      if (vh <= 0 || scrollTop <= 0 || contactTop <= 0) return;
      // Trigger only once the user has scrolled at least 55% onto the Contact page at the end
      if (scrollTop + vh - contactTop < vh * 0.55) return;

      played = true;
      scrollContainer.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);

      contactTl = gsap.timeline();
      if (thankyouEl) {
        contactTl.to(thankyouEl, { autoAlpha: 1, y: 0, duration: 0.7, ease: "power2.out" }, 0);
      }
      if (badgeEl) {
        contactTl.to(badgeEl, { autoAlpha: 1, y: 0, duration: 0.55, ease: "power2.out" }, 0.15);
      }
      if (signatureStrokes.length) {
        const totalLen = strokeLengths.reduce((sum, len) => sum + len, 0) || 1;
        const drawTl = gsap.timeline({ paused: true });
        signatureStrokes.forEach((stroke, idx) => {
          const len = strokeLengths[idx] ?? 120;
          drawTl.to(stroke, {
            strokeDashoffset: 0,
            duration: Math.max(0.05, 2.5 * (len / totalLen)),
            ease: "none",
          });
        });
        contactTl.to(
          drawTl,
          { progress: 1, duration: 2.5, ease: "power2.inOut" },
          0.3,
        );
      }
      if (locationEl) {
        contactTl.to(
          locationEl,
          { autoAlpha: 1, y: 0, duration: 0.55, ease: "power2.out" },
          0.55,
        );
      }
      if (revealItems.length) {
        contactTl.to(
          revealItems,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.12,
            ease: "power2.out",
            clearProps: "transform",
          },
          0.4,
        );
      }
      if (copyrightEl) {
        contactTl.to(copyrightEl, { autoAlpha: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.7);
      }
    };

    const scheduleCheck = () => {
      if (played || checkRafId !== 0) return;
      checkRafId = window.requestAnimationFrame(() => {
        checkRafId = 0;
        triggerContactReveal();
      });
    };

    scrollContainer.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck);
    return () => {
      if (checkRafId !== 0) window.cancelAnimationFrame(checkRafId);
      scrollContainer.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
      contactTl?.kill();
      gsap.killTweensOf(fadeNodes);
      if (signatureEl) {
        gsap.killTweensOf(signatureEl);
        signatureEl.style.removeProperty("opacity");
        signatureEl.style.removeProperty("visibility");
      }
      signatureStrokes.forEach((stroke) => {
        gsap.killTweensOf(stroke);
        stroke.style.removeProperty("stroke-dasharray");
        stroke.style.removeProperty("stroke-dashoffset");
      });
      gsap.killTweensOf(revealItems);
      [...fadeNodes, ...revealItems].forEach((node) => {
        node.style.removeProperty("opacity");
        node.style.removeProperty("visibility");
        node.style.removeProperty("transform");
      });
    };
  }, []);

  return (
    <>
    <section className="about-layout" ref={about} aria-label="About">
      <div className="about-content">
        <div className="about-light-bridge" aria-hidden="true">
          <span className="about-bridge-core" />
          <span className="about-bridge-track">
            <span className="about-bridge-runner">
              <span className="about-bridge-spot" />
            </span>
          </span>
        </div>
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
      <div className="studio-dim-overlay" aria-hidden="true" />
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
        <div className="web-design-items">
          <a
            className="web-design-item"
            href="https://web-design-dun-nu.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              className="web-design-border-svg"
              viewBox="0 0 360 220"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <rect
                className="web-design-border-light"
                x="1.5"
                y="1.5"
                width="357"
                height="217"
                rx="12.5"
                ry="12.5"
                pathLength="1000"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <span className="web-design-title">MH Decorators</span>
            <span className="web-design-type">Stage &amp; Flower Decorators (Web Design)</span>
          </a>
          <a
            className="web-design-item"
            href="https://juice-web-eta.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              className="web-design-border-svg"
              viewBox="0 0 360 220"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <rect
                className="web-design-border-light"
                x="1.5"
                y="1.5"
                width="357"
                height="217"
                rx="12.5"
                ry="12.5"
                pathLength="1000"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <span className="web-design-title">JUICE</span>
            <span className="web-design-type">WEB DESIGN</span>
          </a>
        </div>
      </div>
    </section>
    <section className="contact-section" ref={contact} aria-label="Contact">
      <div className="contact-book-shadow" aria-hidden="true" />
      <div className="contact-book-cover" aria-hidden="true" />
      <div className="contact-upper">
        <p className="contact-thankyou">Thank you for visiting</p>
        <div className="contact-badge">
          <span className="contact-badge-dot" aria-hidden="true" />
          <span>Open to internships and projects</span>
        </div>
        <svg
          className="contact-signature"
          viewBox="0 0 396 60"
          role="img"
          aria-label="S. Mohamed Harish"
        >
          <path
            className="contact-sig-stroke"
            d="M 35 19 C 30 12, 16 13, 15 21 C 14 29, 36 31, 35 40 C 34 48, 17 48, 12 42"
            fill="none"
            stroke="#F5EFDC"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="contact-sig-stroke"
            d="M 43 44 L 44 45"
            fill="none"
            stroke="#F5EFDC"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            className="contact-sig-stroke"
            d="M 63 45 C 65 32, 68 20, 71 15 C 74 26, 77 36, 80 41 C 83 32, 88 20, 92 15 C 94 27, 96 38, 99 45"
            fill="none"
            stroke="#F5EFDC"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="contact-sig-stroke"
            d="M 99 45 C 103 45, 105 31, 113 30 C 120 30, 120 45, 111 45 C 104 45, 105 33, 114 33 C 122 33, 129 19, 127 13 C 125 13, 123 31, 124 45 C 126 36, 132 30, 136 33 C 138 35, 136 45, 141 45 C 146 45, 143 32, 151 31 C 157 31, 156 45, 148 45 C 143 45, 154 34, 156 32 C 156 38, 156 45, 161 45 C 163 36, 167 30, 169 33 C 170 38, 169 45, 170 45 C 172 36, 176 30, 179 33 C 180 38, 179 45, 180 45 C 182 36, 186 30, 189 33 C 191 37, 190 45, 194 45 C 199 44, 206 38, 204 32 C 202 29, 196 34, 197 41 C 198 46, 206 45, 210 42 C 212 40, 211 31, 219 31 C 224 31, 223 45, 215 45 C 211 45, 224 26, 226 13 C 227 13, 223 36, 225 45 C 226 46, 229 45, 231 43"
            fill="none"
            stroke="#F5EFDC"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="contact-sig-stroke"
            d="M 251 15 C 249 26, 247 37, 245 46"
            fill="none"
            stroke="#F5EFDC"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
          <path
            className="contact-sig-stroke"
            d="M 271 15 C 269 27, 267 37, 265 46"
            fill="none"
            stroke="#F5EFDC"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            className="contact-sig-stroke"
            d="M 244 31 C 254 30, 265 29, 276 31"
            fill="none"
            stroke="#F5EFDC"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            className="contact-sig-stroke"
            d="M 290 33 C 283 30, 278 39, 282 44 C 286 47, 292 38, 293 33 C 293 39, 292 45, 297 45 C 300 39, 302 31, 305 32 C 308 33, 310 31, 311 35 C 311 39, 310 45, 315 45 C 318 39, 320 32, 321 32 C 321 37, 320 45, 325 45 C 329 40, 333 31, 336 32 C 338 33, 333 37, 338 41 C 340 44, 332 47, 330 44 C 345 36, 351 20, 349 14 C 347 14, 344 33, 346 45 C 349 36, 355 30, 359 33 C 361 36, 359 45, 364 45 C 369 45, 376 43, 384 41"
            fill="none"
            stroke="#F5EFDC"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="contact-sig-stroke"
            d="M 321 23 L 322 24"
            fill="none"
            stroke="#F5EFDC"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
        <p className="contact-location">Karur, Tamil Nadu</p>
      </div>
      <div className="contact-row-bar">
        <div className="contact-group contact-group-left">
          {CONTACT_LEFT.map((item) => (
            <a
              key={item.id}
              className="contact-icon-link"
              href={item.href}
              aria-label={item.label}
            >
              <img className="contact-icon-img" src={item.icon} alt="" aria-hidden="true" />
            </a>
          ))}
        </div>
        <a
          className="contact-resume-btn"
          href="/assets/resume/S_MOHAMED_HARISH_RESUME.pdf"
          download="S_MOHAMED_HARISH_RESUME.pdf"
        >
          RESUME
        </a>
        <div className="contact-group contact-group-right">
          {CONTACT_RIGHT.map((item) => (
            <a
              key={item.id}
              className="contact-icon-link"
              href={item.href}
              aria-label={item.label}
              target="_blank"
              rel="noopener noreferrer"
            >
              <img className="contact-icon-img" src={item.icon} alt="" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
      <p className="contact-copyright">© 2026 S. Mohamed Harish. All rights reserved.</p>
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
html,body,.portfolio-view,.view-about,.about-layout{scrollbar-width:none;-ms-overflow-style:none}
html::-webkit-scrollbar,body::-webkit-scrollbar,.portfolio-view::-webkit-scrollbar,.view-about::-webkit-scrollbar,.about-layout::-webkit-scrollbar{display:none}
.intro-root{position:fixed;inset:0;background:#050507;overflow:hidden;font-family:'Playfair Display',Georgia,serif}
.loader,.reveal{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;
  background:radial-gradient(circle at center, rgba(120,120,140,.12) 0%, rgba(5,5,7,0) 55%), #050507}
.reveal{opacity:0;overflow:visible;background:#000}
.mono-wrap{display:flex;flex-direction:column;align-items:center;gap:2rem}
.mono{position:relative;overflow:hidden;font-weight:900;font-size:clamp(5rem,22vw,14rem);line-height:1;letter-spacing:-.02em;
  background:linear-gradient(115deg,transparent 36%,rgba(255,255,255,.3) 50%,transparent 64%) -50% 0%/250% 100% no-repeat,linear-gradient(180deg,#F5F5F5 0%,#C9CED6 50%,#FFFFFF 88%,#E5E7EB 100%);
  -webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-stroke:1px #E5E7EB;paint-order:stroke fill;
  filter:drop-shadow(0 0 28px rgba(245,245,245,.36));will-change:transform;padding:0 .05em}
.shine{position:absolute;inset:0;width:40%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.55),transparent);mix-blend-mode:overlay}
.bar-wrap{width:min(220px,50vw);height:1px;background:rgba(255,255,255,.08)}
.bar{height:100%;background:linear-gradient(90deg,transparent,#d8dbe0,transparent);transform-origin:left;transform:scaleX(0)}
.reveal-svg{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:block;width:85vw;height:auto;max-height:90vh;overflow:visible}
.svg-m{visibility:hidden}
@media (max-width:640px){.svg-d{visibility:hidden}.svg-m{visibility:visible;width:92vw}}
.nm{font-family:'Anton',Impact,sans-serif;font-size:${FONT_SIZE}px;text-transform:uppercase;white-space:nowrap}
.stroke-text .nm{fill:none;stroke:#ff2d3d;stroke-width:2;stroke-dasharray:3000;stroke-dashoffset:3000}

.app-shell{position:absolute;inset:0;z-index:2;pointer-events:none;background:radial-gradient(ellipse at 76% -12%,rgba(212,175,55,.1),transparent 46%)}
.app-header{position:absolute;top:16px;right:16px;z-index:20;opacity:0;visibility:hidden;transform:translateY(-8px);transition:opacity .6s ease,transform .6s ease,visibility .6s;pointer-events:none}
.app-header.menu-ready{opacity:1;visibility:visible;transform:translateY(0);pointer-events:auto}
.mh-logo-btn{display:inline-flex;align-items:center;justify-content:center;width:64px;height:64px;padding:0;border:0;background:transparent;box-shadow:none;cursor:pointer;transition:transform .2s ease}
.mh-logo-btn:hover,.mh-logo-btn:focus-visible,.mh-logo-btn.is-open{transform:scale(1.05);outline:none}
.mh-logo-svg{display:block;width:64px;height:64px;overflow:visible}
.mh-logo-travel{stroke-dashoffset:0;animation:mh-logo-orbit 4s linear infinite}
.app-header:not(.menu-ready) .mh-logo-travel{animation-play-state:paused}
@keyframes mh-logo-orbit{0%{stroke-dashoffset:0}100%{stroke-dashoffset:-169.65}}
@media(prefers-reduced-motion:reduce){.mh-logo-travel{animation:none;display:none}}
.mh-dropdown{position:absolute;top:calc(100% + 10px);right:0;display:flex;flex-direction:column;gap:2px;min-width:176px;padding:8px;border:1px solid #F5EFDC;border-radius:12px;background:#0B1224;box-shadow:0 16px 36px rgba(0,0,0,.55);opacity:0;visibility:hidden;transform:translateY(-6px);transition:opacity .2s ease,transform .2s ease,visibility .2s;pointer-events:none}
.mh-dropdown.is-open{opacity:1;visibility:visible;transform:translateY(0);pointer-events:auto}
.mh-dropdown-item{display:block;width:100%;padding:9px 14px;border:0;border-radius:8px;background:transparent;color:#F5EFDC;font:400 16px/1.25 "Bebas Neue",Impact,sans-serif;letter-spacing:.08em;text-align:left;text-transform:uppercase;cursor:pointer;transition:color .18s ease,background-color .18s ease}
.mh-dropdown-item:hover,.mh-dropdown-item:focus-visible{color:#D4A545;background:rgba(212,165,69,.14);outline:none}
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
.about-copy{position:relative;box-sizing:border-box;min-width:0;margin-top:30px;padding:40px;border-radius:8px;background-color:#f8fafc;background-image:url("/notebook-paper.jpg");background-size:1024px 682px;background-position:center -15px;background-repeat:repeat-y;box-shadow:0 18px 44px rgba(0,0,0,.55);color:#1E293B;font-family:'Caveat',cursive;font-weight:500;text-transform:none}
.about-content{position:relative}
.about-photo-card,.about-copy{position:relative;z-index:1}
.about-light-bridge{position:absolute;top:228px;left:314px;z-index:0;width:calc(clamp(2rem,5vw,5rem) + 24px);height:40px;transform:translateY(-50%);pointer-events:none;color:#14B8A6;animation:about-bridge-color 8s linear infinite;-webkit-mask-image:linear-gradient(90deg,transparent 0%,#000 18%,#000 82%,transparent 100%);mask-image:linear-gradient(90deg,transparent 0%,#000 18%,#000 82%,transparent 100%)}
.about-bridge-core{position:absolute;top:50%;left:0;right:0;height:2px;transform:translateY(-50%);background:linear-gradient(90deg,transparent 0%,currentColor 16%,currentColor 84%,transparent 100%);box-shadow:0 0 12px 1px currentColor}
.about-bridge-track{position:absolute;top:50%;left:12px;right:12px;height:12px;transform:translateY(-50%)}
.about-bridge-runner{position:absolute;inset:0;will-change:transform;animation:about-bridge-shimmer 4s ease-in-out infinite alternate}
.about-bridge-spot{position:absolute;top:50%;left:0;width:28px;height:6px;border-radius:999px;transform:translate(-50%,-50%);background:radial-gradient(ellipse at center,rgba(255,255,255,.92) 0%,currentColor 45%,transparent 78%);box-shadow:0 0 12px 2px currentColor;filter:brightness(1.3)}
@keyframes about-bridge-color{0%,100%{color:#14B8A6}33.33%{color:#8B5CF6}66.67%{color:#F5D68A}}
@keyframes about-bridge-shimmer{0%{transform:translate3d(0%,0,0)}100%{transform:translate3d(100%,0,0)}}
.about-layout.is-offscreen .about-light-bridge,.about-layout.is-offscreen .about-bridge-runner{animation-play-state:paused}
@media(prefers-reduced-motion:reduce){.about-light-bridge,.about-bridge-runner{animation:none}.about-bridge-runner{transform:translate3d(50%,0,0)}}
.about-heading{margin:0 0 42.5px;color:#1E293B;-webkit-text-fill-color:#1E293B;font:600 32px/42.5px 'Caveat',cursive;text-transform:uppercase;-webkit-text-stroke:0;text-shadow:.5px .5px 0 rgba(0,0,0,.15);filter:none;mix-blend-mode:multiply}
.about-heading-letter,.about-type-char,.about-tagline-letter{opacity:0;visibility:hidden}
.about-cursor-marker{position:relative;display:inline-block;width:0;height:0;vertical-align:baseline;opacity:0;visibility:hidden}
.about-cursor-marker::after{position:absolute;bottom:-.05em;left:1px;width:2px;height:1em;background:#1E293B;content:"";animation:about-caret .8s steps(2,start) infinite}
@keyframes about-caret{50%{opacity:0}}
.about-tagline{align-self:center;width:100%;margin:0 auto;color:#f5efdc;-webkit-text-fill-color:#f5efdc;font:700 clamp(13px,5vw,48px)/1.2 "Bebas Neue",Impact,sans-serif;text-align:center;text-transform:uppercase;white-space:nowrap;-webkit-text-stroke:3px #2563eb;paint-order:stroke fill;text-shadow:none;filter:none}
.about-tagline-word,.about-word{display:inline-block;white-space:nowrap}
.about-tagline-letter{display:inline-block;white-space:pre}
.about-paragraphs{display:grid;gap:0}
.about-paragraph{margin:0;color:#1E293B;font:500 26px/42.5px 'Caveat',cursive;letter-spacing:.01em;text-transform:none;text-shadow:.5px .5px 0 rgba(0,0,0,.15);filter:none;mix-blend-mode:multiply}
.about-type-char{display:inline}
@media(max-width:760px){.about-layout{padding:calc(6rem - 10px) 1.25rem calc(2rem - 10px)}.about-content{grid-template-columns:minmax(0,326px);justify-content:center;gap:2.5rem;width:min(560px,100%)}.about-photo-card{justify-self:center}.about-copy{width:100%;padding:40px 24px}.about-light-bridge{display:none}}
@media(max-width:380px){.about-layout{padding-right:1rem;padding-left:1rem}.about-content{grid-template-columns:minmax(0,1fr)}.about-tagline{font-size:clamp(13px,4.8vw,44px)}}
.view-about{display:block;overflow-y:auto;overscroll-behavior:contain;perspective:1200px}
.about-layout{height:auto;min-height:100%;overflow-y:visible}
.cert-section{display:grid;place-items:center;width:100%;min-height:100vh;background:#0B1224}
.cert-frame-outer{box-sizing:content-box;width:fit-content;padding:24px;background:#C9A24A;border:2px solid #E8C27A}
.cert-frame-panel{position:relative;box-sizing:border-box;width:min(640px,calc(100vw - 80px));aspect-ratio:640/452;background:#FBF6EC;box-shadow:0 0 0 3px #7A5A22}
.cert-frame-panel::after{content:"";position:absolute;inset:12px;border:1px solid #C9A24A;pointer-events:none}
.cert-section{align-items:start;min-height:950vh;margin-top:-100vh;position:relative;z-index:2;background:transparent;overflow:clip;pointer-events:none}
.about-layout{position:sticky;top:0;z-index:1}
.cert-frame-outer{position:relative;width:min(640px,calc(100vw - 80px));aspect-ratio:640/452;background:transparent;border-color:transparent}
.cert-sticky-stage{position:sticky;top:0;display:grid;place-items:center;width:100vw;height:100vh;background:transparent;opacity:0;visibility:hidden;pointer-events:auto;clip-path:circle(0px at 50% 50%)}
.cert-sticky-stage::before{content:"";position:absolute;inset:0;z-index:0;background:#2B1B10;opacity:var(--wall-opacity,1);pointer-events:none}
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
.web-design-section{position:relative;z-index:2;box-sizing:border-box;display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-start;width:100%;min-height:60vh;padding:60px clamp(1.5rem,5vw,5rem) 2rem;background:#000000;color:#f5efdc;font-family:"Bebas Neue",Impact,sans-serif;text-transform:uppercase}
.studio-dim-overlay{position:absolute;inset:0;z-index:8;background:linear-gradient(180deg,rgba(0,0,0,.18) 0%,rgba(0,0,0,.45) 60%,rgba(0,0,0,.72) 100%);opacity:0;pointer-events:none}
.web-design-inner{position:relative;z-index:3;display:flex;flex-direction:column;align-items:flex-start;gap:2rem;width:min(1120px,100%);margin:0 auto;text-align:left}
.web-design-heading-wrap{width:fit-content;max-width:100%;opacity:0;visibility:hidden}
.web-design-heading{margin:0;color:#F5EFDC;-webkit-text-fill-color:#F5EFDC;-webkit-text-stroke:2px #2563EB;paint-order:stroke fill;font:700 clamp(36px,6vw,64px)/1.1 "Bebas Neue",Impact,sans-serif;letter-spacing:.03em}
.studio-heading-char{display:inline-block;opacity:0;visibility:hidden}
.studio-cursor-marker{position:relative;display:inline-block;width:0;height:0;vertical-align:baseline;opacity:0;visibility:hidden}
.studio-cursor-marker::after{position:absolute;bottom:-.05em;left:2px;width:3px;height:.95em;background:#2563EB;content:"";animation:about-caret .8s steps(2,start) infinite}
.web-design-underlines{display:flex;flex-direction:column;gap:3px;width:100%;margin-top:8px;opacity:0;visibility:hidden}
.web-design-line{display:block;width:100%;height:2px;border-radius:999px;background-color:#F97316;box-shadow:0 0 8px #F97316;animation:studio-underline-cycle 6s ease-in-out infinite;animation-play-state:paused}
.web-design-section.studio-in-view .web-design-line{animation-play-state:running}
@keyframes studio-underline-cycle{0%,100%{background-color:#F97316;box-shadow:0 0 8px #F97316}33%{background-color:#EF4444;box-shadow:0 0 8px #EF4444}66%{background-color:#22C55E;box-shadow:0 0 8px #22C55E}}
@media(prefers-reduced-motion:reduce){.web-design-line,.studio-cursor-marker::after{animation:none}}
.web-design-subtitle{position:absolute;inset:0;z-index:4;box-sizing:border-box;width:min(1120px,90vw);height:fit-content;margin:auto;padding:0;border:0;border-radius:0;background:transparent;box-shadow:none;text-shadow:none;filter:none;color:#93C5FD;font:400 clamp(38px,min(7.2vw,11vh),120px)/1.05 'Playfair Display',Georgia,serif;letter-spacing:normal;text-align:center;text-transform:uppercase;opacity:0;visibility:hidden;pointer-events:none}
.web-design-items{display:flex;flex-direction:column;align-items:flex-start;gap:24px;width:100%}
.web-design-item{position:relative;box-sizing:border-box;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.5rem;width:min(360px,100%);height:220px;margin:0;padding:1.5rem;border:3px solid var(--folder-border,#B91C1C);border-radius:14px;background:var(--folder-bg,#3B0D0D);color:#f5efdc;text-align:center;text-decoration:none;cursor:pointer;opacity:0;visibility:hidden;pointer-events:none;transition:border-color .2s ease,transform .2s ease}
.web-design-item:nth-child(5n+1){--folder-bg:#3B0D0D;--folder-border:#B91C1C;--folder-hover:#EF4444;--folder-light:#FF6B6B}
.web-design-item:nth-child(5n+2){--folder-bg:#0B1B3B;--folder-border:#1D4ED8;--folder-hover:#3B82F6;--folder-light:#60A5FA}
.web-design-item:nth-child(5n+3){--folder-bg:#0B3B36;--folder-border:#0F766E;--folder-hover:#14B8A6;--folder-light:#2DD4BF}
.web-design-item:nth-child(5n+4){--folder-bg:#2A0B3B;--folder-border:#7E22CE;--folder-hover:#A855F7;--folder-light:#C084FC}
.web-design-item:nth-child(5n+5){--folder-bg:#3B2A0B;--folder-border:#B45309;--folder-hover:#F59E0B;--folder-light:#FBBF24}
.web-design-item:hover,.web-design-item:focus-visible{border-color:var(--folder-hover,#EF4444);transform:translateY(-4px);outline:none}
.web-design-border-svg{position:absolute;inset:-3px;width:calc(100% + 6px);height:calc(100% + 6px);overflow:visible;pointer-events:none}
.web-design-border-light{fill:none;stroke:var(--folder-light,#FF6B6B);stroke-width:3;stroke-linecap:round;stroke-dasharray:54 946;stroke-dashoffset:0;filter:drop-shadow(0 0 4px var(--folder-hover,#EF4444));animation:studio-folder-orbit 4s linear infinite;animation-play-state:paused}
.web-design-section.studio-in-view .web-design-border-light{animation-play-state:running}
@keyframes studio-folder-orbit{0%{stroke-dashoffset:0}100%{stroke-dashoffset:-1000}}
@media(prefers-reduced-motion:reduce){.web-design-border-light{animation:none;display:none}}
.web-design-title{color:#f5efdc;font:700 28px/1.2 "Bebas Neue",Impact,sans-serif;letter-spacing:.04em}
.web-design-type{color:rgba(245,239,220,.75);font:700 14px/1.3 "Bebas Neue",Impact,sans-serif;letter-spacing:.06em}
.web-design-section{position:absolute;top:0;left:0;z-index:1;width:100%;height:100vh;min-height:100vh;opacity:0;visibility:hidden;pointer-events:none}
.web-design-word{display:inline-block;white-space:pre}
.web-design-letter{display:inline-block}
.contact-section{position:relative;z-index:3;box-sizing:border-box;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;width:100%;min-height:100vh;padding:2rem 10px 14px;border-bottom:2px solid rgba(245,239,220,.28);background:#000000;box-shadow:0 -18px 48px rgba(0,0,0,.65);color:#f5efdc;font-family:"Bebas Neue",Impact,sans-serif;transform-origin:center bottom;opacity:0;visibility:hidden;pointer-events:none}
.contact-book-shadow{position:absolute;inset:0;z-index:8;background:linear-gradient(180deg,rgba(0,0,0,.12) 0%,rgba(0,0,0,.45) 55%,rgba(0,0,0,.85) 100%);opacity:0;pointer-events:none}
.contact-book-cover{position:absolute;inset:0;z-index:9;border-top:2px solid rgba(245,239,220,.55);border-bottom:3px solid rgba(245,239,220,.4);background:linear-gradient(180deg,#0D1424 0%,#070B14 100%);box-shadow:0 -16px 40px rgba(0,0,0,.65);transform-origin:center bottom;backface-visibility:hidden;opacity:0;visibility:hidden;pointer-events:none}
.contact-upper{display:flex;flex-direction:column;align-items:center;gap:1.15rem;margin:auto 0;padding:0 1rem;text-align:center}
.contact-thankyou{margin:0;color:#F5EFDC;font:400 18px/1.4 'Playfair Display',Georgia,serif;letter-spacing:.02em;opacity:0;visibility:hidden}
.contact-badge{display:inline-flex;align-items:center;gap:.55rem;padding:.45rem 1rem;border:1px solid rgba(245,239,220,.28);border-radius:999px;background:rgba(245,239,220,.05);color:#F5EFDC;font:400 14px/1.2 'Playfair Display',Georgia,serif;opacity:0;visibility:hidden}
.contact-badge-dot{width:8px;height:8px;border-radius:50%;background:#22C55E;box-shadow:0 0 8px rgba(34,197,94,.8);animation:contact-dot-blink 1.2s ease-in-out infinite}
.contact-section:not(.contact-in-view) .contact-badge-dot{animation-play-state:paused}
@keyframes contact-dot-blink{0%,100%{opacity:1}50%{opacity:.25}}
@media(prefers-reduced-motion:reduce){.contact-badge-dot{animation:none}}
.contact-signature{display:block;width:min(440px,92vw);height:auto;margin:.25rem 0 0;overflow:visible;filter:drop-shadow(1px 1px 0 rgba(0,0,0,.3));opacity:0;visibility:hidden}
.contact-location{margin:0;color:rgba(245,239,220,.7);font:500 14px/1.3 'Playfair Display',Georgia,serif;font-variant:small-caps;letter-spacing:.12em;opacity:0;visibility:hidden}
.contact-row-bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:30px;width:100%;margin-bottom:60px}
.contact-group{display:flex;align-items:center;gap:14px}
.contact-icon-link{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;width:56px;height:56px;overflow:hidden;border:4px solid #F97316;border-radius:50%;background:#000000;text-decoration:none;cursor:pointer;opacity:0;visibility:hidden;transition:transform .2s ease,border-color .2s ease}
.contact-icon-link:hover,.contact-icon-link:focus-visible{border-color:#FB923C;transform:scale(1.08);outline:none}
.contact-icon-img{display:block;width:100%;height:100%;object-fit:cover;object-position:center}
.contact-resume-btn{box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:10px 28px;border:1px solid #F5EFDC;border-radius:8px;background:transparent;color:#F5EFDC;font:700 20px/1 "Bebas Neue",Impact,sans-serif;letter-spacing:.06em;text-transform:uppercase;text-decoration:none;cursor:pointer;opacity:0;visibility:hidden;transition:background-color .2s ease,color .2s ease,transform .2s ease}
.contact-resume-btn:hover,.contact-resume-btn:focus-visible{background:#F5EFDC;color:#000000;transform:scale(1.04);outline:none}
.contact-copyright{margin:0;color:rgba(245,239,220,.6);font:400 12px/1.3 'Playfair Display',Georgia,serif;text-align:center;opacity:0;visibility:hidden}
`;
