"use client";

import {
  Component,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "framer-motion";
import { RotateCw } from "lucide-react";

import { LeafGlyph } from "@/components/brand/Botanical";
import type { VesselInteraction } from "@/components/three/ProductVessel";
import {
  catalogueContent,
  type CatalogueStudy,
} from "@/content/catalogue";

const ProductVessel = dynamic(
  () => import("@/components/three/ProductVessel"),
  { ssr: false },
);

const { viewer } = catalogueContent.detail;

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
      console.warn("The 3D vessel study could not start.", error);
    }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/** Static line-art fallback for reduced motion, slow devices and no WebGL. */
function VesselPoster() {
  return (
    <div aria-hidden="true" className="absolute inset-0">
      <div className="absolute left-1/2 top-[7%] size-[68%] -translate-x-1/2 rounded-full border border-gold/15" />
      <div className="absolute left-1/2 top-[12%] size-[52%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_45%_38%,rgba(214,186,139,0.42),rgba(185,144,91,0.09)_52%,transparent_72%)]" />

      <svg
        viewBox="0 0 320 400"
        className="absolute left-1/2 top-1/2 h-[76%] w-auto -translate-x-1/2 -translate-y-[51%] text-gold-light/75"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M52 342V190a108 108 0 0 1 216 0v152"
          strokeOpacity="0.16"
          strokeWidth="0.9"
        />
        <ellipse cx="160" cy="341" rx="103" ry="10" strokeOpacity="0.32" />

        <path
          d="M112 334V218c0-28 14-45 30-59 8-8 12-18 12-31V84"
          strokeOpacity="0.85"
        />
        <path
          d="M208 334V218c0-28-14-45-30-59-8-8-12-18-12-31V84"
          strokeOpacity="0.85"
        />
        <rect x="142" y="62" width="36" height="22" rx="3" />
        <line x1="147" y1="68" x2="147" y2="78" strokeOpacity="0.4" />
        <line x1="157" y1="68" x2="157" y2="78" strokeOpacity="0.4" />
        <line x1="167" y1="68" x2="167" y2="78" strokeOpacity="0.4" />
        <line x1="177" y1="68" x2="177" y2="78" strokeOpacity="0.4" />

        <rect
          x="116"
          y="230"
          width="88"
          height="58"
          rx="2"
          strokeOpacity="0.55"
        />
        <circle cx="160" cy="259" r="8" strokeOpacity="0.7" />
        <circle cx="160" cy="259" r="2.4" strokeOpacity="0.9" />

        <path
          d="M94 334c-8-30-12-60-7-86"
          strokeOpacity="0.5"
        />
        <ellipse
          cx="88"
          cy="262"
          rx="4.5"
          ry="11"
          transform="rotate(-34 88 262)"
          strokeOpacity="0.5"
        />
        <ellipse
          cx="84"
          cy="288"
          rx="4"
          ry="10"
          transform="rotate(-24 84 288)"
          strokeOpacity="0.5"
        />
        <ellipse
          cx="90"
          cy="312"
          rx="4"
          ry="9"
          transform="rotate(-58 90 312)"
          strokeOpacity="0.5"
        />
        <path d="M226 334c7-24 10-46 8-66" strokeOpacity="0.4" />
        <ellipse
          cx="232"
          cy="286"
          rx="4"
          ry="9"
          transform="rotate(28 232 286)"
          strokeOpacity="0.4"
        />
      </svg>
    </div>
  );
}

export function ProductViewer({ study }: { study: CatalogueStudy }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const interaction = useRef<VesselInteraction>({
    spin: 0.6,
    tilt: 0.03,
    dragging: false,
  });
  const dragStart = useRef<{
    x: number;
    y: number;
    spin: number;
    tilt: number;
  } | null>(null);

  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [compact, setCompact] = useState(false);
  const [inView, setInView] = useState(true);
  const [ready, setReady] = useState(false);

  const showScene = webgl === true && reduceMotion === false;

  // Framer Motion can resolve the motion preference during the first client
  // render. Delay preference-dependent copy until after hydration so server
  // and client markup always match.
  useEffect(() => {
    setMounted(true);
  }, []);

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
    const query = window.matchMedia("(max-width: 639px)");
    const update = () => setCompact(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const element = containerRef.current;
    if (!element || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "220px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!showScene) setReady(false);
  }, [showScene]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    dragStart.current = {
      x: event.clientX,
      y: event.clientY,
      spin: interaction.current.spin,
      tilt: interaction.current.tilt,
    };
    interaction.current.dragging = true;
    event.currentTarget.setPointerCapture?.(event.pointerId);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const start = dragStart.current;
    if (!start || !interaction.current.dragging) return;

    interaction.current.spin = start.spin + (event.clientX - start.x) * 0.012;
    interaction.current.tilt = Math.max(
      -0.3,
      Math.min(0.3, start.tilt + (event.clientY - start.y) * 0.004),
    );
  };

  const endDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    dragStart.current = null;
    interaction.current.dragging = false;

    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture?.(event.pointerId);
    }
  };

  const modeNote = !mounted
    ? viewer.readyNote
    : reduceMotion
      ? viewer.reducedNote
      : webgl === false
        ? viewer.unavailableNote
        : viewer.readyNote;

  return (
    <figure ref={containerRef} className="relative">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div>
          <p className="flex items-center gap-2 text-[0.5rem] font-semibold uppercase tracking-[0.22em] text-gold-dark">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-breathe rounded-full bg-gold/50" />
              <span className="relative inline-flex size-1.5 rounded-full bg-gold" />
            </span>
            {viewer.title}
          </p>
          <p className="mt-1.5 font-display text-xl leading-none text-forest-deep">
            {viewer.label}
          </p>
        </div>
        <span className="rounded-full border border-forest/15 bg-cream-light px-3 py-1.5 font-mono text-[0.5rem] tracking-[0.08em] text-ink/65">
          Ref. {study.reference}
        </span>
      </div>

      <div className="relative">
        <div
          aria-hidden="true"
          className="arch pointer-events-none absolute -inset-x-5 -top-5 bottom-5 border border-gold/25"
        />

        <div
          aria-hidden="true"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
          className="arch relative aspect-[4/5.05] touch-pan-y select-none overflow-hidden border border-cream/15 bg-[radial-gradient(circle_at_50%_26%,#2b5a44_0%,#123629_52%,#071b15_100%)] shadow-lux [cursor:grab] active:[cursor:grabbing]"
        >
          <SceneErrorBoundary fallback={<VesselPoster />}>
            {showScene ? (
              <>
                <div
                  className={`absolute inset-0 transition-opacity duration-1000 ${
                    ready ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <ProductVessel
                    tone={study.tone}
                    interaction={interaction.current}
                    active={inView}
                    compact={compact}
                    onReady={() => setReady(true)}
                  />
                </div>
                <div
                  className={`absolute inset-0 transition-opacity duration-1000 ${
                    ready ? "opacity-0" : "opacity-100"
                  }`}
                >
                  <VesselPoster />
                </div>
              </>
            ) : (
              <VesselPoster />
            )}
          </SceneErrorBoundary>

          {showScene ? (
            <div className="pointer-events-none absolute inset-x-0 bottom-[5.4rem] z-20 flex justify-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-cream/15 bg-forest-deep/55 px-4 py-2 text-[0.5rem] font-semibold uppercase tracking-[0.18em] text-cream/70 backdrop-blur">
                <RotateCw
                  aria-hidden="true"
                  className="size-3"
                  strokeWidth={1.5}
                />
                {viewer.hint}
              </span>
            </div>
          ) : null}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-44 bg-gradient-to-t from-forest-darker via-forest-darker/55 to-transparent"
          />

          <div className="pointer-events-none absolute inset-x-5 bottom-5 z-20">
            <div className="flex items-center gap-3 border-t border-cream/20 pt-4">
              <LeafGlyph className="size-4 shrink-0 text-gold-light" />
              <p className="text-[0.5rem] font-semibold uppercase leading-relaxed tracking-[0.2em] text-cream/70">
                {viewer.caption}
              </p>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="grain-overlay pointer-events-none absolute inset-0 z-20 opacity-[0.07] mix-blend-soft-light"
          />
        </div>
      </div>

      <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1.5">
        <span className="text-[0.5625rem] font-semibold uppercase tracking-[0.18em] text-ink/65">
          {modeNote}
        </span>
        <span className="text-[0.5625rem] font-semibold uppercase tracking-[0.18em] text-ink/65">
          {viewer.modelNote}
        </span>
      </figcaption>
    </figure>
  );
}
