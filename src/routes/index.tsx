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
    scripts: [
      {
        type: "importmap",
        children: JSON.stringify({
          imports: { three: "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js" },
        }),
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

type Certificate = { id: string; title: string; description: string };
const CERTIFICATES: Certificate[] = [
  {
    id: "01",
    title: "Internship Certificate: Basics of Embedded Systems",
    description: "Completed a 15-day online internship in Embedded Systems and IoT. Hands-on project experience in microcontroller programming and sensor integration.",
  },
  {
    id: "02",
    title: "Internship Certificate: Embedded Systems & Product Development",
    description: "Completed an internship on embedded system design and product development. Worked on hardware and software integration for real-world applications.",
  },
  {
    id: "03",
    title: "Internship Certificate: Full-Stack Development",
    description: "Completed a full-stack web development internship. Built and deployed web applications using modern frontend and backend tools.",
  },
  {
    id: "04",
    title: "Certificate Title 04",
    description: "Awarded for successful completion of an online course. Demonstrates practical skills in the subject area.",
  },
  {
    id: "05",
    title: "Certificate Title 05",
    description: "Awarded for active participation and achievement in a technical programme. Recognises dedication to learning.",
  },
  {
    id: "06",
    title: "Certificate Title 06",
    description: "Awarded for successful completion of a skill-based course. Recognises practical knowledge gained through hands-on work.",
  },
  {
    id: "07",
    title: "Certificate Title 07",
    description: "Awarded for participation in a hackathon or technical event. Recognises teamwork and problem-solving.",
  },
  {
    id: "08",
    title: "Certificate Title 08",
    description: "Awarded for completing a certification course in a technical domain. Recognises consistent learning and skill development.",
  },
  {
    id: "09",
    title: "Certificate Title 09",
    description: "Awarded for successful completion of a training programme. Recognises commitment to professional growth.",
  },
  {
    id: "10",
    title: "Certificate Title 10",
    description: "Awarded for participation in a workshop or quiz competition. Recognises knowledge and enthusiasm in the subject.",
  },
];

type GalleryPose = { th: number; r: number; y: number; yaw: number; pitch: number };
type GalleryFrameInfo = { slot: number; side: "outer" | "inner"; theta: number };

interface GalleryVector3 {
  x: number;
  y: number;
  z: number;
  set(x: number, y: number, z: number): void;
}

interface GalleryObject3D {
  position: GalleryVector3;
  rotation: { x: number; y: number; z: number };
  userData: Record<string, unknown>;
  add(...objects: GalleryObject3D[]): void;
}

type GalleryMesh = GalleryObject3D;

interface GalleryScene extends GalleryObject3D {
  background: object | null;
  fog: object | null;
}

interface GalleryCamera extends GalleryObject3D {
  aspect: number;
  fov: number;
  lookAt(x: number, y: number, z: number): void;
  updateProjectionMatrix(): void;
}

interface GalleryResource {
  dispose(): void;
}

interface GalleryTexture extends GalleryResource {
  colorSpace: string;
  anisotropy: number;
  minFilter: number;
  magFilter: number;
  generateMipmaps: boolean;
  needsUpdate: boolean;
  image?: HTMLImageElement;
}

interface GalleryIntersection {
  object: GalleryObject3D;
}

interface GalleryRenderer {
  capabilities: { getMaxAnisotropy(): number };
  setPixelRatio(value: number): void;
  setSize(width: number, height: number, updateStyle?: boolean): void;
  render(scene: GalleryScene, camera: GalleryCamera): void;
  dispose(): void;
}

interface ThreeGalleryModule {
  readonly WebGLRenderer: new (options: {
    canvas: HTMLCanvasElement;
    antialias: boolean;
    alpha?: boolean;
  }) => GalleryRenderer;
  readonly Scene: new () => GalleryScene;
  readonly PerspectiveCamera: new (fov: number, aspect: number, near: number, far: number) => GalleryCamera;
  readonly Fog: new (color: string, near: number, far: number) => object;
  readonly Color: new (color: string) => object;
  readonly CylinderGeometry: new (
    radiusTop: number,
    radiusBottom: number,
    height: number,
    radialSegments: number,
    heightSegments: number,
    openEnded: boolean,
  ) => GalleryResource;
  readonly CircleGeometry: new (radius: number, segments: number) => GalleryResource;
  readonly PlaneGeometry: new (width: number, height: number) => GalleryResource;
  readonly BoxGeometry: new (width: number, height: number, depth: number) => GalleryResource;
  readonly MeshBasicMaterial: new (options: {
    color?: string;
    map?: GalleryTexture;
    side?: number;
    transparent?: boolean;
    depthWrite?: boolean;
  }) => GalleryResource;
  readonly MeshStandardMaterial: new (options: {
    map?: GalleryTexture;
    bumpMap?: GalleryTexture;
    bumpScale?: number;
    emissive?: string;
    emissiveMap?: GalleryTexture;
    emissiveIntensity?: number;
    roughness?: number;
    metalness?: number;
    side?: number;
  }) => GalleryResource;
  readonly Mesh: new (geometry: object, material: object) => GalleryMesh;
  readonly Group: new () => GalleryObject3D;
  readonly AmbientLight: new (color: string, intensity: number) => GalleryObject3D;
  readonly DirectionalLight: new (color: string, intensity: number) => GalleryObject3D;
  readonly CanvasTexture: new (canvas: HTMLCanvasElement) => GalleryTexture;
  readonly TextureLoader: new () => {
    load(
      url: string,
      onLoad: (texture: GalleryTexture) => void,
      onProgress?: (event: ProgressEvent) => void,
      onError?: (error: unknown) => void,
    ): GalleryTexture;
  };
  readonly Raycaster: new () => {
    setFromCamera(coords: { x: number; y: number }, camera: GalleryCamera): void;
    intersectObjects(objects: GalleryObject3D[]): GalleryIntersection[];
  };
  readonly FrontSide: number;
  readonly BackSide: number;
  readonly DoubleSide: number;
  readonly SRGBColorSpace: string;
  readonly NoColorSpace: string;
  readonly LinearFilter: number;
  readonly LinearMipmapLinearFilter: number;
}

const GALLERY_WALK_POSE: GalleryPose = { th: -0.3, r: 15.6, y: 1.92, yaw: 2.854, pitch: -0.12 };
const GALLERY_FRAME_STEP = (Math.PI * 2) / 10;
const frameSideForSlot = (slot: number): GalleryFrameInfo["side"] =>
  slot % 2 === 0 ? "outer" : "inner";

function Index() {
  const root = useRef<HTMLDivElement>(null);
  const reveal = useRef<HTMLElement>(null);
  const sectionView = useRef<HTMLDivElement>(null);
  const galleryPage = useRef<HTMLDivElement>(null);
  const menuTrack = useRef<HTMLDivElement>(null);
  const menuUnderline = useRef<HTMLSpanElement>(null);
  const transitionLocked = useRef(false);
  const firstView = useRef(true);
  const tabOpening = useRef(false);
  const [introComplete, setIntroComplete] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("home");
  const [displaySection, setDisplaySection] = useState<SectionId>("home");
  const [galleryOpen, setGalleryOpen] = useState(false);
  const galleryOpenRef = useRef(false);
  const galleryReturnSection = useRef<SectionId>("home");
  const galleryReturnDisplay = useRef<SectionId>("home");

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

  useEffect(() => {
    if (!galleryOpen) return;
    const gallery = galleryPage.current;
    if (!gallery) return;
    const timeline = gsap.timeline({
      onComplete: () => {
        transitionLocked.current = false;
      },
    });
    if (galleryReturnDisplay.current === "home" && reveal.current) {
      timeline.to(reveal.current, { yPercent: -100, duration: 1.2, ease: "power3.inOut" }, 0);
    } else if (sectionView.current) {
      timeline.to(sectionView.current, { yPercent: -100, duration: 1.2, ease: "power3.inOut" }, 0);
    }
    timeline.fromTo(gallery, { yPercent: 100 }, { yPercent: 0, duration: 1.2, ease: "power3.inOut" }, 0);
  }, [galleryOpen]);

  const openGallery = useCallback(() => {
    if (!introComplete || transitionLocked.current || galleryOpenRef.current) return;
    transitionLocked.current = true;
    galleryReturnSection.current = activeSection;
    galleryReturnDisplay.current = displaySection;
    galleryOpenRef.current = true;
    setActiveSection("projects");
    setGalleryOpen(true);
  }, [activeSection, displaySection, introComplete]);

  const closeGallery = useCallback(() => {
    if (!galleryOpenRef.current || transitionLocked.current) return;
    transitionLocked.current = true;
    const gallery = galleryPage.current;
    if (!gallery) {
      galleryOpenRef.current = false;
      setGalleryOpen(false);
      setActiveSection(galleryReturnSection.current);
      transitionLocked.current = false;
      return;
    }
    const timeline = gsap.timeline({
      onComplete: () => {
        galleryOpenRef.current = false;
        setGalleryOpen(false);
        setActiveSection(galleryReturnSection.current);
        transitionLocked.current = false;
      },
    });
    timeline.to(gallery, { yPercent: 100, duration: 1.2, ease: "power3.inOut" }, 0);
    if (galleryReturnDisplay.current === "home" && reveal.current) {
      timeline.to(reveal.current, { yPercent: 0, duration: 1.2, ease: "power3.inOut" }, 0);
    } else if (sectionView.current) {
      timeline.to(sectionView.current, { yPercent: 0, duration: 1.2, ease: "power3.inOut" }, 0);
    }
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
                  onClick={() => (item.id === "projects" ? openGallery() : selectSection(item.id))}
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
        <div
          ref={galleryPage}
          className={`gallery-page${galleryOpen ? " is-open" : ""}`}
          aria-hidden={!galleryOpen}
        >
          {galleryOpen && <GalleryCorridor onClose={closeGallery} />}
        </div>
      </div>
    </div>
  );
}

function GalleryCorridor({ onClose }: { onClose: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const onDoorClick = () => {};
  const stepFrameActions = useRef<{ previous: () => void; next: () => void; focus: (slot: number) => void }>({
    previous: () => {},
    next: () => {},
    focus: () => {},
  });
  const pendingCertificateFocus = useRef<number | null>(null);
  const frameFocusReady = useRef(false);
  const [focused, setFocused] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [listOpen, setListOpen] = useState(false);
  const listOpenRef = useRef(false);
  const [pendingListFocus, setPendingListFocus] = useState<number | null>(null);
  const [failedCertificateIds, setFailedCertificateIds] = useState<Set<string>>(() => new Set());
  const [loadError, setLoadError] = useState(false);

  const requestFrameFocus = (slot: number) => {
    if (frameFocusReady.current) {
      stepFrameActions.current.focus(slot);
    } else {
      pendingCertificateFocus.current = slot;
    }
  };
  const openListView = () => {
    setPendingListFocus(null);
    listOpenRef.current = true;
    setListOpen(true);
  };
  const closeListView = () => {
    listOpenRef.current = false;
    setListOpen(false);
  };
  const focusListCertificate = (slot: number) => {
    setPendingListFocus(slot);
    listOpenRef.current = false;
    setListOpen(false);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPendingListFocus(null);
      requestFrameFocus(slot);
    }
  };

  useEffect(() => {
    const container = root.current;
    const renderCanvas = canvas.current;
    if (!container || !renderCanvas) return;

    let active = true;
    let frameRequest = 0;
    let renderer: GalleryRenderer | null = null;
    let cleanupListeners = () => {};
    let resourcesReleased = false;
    const resources: Array<{ dispose(): void }> = [];
    const releaseResources = () => {
      if (resourcesReleased) return;
      resourcesReleased = true;
      resources.forEach((resource) => resource.dispose());
    };
    let cleanupScene = releaseResources;
    const moduleSpecifier = "three";

    const initialize = async () => {
      try {
        const THREE = (await import(/* @vite-ignore */ moduleSpecifier)) as ThreeGalleryModule;
        if (!active) return;

        const retain = <T extends GalleryResource>(resource: T): T => {
          resources.push(resource);
          return resource;
        };
        const scene = new THREE.Scene();
        scene.background = null;
        scene.fog = new THREE.Fog("#0A1024", 10, 46);
        const bounds = container.getBoundingClientRect();
        const width = Math.max(bounds.width, 1);
        const height = Math.max(bounds.height, 1);
        const camera = new THREE.PerspectiveCamera(
          width >= height ? 56 : 70,
          width / height,
          0.05,
          100,
        );
        renderer = new THREE.WebGLRenderer({ canvas: renderCanvas, antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(width, height, false);
        const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

        const textureFromCanvas = (
          draw: (context: CanvasRenderingContext2D, width: number, height: number) => void,
          canvasWidth = 256,
          canvasHeight = 256,
        ) => {
          const textureCanvas = document.createElement("canvas");
          textureCanvas.width = canvasWidth;
          textureCanvas.height = canvasHeight;
          const context = textureCanvas.getContext("2d");
          if (!context) throw new Error("Unable to create a gallery canvas texture.");
          draw(context, canvasWidth, canvasHeight);
          const texture = retain(new THREE.CanvasTexture(textureCanvas));
          texture.colorSpace = THREE.SRGBColorSpace;
          return texture;
        };
        const verticalGradientTexture = (stops: Array<{ offset: number; color: string }>) =>
          textureFromCanvas((context, textureWidth, textureHeight) => {
            const gradient = context.createLinearGradient(0, 0, 0, textureHeight);
            stops.forEach(({ offset, color }) => gradient.addColorStop(offset, color));
            context.fillStyle = gradient;
            context.fillRect(0, 0, textureWidth, textureHeight);
          }, 4, 256);

        const outerWallGeometry = retain(new THREE.CylinderGeometry(18, 18, 6.2, 128, 1, true));
        const outerWallMaterial = retain(
          new THREE.MeshBasicMaterial({
            map: verticalGradientTexture([
              { offset: 0, color: "#0B1530" },
              { offset: 0.5, color: "#16285A" },
              { offset: 1, color: "#0A1024" },
            ]),
            side: THREE.BackSide,
          }),
        );
        const outerWall = new THREE.Mesh(outerWallGeometry, outerWallMaterial);
        outerWall.position.set(0, 3.1, 0);
        scene.add(outerWall);

        const innerWallGeometry = retain(new THREE.CylinderGeometry(12.2, 12.2, 6.2, 128, 1, true));
        const innerWallMaterial = retain(
          new THREE.MeshBasicMaterial({
            map: verticalGradientTexture([
              { offset: 0, color: "#0B1530" },
              { offset: 0.5, color: "#16285A" },
              { offset: 1, color: "#0A1024" },
            ]),
            side: THREE.FrontSide,
          }),
        );
        const innerWall = new THREE.Mesh(innerWallGeometry, innerWallMaterial);
        innerWall.position.set(0, 3.1, 0);
        scene.add(innerWall);

        const floorTexture = textureFromCanvas((context, textureWidth, textureHeight) => {
          const gradient = context.createRadialGradient(
            textureWidth * 0.48,
            textureHeight * 0.46,
            0,
            textureWidth * 0.5,
            textureHeight * 0.5,
            textureWidth * 0.72,
          );
          gradient.addColorStop(0, "#4E8F4A");
          gradient.addColorStop(0.26, "#2F6B3A");
          gradient.addColorStop(0.62, "#1E4D2B");
          gradient.addColorStop(1, "#123020");
          context.fillStyle = gradient;
          context.fillRect(0, 0, textureWidth, textureHeight);
          const mossColors = ["#4E8F4A", "#2F6B3A", "#1E4D2B", "#123020"];
          for (let patch = 0; patch < 280; patch += 1) {
            const centerX = Math.random() * textureWidth;
            const centerY = Math.random() * textureHeight;
            const radiusX = 10 + Math.random() * 68;
            const radiusY = 8 + Math.random() * 50;
            const points = 7 + Math.floor(Math.random() * 7);
            context.save();
            context.filter = "blur(5px)";
            context.beginPath();
            for (let point = 0; point < points; point += 1) {
              const angle = (point / points) * Math.PI * 2;
              const radius = 0.68 + Math.random() * 0.48;
              const x = centerX + Math.cos(angle) * radiusX * radius;
              const y = centerY + Math.sin(angle) * radiusY * radius;
              if (point === 0) context.moveTo(x, y);
              else context.lineTo(x, y);
            }
            context.closePath();
            context.globalAlpha = 0.12 + Math.random() * 0.2;
            context.fillStyle =
              mossColors[Math.floor(Math.random() * mossColors.length)] ?? "#2F6B3A";
            context.fill();
            context.restore();
          }
          context.save();
          context.globalAlpha = 0.32;
          for (let tuft = 0; tuft < 16000; tuft += 1) {
            const x = Math.random() * textureWidth;
            const y = Math.random() * textureHeight;
            const height = 2 + Math.random() * 7;
            const lean = (Math.random() - 0.5) * 4;
            context.beginPath();
            context.moveTo(x, y);
            context.lineTo(x + lean, y - height);
            context.strokeStyle =
              mossColors[Math.floor(Math.random() * mossColors.length)] ?? "#2F6B3A";
            context.lineWidth = 0.6 + Math.random() * 1.4;
            context.stroke();
          }
          context.restore();
        }, 1024, 1024);
        const floorBumpTexture = textureFromCanvas((context, textureWidth, textureHeight) => {
          const noise = context.createImageData(textureWidth, textureHeight);
          for (let pixel = 0; pixel < noise.data.length; pixel += 4) {
            const value = 106 + Math.floor(Math.random() * 45);
            noise.data[pixel] = value;
            noise.data[pixel + 1] = value;
            noise.data[pixel + 2] = value;
            noise.data[pixel + 3] = 255;
          }
          context.putImageData(noise, 0, 0);
          for (let tuft = 0; tuft < 900; tuft += 1) {
            const x = Math.random() * textureWidth;
            const y = Math.random() * textureHeight;
            const radius = 2 + Math.random() * 8;
            const height = 176 + Math.floor(Math.random() * 48);
            const clump = context.createRadialGradient(x, y, 0, x, y, radius);
            clump.addColorStop(0, `rgb(${height},${height},${height})`);
            clump.addColorStop(1, "rgba(110,110,110,0)");
            context.fillStyle = clump;
            context.fillRect(x - radius, y - radius, radius * 2, radius * 2);
          }
        }, 512, 512);
        floorTexture.anisotropy = maxAnisotropy;
        floorTexture.minFilter = THREE.LinearMipmapLinearFilter;
        floorBumpTexture.colorSpace = THREE.NoColorSpace;
        floorBumpTexture.anisotropy = maxAnisotropy;
        floorBumpTexture.minFilter = THREE.LinearMipmapLinearFilter;
        const floorAmbientLight = new THREE.AmbientLight("#D9F2C7", 0.85);
        const floorDirectionalLight = new THREE.DirectionalLight("#E1F5C6", 1.1);
        floorDirectionalLight.position.set(-5, 8, 3);
        scene.add(floorAmbientLight, floorDirectionalLight);
        const floor = new THREE.Mesh(
          retain(new THREE.CircleGeometry(18, 128)),
          retain(
            new THREE.MeshStandardMaterial({
              map: floorTexture,
              bumpMap: floorBumpTexture,
              bumpScale: 0.16,
              emissive: "#FFFFFF",
              emissiveMap: floorTexture,
              emissiveIntensity: 0.42,
              roughness: 0.96,
              metalness: 0,
              side: THREE.DoubleSide,
            }),
          ),
        );
        floor.rotation.x = -Math.PI / 2;
        scene.add(floor);

        const ceiling = new THREE.Mesh(
          retain(new THREE.CircleGeometry(18, 128)),
          retain(new THREE.MeshBasicMaterial({ color: "#0B1530", side: THREE.BackSide })),
        );
        ceiling.rotation.x = -Math.PI / 2;
        ceiling.position.y = 6.2;
        scene.add(ceiling);

        const glowTexture = textureFromCanvas((context, textureWidth, textureHeight) => {
          const glow = context.createRadialGradient(
            textureWidth / 2,
            textureHeight * 0.18,
            2,
            textureWidth / 2,
            textureHeight * 0.2,
            textureHeight * 0.88,
          );
          glow.addColorStop(0, "rgba(255,206,130,1)");
          glow.addColorStop(0.7, "rgba(255,206,130,0.28)");
          glow.addColorStop(1, "rgba(255,206,130,0)");
          context.fillStyle = glow;
          context.fillRect(0, 0, textureWidth, textureHeight);
          context.globalCompositeOperation = "destination-in";
          const mask = context.createLinearGradient(0, 0, 0, textureHeight);
          mask.addColorStop(0, "rgba(255,255,255,0.3)");
          mask.addColorStop(0.48, "rgba(255,255,255,0.9)");
          mask.addColorStop(1, "rgba(255,255,255,0)");
          context.fillStyle = mask;
          context.fillRect(0, 0, textureWidth, textureHeight);
        }, 256, 256);
        const glowMaterial = retain(
          new THREE.MeshBasicMaterial({
            map: glowTexture,
            side: THREE.DoubleSide,
            transparent: true,
            depthWrite: false,
          }),
        );
        const shadowTexture = textureFromCanvas((context, textureWidth, textureHeight) => {
          const shadow = context.createRadialGradient(
            textureWidth / 2,
            textureHeight / 2,
            1,
            textureWidth / 2,
            textureHeight / 2,
            textureWidth / 2,
          );
          shadow.addColorStop(0, "rgba(0,0,0,0.45)");
          shadow.addColorStop(1, "rgba(0,0,0,0)");
          context.fillStyle = shadow;
          context.fillRect(0, 0, textureWidth, textureHeight);
        }, 256, 96);
        const shadowMaterial = retain(
          new THREE.MeshBasicMaterial({
            map: shadowTexture,
            side: THREE.DoubleSide,
            transparent: true,
            depthWrite: false,
          }),
        );

        const gateWoodTexture = textureFromCanvas((context, textureWidth, textureHeight) => {
          const wood = context.createLinearGradient(0, 0, textureWidth, 0);
          wood.addColorStop(0, "#171916");
          wood.addColorStop(0.22, "#30281D");
          wood.addColorStop(0.5, "#211C16");
          wood.addColorStop(0.76, "#362A1D");
          wood.addColorStop(1, "#171916");
          context.fillStyle = wood;
          context.fillRect(0, 0, textureWidth, textureHeight);
          for (let grain = 0; grain < 64; grain += 1) {
            const x = Math.random() * textureWidth;
            context.beginPath();
            context.moveTo(x, 0);
            context.bezierCurveTo(
              x + Math.random() * 26 - 13,
              textureHeight * 0.32,
              x + Math.random() * 26 - 13,
              textureHeight * 0.68,
              x + Math.random() * 26 - 13,
              textureHeight,
            );
            context.strokeStyle =
              Math.random() > 0.5 ? "rgba(137,105,66,0.24)" : "rgba(7,9,8,0.42)";
            context.lineWidth = 2 + Math.random() * 8;
            context.stroke();
          }
        }, 512, 1024);
        const gateFrameMaterial = retain(
          new THREE.MeshBasicMaterial({ color: "#C9A24A" }),
        );
        const gateGroup = new THREE.Group();
        const gateTheta = GALLERY_FRAME_STEP * 9.5;
        gateGroup.position.set(
          12.2 * Math.cos(gateTheta),
          1.4,
          12.2 * Math.sin(gateTheta),
        );
        gateGroup.rotation.y = Math.PI / 2 - gateTheta;
        const gateGlow = new THREE.Mesh(retain(new THREE.PlaneGeometry(2.8, 3.4)), glowMaterial);
        gateGlow.position.z = 0.025;
        const gateFrame = new THREE.Mesh(
          retain(new THREE.BoxGeometry(2.35, 2.95, 0.1)),
          gateFrameMaterial,
        );
        gateFrame.position.z = 0.06;
        const gateBacking = new THREE.Mesh(
          retain(new THREE.BoxGeometry(2.2, 2.8, 0.045)),
          retain(new THREE.MeshBasicMaterial({ color: "#191B18" })),
        );
        gateBacking.position.z = 0.12;
        const gatePlankGeometry = retain(new THREE.BoxGeometry(0.2, 2.72, 0.055));
        const gatePlankMaterial = retain(
          new THREE.MeshBasicMaterial({ map: gateWoodTexture }),
        );
        const gateObjects: GalleryObject3D[] = [gateFrame, gateBacking];
        gateGroup.add(gateGlow, gateFrame, gateBacking);
        for (let plank = 0; plank < 10; plank += 1) {
          const gatePlank = new THREE.Mesh(gatePlankGeometry, gatePlankMaterial);
          gatePlank.position.set(-1 + (plank * 2) / 9, 0, 0.17);
          gateObjects.push(gatePlank);
          gateGroup.add(gatePlank);
        }
        const gateIronMaterial = retain(
          new THREE.MeshBasicMaterial({ color: "#4A483F" }),
        );
        const gateIronGeometry = retain(new THREE.BoxGeometry(2.18, 0.085, 0.055));
        for (const y of [-0.88, 0.88]) {
          const crossbar = new THREE.Mesh(gateIronGeometry, gateIronMaterial);
          crossbar.position.set(0, y, 0.21);
          gateObjects.push(crossbar);
          gateGroup.add(crossbar);
        }
        const gateLatchMaterial = retain(
          new THREE.MeshBasicMaterial({ color: "#C9A24A" }),
        );
        const gateLatch = new THREE.Mesh(
          retain(new THREE.BoxGeometry(0.18, 0.12, 0.035)),
          gateLatchMaterial,
        );
        gateLatch.position.set(0.78, 0.02, 0.23);
        const gateHandle = new THREE.Mesh(
          retain(new THREE.BoxGeometry(0.12, 0.035, 0.035)),
          gateLatchMaterial,
        );
        gateHandle.position.set(0.78, -0.01, 0.27);
        gateObjects.push(gateLatch, gateHandle);
        gateGroup.add(gateLatch, gateHandle);
        scene.add(gateGroup);
        const gateTargets: GalleryObject3D[] = gateObjects;

        const frameGeometry = retain(new THREE.BoxGeometry(1.43, 1.9, 0.06));
        const frameMaterial = retain(new THREE.MeshBasicMaterial({ color: "#C9A24A" }));
        const lightGeometry = retain(new THREE.PlaneGeometry(1.75, 1.6));
        const shadowGeometry = retain(new THREE.PlaneGeometry(1.6, 0.28));
        const panelGeometry = retain(new THREE.PlaneGeometry(1.36, 1.83));
        const panelTextures = CERTIFICATES.map((certificate) => {
          const textureCanvas = document.createElement("canvas");
          textureCanvas.width = 2048;
          textureCanvas.height = 2752;
          const context = textureCanvas.getContext("2d");
          if (!context) throw new Error("Unable to create a certificate canvas texture.");
          context.fillStyle = "#0E1424";
          context.fillRect(0, 0, textureCanvas.width, textureCanvas.height);
          context.fillStyle = "#C9A24A";
          context.font = "770px Georgia, serif";
          context.textAlign = "center";
          context.textBaseline = "middle";
          context.fillText(certificate.id, textureCanvas.width / 2, textureCanvas.height / 2);
          const texture = retain(new THREE.CanvasTexture(textureCanvas));
          texture.colorSpace = THREE.SRGBColorSpace;
          texture.anisotropy = maxAnisotropy;
          texture.minFilter = THREE.LinearMipmapLinearFilter;
          texture.magFilter = THREE.LinearFilter;
          texture.generateMipmaps = true;
          return { canvas: textureCanvas, texture };
        });
        const textureLoader = new THREE.TextureLoader();
        CERTIFICATES.forEach((certificate, index) => {
          const panelTexture = panelTextures[index];
          if (!panelTexture) throw new Error(`Missing canvas texture for certificate ${certificate.id}.`);
          const sourceTexture = retain(
            textureLoader.load(
              `/assets/certificates/${certificate.id}.jpg`,
              (loadedTexture) => {
                if (!active) {
                  loadedTexture.dispose();
                  return;
                }
                const image = loadedTexture.image;
                if (image && image.naturalWidth > 0 && image.naturalHeight > 0) {
                  const longestNative = Math.max(image.naturalWidth, image.naturalHeight);
                  const minScale = Math.max(1, 2048 / longestNative);
                  const drawWidth = image.naturalWidth * minScale;
                  const drawHeight = image.naturalHeight * minScale;
                  const panelAspect = 1.36 / 1.83;
                  const canvasWidth = Math.max(2048, Math.ceil(Math.max(drawWidth, drawHeight * panelAspect)));
                  const canvasHeight = Math.max(2048, Math.ceil(canvasWidth / panelAspect));
                  panelTexture.canvas.width = canvasWidth;
                  panelTexture.canvas.height = canvasHeight;
                  const context = panelTexture.canvas.getContext("2d");
                  if (context) {
                    context.fillStyle = "#0E1424";
                    context.fillRect(0, 0, panelTexture.canvas.width, panelTexture.canvas.height);
                    const scale = Math.min(
                      panelTexture.canvas.width / image.naturalWidth,
                      panelTexture.canvas.height / image.naturalHeight,
                    );
                    const width = image.naturalWidth * scale;
                    const height = image.naturalHeight * scale;
                    context.drawImage(
                      image,
                      (panelTexture.canvas.width - width) / 2,
                      (panelTexture.canvas.height - height) / 2,
                      width,
                      height,
                    );
                    panelTexture.texture.minFilter = THREE.LinearMipmapLinearFilter;
                    panelTexture.texture.magFilter = THREE.LinearFilter;
                    panelTexture.texture.generateMipmaps = true;
                    panelTexture.texture.anisotropy = maxAnisotropy;
                    panelTexture.texture.needsUpdate = true;
                  }
                }
                loadedTexture.dispose();
              },
              undefined,
              (error) => {
                if (active) {
                  setFailedCertificateIds((current) => new Set(current).add(certificate.id));
                }
                console.warn(`Unable to load certificate image /assets/certificates/${certificate.id}.jpg.`, error);
              },
            ),
          );
          sourceTexture.colorSpace = THREE.SRGBColorSpace;
          sourceTexture.anisotropy = maxAnisotropy;
          sourceTexture.minFilter = THREE.LinearMipmapLinearFilter;
          sourceTexture.magFilter = THREE.LinearFilter;
          sourceTexture.generateMipmaps = true;
        });
        const framePanels: GalleryObject3D[] = [];
        for (let slot = 0; slot < 10; slot += 1) {
          const side = frameSideForSlot(slot);
          const theta = slot * GALLERY_FRAME_STEP;
          const radius = side === "outer" ? 17.98 : 12.22;
          const group = new THREE.Group();
          group.position.set(radius * Math.cos(theta), 1.95, radius * Math.sin(theta));
          group.rotation.y = side === "outer" ? -Math.PI / 2 - theta : Math.PI / 2 - theta;

          const light = new THREE.Mesh(lightGeometry, glowMaterial);
          light.position.set(0, 1.75, 0.04);
          const shadow = new THREE.Mesh(shadowGeometry, shadowMaterial);
          shadow.position.set(0, -1.02, 0.04);
          const frame = new THREE.Mesh(frameGeometry, frameMaterial);
          const panelTexture = panelTextures[slot];
          if (!panelTexture) throw new Error(`Missing canvas texture for certificate slot ${slot}.`);
          const panelMaterial = retain(
            new THREE.MeshBasicMaterial({
              map: panelTexture.texture,
              side: THREE.DoubleSide,
            }),
          );
          const panel = new THREE.Mesh(panelGeometry, panelMaterial);
          panel.position.z = 0.04;
          panel.userData["galleryFrame"] = { slot, side, theta } satisfies GalleryFrameInfo;
          framePanels.push(panel);
          group.add(light, shadow, frame, panel);
          scene.add(group);
        }

        const openingTheta = GALLERY_WALK_POSE.th + 0.16;
        const openingRadius = GALLERY_WALK_POSE.r - 0.35;
        const openingX = openingRadius * Math.cos(openingTheta);
        const openingZ = openingRadius * Math.sin(openingTheta);
        const cameraPose: GalleryPose = {
          ...GALLERY_WALK_POSE,
          th: openingTheta,
          r: openingRadius,
          yaw: Math.atan2(17.98 - openingX, openingZ) - openingTheta,
        };
        const minWalkTheta = GALLERY_WALK_POSE.th;
        const maxWalkTheta = gateTheta + GALLERY_WALK_POSE.th;
        const clampWalkTheta = (th: number) => Math.min(maxWalkTheta, Math.max(minWalkTheta, th));
        let targetTh = GALLERY_WALK_POSE.th;
        let focusedFrame: GalleryFrameInfo | null = null;
        let transition: {
          from: GalleryPose;
          to: GalleryPose;
          startedAt: number;
          duration: number;
          kind: "intro" | "pose";
        } | null = null;
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const raycaster = new THREE.Raycaster();
        let pointerDrag: {
          id: number;
          startX: number;
          startY: number;
          lastX: number;
          lastY: number;
          dragged: boolean;
        } | null = null;
        let lastFrameTime = performance.now();

        const interpolate = (from: GalleryPose, to: GalleryPose, amount: number): GalleryPose => ({
          th: from.th + (to.th - from.th) * amount,
          r: from.r + (to.r - from.r) * amount,
          y: from.y + (to.y - from.y) * amount,
          yaw: from.yaw + (to.yaw - from.yaw) * amount,
          pitch: from.pitch + (to.pitch - from.pitch) * amount,
        });
        const beginTransition = (to: GalleryPose, duration: number, kind: "intro" | "pose") => {
          if (reducedMotion) {
            Object.assign(cameraPose, to);
            transition = null;
            return;
          }
          transition = {
            from: { ...cameraPose },
            to: { ...to },
            startedAt: performance.now(),
            duration,
            kind,
          };
        };
        const returnToWalk = () => {
          if (!focusedFrame) return;
          const theta = focusedFrame.theta;
          focusedFrame = null;
          targetTh = theta;
          setFocused(false);
          setSelectedCertificate(null);
          beginTransition({ ...GALLERY_WALK_POSE, th: theta }, 0.95, "pose");
        };
        const focusFrame = (frame: GalleryFrameInfo) => {
          const theta =
            frame.theta + Math.round((cameraPose.th - frame.theta) / (Math.PI * 2)) * (Math.PI * 2);
          focusedFrame = { ...frame, theta };
          setFocused(true);
          if (reducedMotion) setSelectedCertificate(CERTIFICATES[frame.slot] ?? null);
          beginTransition(
            {
              th: theta,
              r: frame.side === "outer" ? 18 - 4.26 : 12.2 + 4.26,
              y: 1.95 - 0.52,
              yaw: frame.side === "outer" ? Math.PI / 2 : -Math.PI / 2,
              pitch: 0,
            },
            0.95,
            "pose",
          );
        };
        const stepFrames = (direction: -1 | 1) => {
          const angle = focusedFrame?.theta ?? targetTh;
          const nextSlot = Math.min(
            CERTIFICATES.length - 1,
            Math.max(0, Math.round(angle / GALLERY_FRAME_STEP) + direction),
          );
          const nextTheta = clampWalkTheta(nextSlot * GALLERY_FRAME_STEP);
          targetTh = nextTheta;
          if (focusedFrame) {
            focusedFrame = null;
            setFocused(false);
            setSelectedCertificate(null);
            beginTransition({ ...GALLERY_WALK_POSE, th: nextTheta }, 0.95, "pose");
          }
        };
        stepFrameActions.current = {
          previous: () => stepFrames(-1),
          next: () => stepFrames(1),
          focus: (slot) =>
            focusFrame({
              slot,
              side: frameSideForSlot(slot),
              theta: slot * GALLERY_FRAME_STEP,
            }),
        };
        frameFocusReady.current = true;
        const resize = () => {
          const rect = container.getBoundingClientRect();
          const nextWidth = Math.max(rect.width, 1);
          const nextHeight = Math.max(rect.height, 1);
          camera.aspect = nextWidth / nextHeight;
          camera.fov = nextWidth >= nextHeight ? 56 : 70;
          camera.updateProjectionMatrix();
          renderer?.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
          renderer?.setSize(nextWidth, nextHeight, false);
        };
        const frameAt = (clientX: number, clientY: number): GalleryFrameInfo | null => {
          const rect = renderCanvas.getBoundingClientRect();
          const pointer = {
            x: ((clientX - rect.left) / rect.width) * 2 - 1,
            y: -((clientY - rect.top) / rect.height) * 2 + 1,
          };
          raycaster.setFromCamera(pointer, camera);
          const intersection = raycaster.intersectObjects(framePanels)[0];
          const metadata = intersection?.object.userData["galleryFrame"];
          return isGalleryFrameInfo(metadata) ? metadata : null;
        };
        const gateAt = (clientX: number, clientY: number): boolean => {
          const rect = renderCanvas.getBoundingClientRect();
          const pointer = {
            x: ((clientX - rect.left) / rect.width) * 2 - 1,
            y: -((clientY - rect.top) / rect.height) * 2 + 1,
          };
          raycaster.setFromCamera(pointer, camera);
          return raycaster.intersectObjects(gateTargets).length > 0;
        };
        const onWheel = (event: WheelEvent) => {
          event.preventDefault();
          if (focusedFrame) {
            returnToWalk();
            return;
          }
          const lineMultiplier = event.deltaMode === 1 ? 33 : 1;
          targetTh = clampWalkTheta(targetTh + event.deltaY * lineMultiplier * 0.0016);
        };
        const onPointerDown = (event: globalThis.PointerEvent) => {
          if (event.button !== 0) return;
          pointerDrag = {
            id: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            lastX: event.clientX,
            lastY: event.clientY,
            dragged: false,
          };
          renderCanvas.setPointerCapture(event.pointerId);
        };
        const onPointerMove = (event: globalThis.PointerEvent) => {
          if (!pointerDrag || pointerDrag.id !== event.pointerId) return;
          const dx = event.clientX - pointerDrag.lastX;
          const dy = event.clientY - pointerDrag.lastY;
          pointerDrag.lastX = event.clientX;
          pointerDrag.lastY = event.clientY;
          if (!pointerDrag.dragged && Math.hypot(event.clientX - pointerDrag.startX, event.clientY - pointerDrag.startY) > 6) {
            pointerDrag.dragged = true;
          }
          if (!pointerDrag.dragged) return;
          if (focusedFrame) returnToWalk();
          targetTh = clampWalkTheta(targetTh + (Math.abs(dx) >= Math.abs(dy) ? dx : dy) * 0.0022);
        };
        const onPointerUp = (event: globalThis.PointerEvent) => {
          if (!pointerDrag || pointerDrag.id !== event.pointerId) return;
          const wasDragged = pointerDrag.dragged;
          pointerDrag = null;
          if (wasDragged) {
            if (focusedFrame) returnToWalk();
            return;
          }
          if (gateAt(event.clientX, event.clientY)) {
            onDoorClick();
            return;
          }
          const frame = frameAt(event.clientX, event.clientY);
          if (!frame) {
            returnToWalk();
          } else if (focusedFrame?.slot === frame.slot && focusedFrame.side === frame.side) {
            returnToWalk();
          } else {
            focusFrame(frame);
          }
        };
        const onPointerCancel = () => {
          pointerDrag = null;
          if (focusedFrame) returnToWalk();
        };
        const onKeyDown = (event: KeyboardEvent) => {
          if (event.key === "Escape") {
            if (listOpenRef.current) {
              event.preventDefault();
              listOpenRef.current = false;
              setListOpen(false);
              return;
            }
            returnToWalk();
          } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            stepFrames(-1);
          } else if (event.key === "ArrowRight") {
            event.preventDefault();
            stepFrames(1);
          }
        };
        const drawFrame = (now: number) => {
          const deltaTime = Math.min((now - lastFrameTime) / 1000, 0.1);
          lastFrameTime = now;
          if (transition) {
            const progress = Math.min((now - transition.startedAt) / (transition.duration * 1000), 1);
            if (progress === 1) {
              Object.assign(cameraPose, transition.to);
              transition = null;
              if (!reducedMotion) {
                setSelectedCertificate(
                  focusedFrame ? CERTIFICATES[focusedFrame.slot] ?? null : null,
                );
              }
            } else if (transition.kind === "intro") {
              Object.assign(cameraPose, interpolate(transition.from, transition.to, 1 - 2 ** (-10 * progress)));
            } else {
              const thEase = 1 - (1 - progress) ** 4;
              const yawEase = 1 - (1 - progress) ** 2;
              const otherEase = 1 - (1 - progress) ** 3;
              cameraPose.th = transition.from.th + (transition.to.th - transition.from.th) * thEase;
              cameraPose.yaw = transition.from.yaw + (transition.to.yaw - transition.from.yaw) * yawEase;
              cameraPose.r = transition.from.r + (transition.to.r - transition.from.r) * otherEase;
              cameraPose.y = transition.from.y + (transition.to.y - transition.from.y) * otherEase;
              cameraPose.pitch =
                transition.from.pitch + (transition.to.pitch - transition.from.pitch) * otherEase;
            }
          } else if (!focusedFrame) {
            cameraPose.th += (targetTh - cameraPose.th) * (1 - Math.exp(-deltaTime / 0.36));
          }
          const heading = cameraPose.th + cameraPose.yaw;
          const pitchScale = Math.cos(cameraPose.pitch);
          const cameraX = cameraPose.r * Math.cos(cameraPose.th);
          const cameraZ = cameraPose.r * Math.sin(cameraPose.th);
          camera.position.set(cameraX, cameraPose.y, cameraZ);
          camera.lookAt(
            cameraX + Math.sin(heading) * pitchScale,
            cameraPose.y + Math.sin(cameraPose.pitch),
            cameraZ - Math.cos(heading) * pitchScale,
          );
          renderer?.render(scene, camera);
          frameRequest = window.requestAnimationFrame(drawFrame);
        };

        container.addEventListener("wheel", onWheel, { passive: false });
        renderCanvas.addEventListener("pointerdown", onPointerDown);
        renderCanvas.addEventListener("pointermove", onPointerMove);
        renderCanvas.addEventListener("pointerup", onPointerUp);
        renderCanvas.addEventListener("pointercancel", onPointerCancel);
        window.addEventListener("keydown", onKeyDown);
        window.addEventListener("resize", resize);
        cleanupListeners = () => {
          container.removeEventListener("wheel", onWheel);
          renderCanvas.removeEventListener("pointerdown", onPointerDown);
          renderCanvas.removeEventListener("pointermove", onPointerMove);
          renderCanvas.removeEventListener("pointerup", onPointerUp);
          renderCanvas.removeEventListener("pointercancel", onPointerCancel);
          window.removeEventListener("keydown", onKeyDown);
          window.removeEventListener("resize", resize);
        };
        cleanupScene = () => {
          cleanupListeners();
          releaseResources();
          frameFocusReady.current = false;
          stepFrameActions.current = { previous: () => {}, next: () => {}, focus: () => {} };
        };
        resize();
        beginTransition(GALLERY_WALK_POSE, 1.4, "intro");
        if (pendingCertificateFocus.current !== null) {
          const slot = pendingCertificateFocus.current;
          pendingCertificateFocus.current = null;
          focusFrame({ slot, side: frameSideForSlot(slot), theta: slot * GALLERY_FRAME_STEP });
        }
        frameRequest = window.requestAnimationFrame(drawFrame);
      } catch (error) {
        if (active) {
          cleanupScene();
          renderer?.dispose();
          renderer = null;
          console.error("Unable to initialize the 3D gallery corridor.", error);
          setLoadError(true);
        }
      }
    };

    void initialize();
    return () => {
      active = false;
      window.cancelAnimationFrame(frameRequest);
      cleanupScene();
      renderer?.dispose();
    };
  }, []);

  return (
    <section
      ref={root}
      className={`gallery-corridor${listOpen ? " is-list-open" : ""}`}
      aria-label="3D gallery corridor"
    >
      <canvas ref={canvas} className="gallery-canvas" aria-label="Interactive gallery corridor" />
      <button className="gallery-back" type="button" onClick={onClose}>BACK</button>
      <div className="gallery-hints" aria-live="polite">
        {focused ? (
          <>
            <span>Click the frame to go back</span>
            <span>Esc to step back</span>
          </>
        ) : (
          <>
            <span>Scroll or drag to walk round</span>
            <span>Click a frame to look closer</span>
          </>
        )}
      </div>
      <article
        className={`gallery-certificate-card${selectedCertificate ? " is-visible" : ""}`}
        aria-hidden={!selectedCertificate}
      >
        <h2>{selectedCertificate?.title ?? ""}</h2>
        <p>{selectedCertificate?.description ?? ""}</p>
      </article>
      <div
        className={`gallery-list-overlay${listOpen ? " is-visible" : ""}`}
        aria-hidden={!listOpen}
        inert={!listOpen}
        onTransitionEnd={(event) => {
          if (event.target !== event.currentTarget || event.propertyName !== "opacity") return;
          if (listOpen || pendingListFocus === null) return;
          const slot = pendingListFocus;
          setPendingListFocus(null);
          requestFrameFocus(slot);
        }}
      >
        <div className="gallery-list-content">
          <h1>CERTIFICATES</h1>
          <div className="gallery-list-grid">
            {CERTIFICATES.map((certificate, slot) => (
              <button
                className="gallery-list-card"
                key={certificate.id}
                type="button"
                onClick={() => focusListCertificate(slot)}
              >
                <span className="gallery-list-image">
                  {failedCertificateIds.has(certificate.id) ? (
                    <span className="gallery-list-placeholder">{certificate.id}</span>
                  ) : (
                    <img
                      src={`/assets/certificates/${certificate.id}.jpg`}
                      alt={certificate.title}
                      onError={() => {
                        setFailedCertificateIds((current) => new Set(current).add(certificate.id));
                        console.warn(`Unable to show certificate image /assets/certificates/${certificate.id}.jpg.`);
                      }}
                    />
                  )}
                </span>
                <span className="gallery-list-title">{certificate.title}</span>
                <span className="gallery-list-description">{certificate.description}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="gallery-view-toggle" role="group" aria-label="Gallery view">
        <button type="button" aria-pressed={!listOpen} onClick={closeListView}>GALLERY</button>
        <button type="button" aria-pressed={listOpen} onClick={openListView}>LIST</button>
      </div>
      <div className="gallery-arrows" aria-label="Gallery navigation">
        <button type="button" aria-label="Previous frame" onClick={() => stepFrameActions.current.previous()}>←</button>
        <button type="button" aria-label="Next frame" onClick={() => stepFrameActions.current.next()}>→</button>
      </div>
      {loadError && <p className="gallery-load-error" role="alert">Gallery could not be loaded.</p>}
    </section>
  );
}

function isGalleryFrameInfo(value: unknown): value is GalleryFrameInfo {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record["slot"] === "number" &&
    typeof record["theta"] === "number" &&
    (record["side"] === "outer" || record["side"] === "inner")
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
.gallery-page{position:absolute;inset:0;z-index:6;visibility:hidden;pointer-events:none}
.gallery-page.is-open{visibility:visible;pointer-events:auto}
.gallery-corridor{position:absolute;inset:0;overflow:hidden;background:radial-gradient(ellipse at center,rgba(90,80,200,.25) 0%,rgba(90,80,200,.12) 36%,rgba(90,80,200,0) 72%),linear-gradient(180deg,#0B1530 0%,#16285A 50%,#0A1024 100%);color:#f5efdc;font-family:"Bebas Neue",Impact,sans-serif;touch-action:none;user-select:none}
.gallery-canvas{position:absolute;inset:0;display:block;width:100%;height:100%;cursor:grab;touch-action:none}
.gallery-canvas:active{cursor:grabbing}
.gallery-back{position:absolute;top:clamp(1rem,3vw,2rem);left:clamp(1rem,3vw,2rem);z-index:2;padding:.65rem 1rem;border:1px solid rgba(201,162,74,.72);border-radius:999px;background:rgba(14,20,36,.78);color:#C9A24A;font:700 .85rem/1 "Bebas Neue",Impact,sans-serif;letter-spacing:.16em;cursor:pointer}
.gallery-corridor.is-list-open .gallery-back{z-index:6}
.gallery-hints{position:absolute;right:clamp(1rem,3vw,2rem);bottom:clamp(1.25rem,3vw,2rem);z-index:2;display:grid;gap:.45rem;color:rgba(245,239,220,.76);font:500 .72rem/1.3 "Bebas Neue",Impact,sans-serif;letter-spacing:.12em;text-align:right;text-transform:uppercase;pointer-events:none}
.gallery-certificate-card{position:absolute;left:clamp(1rem,3vw,2rem);bottom:clamp(6.5rem,10vh,7.5rem);z-index:2;box-sizing:border-box;width:min(360px,42vw);padding:1rem 1.15rem;border:1px solid rgba(201,162,74,.42);border-radius:8px;background:rgba(14,20,36,.9);opacity:0;transform:translateY(8px);transition:opacity .3s ease,transform .3s ease;pointer-events:none}
.gallery-certificate-card.is-visible{opacity:1;transform:translateY(0)}
.gallery-certificate-card h2{margin:0 0 .35rem;color:#F6EEDC;font:700 20px/1.25 "Playfair Display",Georgia,serif}
.gallery-certificate-card p{display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:2;margin:0;color:rgba(246,238,220,.75);font:400 14px/1.35 "Playfair Display",Georgia,serif}
.gallery-list-overlay{position:absolute;inset:0;z-index:4;box-sizing:border-box;display:flex;flex-direction:column;overflow:hidden;padding:clamp(5.5rem,10vh,7rem) clamp(1.5rem,5vw,5rem) 9rem;background:#15203A;color:#F6EEDC;opacity:0;visibility:hidden;pointer-events:none;touch-action:pan-y;user-select:text;transition:opacity .3s ease,visibility 0s linear .3s}
.gallery-list-overlay.is-visible{opacity:1;visibility:visible;pointer-events:auto;transition:opacity .3s ease,visibility 0s}
.gallery-list-content{flex:1;min-height:0;overflow-y:auto;box-sizing:border-box;width:min(1180px,100%);margin:0 auto;padding-bottom:1rem}
.gallery-list-content h1{margin:0 0 2rem;color:#F6EEDC;font:700 36px/1.2 "Playfair Display",Georgia,serif}
.gallery-list-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:32px}
.gallery-list-card{display:flex;flex-direction:column;align-items:stretch;min-width:0;padding:0;border:0;background:transparent;color:inherit;text-align:left;cursor:pointer;transition:transform .3s ease}
.gallery-list-card:hover,.gallery-list-card:focus-visible{transform:translateY(-4px)}
.gallery-list-card:focus-visible{outline:1px solid #C9A24A;outline-offset:5px}
.gallery-list-image{display:grid;place-items:center;overflow:hidden;width:100%;aspect-ratio:4/3;border:1px solid #C9A24A;border-radius:8px;background:#0E1424}
.gallery-list-image img{display:block;width:100%;height:100%;object-fit:contain}
.gallery-list-placeholder{color:#C9A24A;font:400 64px/1 "Playfair Display",Georgia,serif}
.gallery-list-title{margin-top:1rem;color:#F6EEDC;font:700 16px/1.35 "Playfair Display",Georgia,serif}
.gallery-list-description{display:-webkit-box;overflow:hidden;-webkit-box-orient:vertical;-webkit-line-clamp:2;margin-top:.3rem;color:rgba(246,238,220,.75);font:400 14px/1.35 "Playfair Display",Georgia,serif}
.gallery-view-toggle{position:absolute;right:clamp(1rem,3vw,2rem);bottom:6rem;z-index:7;display:flex;gap:2px;padding:3px;border:1px solid rgba(246,238,220,.35);border-radius:999px;background:rgba(14,20,36,.94)}
.gallery-view-toggle button{padding:.55rem .75rem;border:0;border-radius:999px;background:transparent;color:#F6EEDC;font:400 11px/1 monospace;letter-spacing:.12em;text-transform:uppercase;cursor:pointer}
.gallery-view-toggle button[aria-pressed="true"]{background:#F6EEDC;color:#14213D}
.gallery-arrows{position:absolute;bottom:1.5rem;left:50%;z-index:2;display:flex;gap:.65rem;transform:translateX(-50%)}
.gallery-arrows button{display:grid;place-items:center;width:2.65rem;height:2.65rem;border:1px solid rgba(201,162,74,.55);border-radius:50%;background:rgba(14,20,36,.78);color:#C9A24A;font:400 1.4rem/1 "Bebas Neue",Impact,sans-serif;cursor:pointer}
.gallery-back:hover,.gallery-arrows button:hover{background:rgba(201,162,74,.18)}
.gallery-load-error{position:absolute;top:50%;left:50%;z-index:3;margin:0;padding:1rem 1.5rem;border:1px solid rgba(201,162,74,.5);border-radius:8px;background:#0E1424;color:#f5efdc;font:500 .9rem/1.4 "Bebas Neue",Impact,sans-serif;letter-spacing:.08em;transform:translate(-50%,-50%)}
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
@media(max-width:900px){.gallery-list-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:600px){.gallery-hints{right:1rem;bottom:8rem}.gallery-arrows{bottom:1.2rem}.gallery-view-toggle{right:1rem;bottom:1rem}.gallery-list-overlay{padding:5.5rem 1.25rem 5rem}.gallery-list-grid{grid-template-columns:minmax(0,1fr)}}
@media(prefers-reduced-motion:reduce){.gallery-certificate-card,.gallery-list-overlay,.gallery-list-card{transition:none}}
`;
