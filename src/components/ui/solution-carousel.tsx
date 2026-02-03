"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Slide = { src: string; alt: string };

export function SolutionCarousel({ images }: { images: Slide[] }) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  const safeImages = useMemo(() => images?.filter(Boolean) ?? [], [images]);

  // drag state
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const dragged = useRef(false);

  function pauseCardTilt(paused: boolean) {
    // HoverCard can listen for this and pause tilt while carousel is used.
    window.dispatchEvent(
      new CustomEvent("carousel:interacting", { detail: { paused } }),
    );
  }

  function scrollToIndex(idx: number) {
    const el = trackRef.current;
    if (!el) return;
    if (safeImages.length === 0) return;

    const clamped = Math.max(0, Math.min(safeImages.length - 1, idx));

    const child = el.children.item(clamped) as HTMLElement | null;
    if (!child) return;

    activeRef.current = clamped;
    setActive(clamped);

    child.scrollIntoView({
      behavior: "smooth",
      inline: "start",
      block: "nearest",
    });
  }

  function onScroll() {
    const el = trackRef.current;
    if (!el) return;

    const children = Array.from(el.children) as HTMLElement[];
    let bestIdx = 0;
    let bestDist = Infinity;

    for (let i = 0; i < children.length; i++) {
      const dist = Math.abs(children[i].offsetLeft - el.scrollLeft);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }

    activeRef.current = bestIdx;
    setActive(bestIdx);
  }

  const prev = () => {
    if (safeImages.length <= 1) return;
    scrollToIndex((activeRef.current - 1 + safeImages.length) % safeImages.length);
  };

  const next = () => {
    if (safeImages.length <= 1) return;
    scrollToIndex((activeRef.current + 1) % safeImages.length);
  };

  // mouse drag handlers
  function onMouseDown(e: React.MouseEvent) {
    const el = trackRef.current;
    if (!el) return;

    isDown.current = true;
    dragged.current = false;
    startX.current = e.pageX - el.offsetLeft;
    scrollLeft.current = el.scrollLeft;

    pauseCardTilt(true);
  }

  function onMouseLeave() {
    if (!isDown.current) return;
    isDown.current = false;
    pauseCardTilt(false);
  }

  function onMouseUp() {
    isDown.current = false;
    // Small timeout so click does not instantly re-enable tilt.
    setTimeout(() => pauseCardTilt(false), 80);
  }

  function onMouseMove(e: React.MouseEvent) {
    const el = trackRef.current;
    if (!el || !isDown.current) return;

    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - startX.current) * 1.25;

    if (Math.abs(walk) > 4) dragged.current = true;

    el.scrollLeft = scrollLeft.current - walk;
  }

  // prevent click while dragging
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    function preventClick(e: MouseEvent) {
      if (dragged.current) {
        e.preventDefault();
        e.stopPropagation();
        dragged.current = false;
      }
    }

    el.addEventListener("click", preventClick, true);
    return () => el.removeEventListener("click", preventClick, true);
  }, []);

  function onControlPointerDown(e: React.PointerEvent<HTMLButtonElement>) {
    // Avoid bubbling to wrappers that may make the full card clickable.
    e.stopPropagation();
    pauseCardTilt(true);
  }

  function onControlMouseDown(e: React.MouseEvent<HTMLButtonElement>) {
    e.stopPropagation();
  }

  function onControlClick(
    e: React.MouseEvent<HTMLButtonElement>,
    action: () => void,
  ) {
    e.preventDefault();
    e.stopPropagation();
    action();
    setTimeout(() => pauseCardTilt(false), 80);
  }

  if (safeImages.length === 0) return null;

  return (
    <div className="relative mt-6">
      {/* side fade */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-bg via-bg/70 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-bg via-bg/70 to-transparent" />

      {/* TRACK */}
      <div
        ref={trackRef}
        onScroll={onScroll}
        onMouseDown={onMouseDown}
        onMouseLeave={onMouseLeave}
        onMouseUp={onMouseUp}
        onMouseMove={onMouseMove}
        className={cn(
          "relative z-0 flex gap-6 overflow-x-auto scroll-smooth pb-3",
          "snap-x snap-mandatory",
          "select-none",
          "cursor-grab active:cursor-grabbing",
          "[-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        )}
      >
        {safeImages.map((img, i) => (
          <div
            key={img.src + i}
            className={cn(
              "shrink-0 snap-start transition-all duration-300",
              "w-[92%] sm:w-[75%] lg:w-[640px]",
              i === active ? "opacity-100" : "opacity-70",
            )}
          >
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] shadow-soft backdrop-blur-xl">
              {/* top bar */}
              <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-white/5 px-3 py-2">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                </div>

                {/* top counter */}
                <div className="text-[11px] text-muted">
                  {i + 1} / {safeImages.length}
                </div>
              </div>

              {/* image */}
              <div className="relative h-[320px] sm:h-[360px]">
                <div className="absolute inset-0 bg-gradient-to-b from-white/[0.07] to-transparent" />
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  draggable={false}
                  className="object-contain p-4"
                  sizes="(max-width: 1024px) 92vw, 640px"
                  priority={i === 0}
                />
              </div>
            </div>

            {/* caption */}
            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">
              {img.alt}
            </p>
          </div>
        ))}
      </div>

      {/* CONTROLS */}
      {safeImages.length > 1 && (
        <>
          <button
            type="button"
            data-carousel-control="true"
            aria-label="Anterior"
            onPointerDown={onControlPointerDown}
            onMouseDown={onControlMouseDown}
            onClick={(e) => onControlClick(e, prev)}
            className={cn(
              "pointer-events-auto absolute left-2 top-1/2 z-30 -translate-y-1/2",
              "inline-flex h-11 w-11 items-center justify-center rounded-full",
              "border border-white/35 bg-black/65 text-white",
              "shadow-[0_12px_30px_-14px_rgba(0,0,0,0.9)] ring-1 ring-black/30 backdrop-blur-xl",
              "transition hover:bg-black/80 hover:border-white/60",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
            )}
          >
            <ChevronLeft className="h-6 w-6 stroke-[2.5] drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]" />
          </button>

          <button
            type="button"
            data-carousel-control="true"
            aria-label="Proximo"
            onPointerDown={onControlPointerDown}
            onMouseDown={onControlMouseDown}
            onClick={(e) => onControlClick(e, next)}
            className={cn(
              "pointer-events-auto absolute right-2 top-1/2 z-30 -translate-y-1/2",
              "inline-flex h-11 w-11 items-center justify-center rounded-full",
              "border border-white/35 bg-black/65 text-white",
              "shadow-[0_12px_30px_-14px_rgba(0,0,0,0.9)] ring-1 ring-black/30 backdrop-blur-xl",
              "transition hover:bg-black/80 hover:border-white/60",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
            )}
          >
            <ChevronRight className="h-6 w-6 stroke-[2.5] drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]" />
          </button>
        </>
      )}

      {/* dots */}
      <div className="mt-4 flex items-center justify-end gap-2">
        {safeImages.map((img, i) => (
          <button
            key={"dot-" + img.src + i}
            onClick={() => scrollToIndex(i)}
            aria-label={`Ir para slide ${i + 1}`}
            className={cn(
              "h-2 w-2 rounded-full border border-white/15 transition",
              i === active ? "bg-brand" : "bg-white/10 hover:bg-white/20",
            )}
          />
        ))}
      </div>
    </div>
  );
}
