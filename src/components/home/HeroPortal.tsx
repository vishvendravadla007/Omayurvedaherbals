"use client";

import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import {
  Component,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { BotanicalBranch, LeafGlyph } from "@/components/brand/Botanical";
import { homeContent } from "@/content/home";

const BotanicalWorld = dynamic(
  () => import("@/components/three/BotanicalWorld"),
  { ssr: false },
);

class SceneErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    if (process.env.NODE_ENV !== "production") {
      console.warn("The 3D botanical study could not start.", error);
    }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function RoundSeal() {
  return (
    <div className="relative flex size-20 items-center justify-center rounded-full border border-forest/15 bg-white/80 text-forest-deep shadow-[0_18px_50px_-28px_rgba(36,92,56,0.45)] backdrop-blur-md sm:size-24 lg:size-28">
      <svg
        viewBox="0 0 120 120"
        className="absolute inset-0 size-full animate-spin-slow"
        aria-hidden="true"
      >
        <defs>
          <path
            id="hero-seal-circle"
            d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
          />
        </defs>
        <text
          fill="currentColor"
          fontFamily="var(--font-sans)"
          fontSize="7"
          fontWeight="600"
          letterSpacing="2.6"
        >
          <textPath href="#hero-seal-circle" startOffset="0%">
            NATURE’S WISDOM · EVERYDAY WELLNESS ·
          </textPath>
        </text>
      </svg>
      <LeafGlyph className="size-6 text-forest sm:size-7 lg:size-8" />
    </div>
  );
}

/** Static botanical art direction used while 3D loads or when unavailable. */
function FullPoster() {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(155deg,#f8fbf3_0%,#eaf2e3_44%,#d7e7cc_100%)]" />
      <div className="absolute -left-[34%] top-[-22%] size-[90%] rounded-full bg-[radial-gradient(circle,rgba(229,184,75,0.26),rgba(229,184,75,0.06)_52%,transparent_72%)]" />
      <div className="absolute -right-[26%] bottom-[-24%] size-[80%] rounded-full bg-sage/70" />
      <div className="absolute left-1/2 top-[7%] h-[88%] w-[64%] -translate-x-1/2">
        <div className="arch absolute inset-0 border border-forest/15" />
        <div className="arch absolute inset-x-[5%] top-[3%] border border-gold/25" />
        <div className="absolute left-1/2 top-[15%] size-[54%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_44%_38%,rgba(255,255,255,0.9),rgba(229,184,75,0.18)_48%,transparent_72%)]" />
        <BotanicalBranch
          className="absolute bottom-[5%] left-1/2 h-[74%] w-[58%] -translate-x-1/2 text-forest/70"
          strokeWidth={0.75}
        />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_38%,rgba(255,252,245,0.55)_100%)]" />
    </div>
  );
}

function Beam({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute bg-[linear-gradient(180deg,transparent,rgba(229,184,75,0.16),transparent)] blur-2xl ${className}`}
    />
  );
}

export function HeroPortal() {
  const { hero } = homeContent;
  const containerRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [largeScreen, setLargeScreen] = useState(false);
  const [inView, setInView] = useState(true);
  const [ready, setReady] = useState(false);

  const showScene =
    webgl === true && reduceMotion === false && largeScreen;

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const context =
        canvas.getContext("webgl2") ?? canvas.getContext("webgl");
      setWebgl(Boolean(context));
    } catch {
      setWebgl(false);
    }
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const update = () => setLargeScreen(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const element = containerRef.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "300px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!showScene) setReady(false);
  }, [showScene]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0">
        <SceneErrorBoundary fallback={<FullPoster />}>
          {showScene ? (
            <>
              <div
                className={`pointer-events-auto absolute inset-0 transition-opacity duration-1000 ${
                  ready ? "opacity-100" : "opacity-0"
                }`}
              >
                <BotanicalWorld
                  fullBleed
                  active={inView}
                  compact={false}
                  onReady={() => setReady(true)}
                />
              </div>
              <div
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  ready ? "opacity-0" : "opacity-100"
                }`}
              >
                <FullPoster />
              </div>
            </>
          ) : (
            <FullPoster />
          )}
        </SceneErrorBoundary>
      </div>

      <Beam className="-right-24 top-[-18%] h-[145%] w-[42%] rotate-[16deg] opacity-70" />
      <Beam className="right-[18%] top-[-24%] h-[150%] w-[16%] rotate-[12deg] opacity-45" />

      <div className="pointer-events-none absolute right-[4%] top-[17%] z-20 hidden sm:block lg:right-[7%] lg:top-[18%]">
        <RoundSeal />
      </div>

      <div className="pointer-events-none absolute bottom-[20%] right-[6%] z-20 hidden max-w-[16rem] lg:block xl:right-[8%]">
        <div className="flex items-end gap-3 border-t border-forest/15 pt-4">
          <LeafGlyph className="mb-0.5 size-4 shrink-0 text-gold-dark" />
          <div>
            <p className="text-[0.5rem] font-semibold uppercase tracking-[0.24em] text-forest-deep/75">
              {hero.portal.captionLabel}
            </p>
            <p className="mt-1.5 font-display text-xl leading-tight text-forest-deep">
              {hero.portal.captionTitle}
            </p>
          </div>
          <span className="ml-auto font-sans text-[0.5rem] font-semibold tracking-[0.18em] text-forest/80">
            {hero.portal.index}
          </span>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-[47%] left-[52%] z-20 hidden items-center gap-3 rounded-full border border-forest/10 bg-white/80 px-4 py-2.5 backdrop-blur-md xl:flex">
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex size-full animate-breathe rounded-full bg-forest/50" />
          <span className="relative inline-flex size-1.5 rounded-full bg-forest" />
        </span>
        <span className="text-[0.5rem] font-semibold uppercase tracking-[0.22em] text-forest-deep/85">
          {hero.portal.label}
        </span>
      </div>
    </div>
  );
}
