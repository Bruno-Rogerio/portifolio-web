"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

type Slide = { src: string; alt: string };

export function SolutionCarousel({ images }: { images: Slide[] }) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const closeModalRef = useRef<HTMLButtonElement | null>(null);

  const [active, setActive] = useState(0);
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  const safeImages = useMemo(() => images?.filter(Boolean) ?? [], [images]);
  const canPrev = active > 0;
  const canNext = active < safeImages.length - 1;

  // drag state
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);
  const dragged = useRef(false);

  useEffect(() => setMounted(true), []);

  function pauseCardTilt(paused: boolean) {
    window.dispatchEvent(
      new CustomEvent("carousel:interacting", { detail: { paused } }),
    );
  }

  function getClosestIndex() {
    const el = trackRef.current;
    if (!el) return 0;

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
    return bestIdx;
  }

  function scrollToIndex(idx: number, behavior: ScrollBehavior = "smooth") {
    const el = trackRef.current;
    if (!el || safeImages.length === 0) return;

    const clamped = Math.max(0, Math.min(safeImages.length - 1, idx));
    const child = el.children.item(clamped) as HTMLElement | null;
    if (!child) return;

    setActive(clamped);

    // scrollIntoView tende a ser mais confiável do que offsetLeft em alguns layouts com transform
    child.scrollIntoView({ behavior, block: "nearest", inline: "start" });
  }

  function prev() {
    if (!canPrev) return;
    scrollToIndex(active - 1);
  }

  function next() {
    if (!canNext) return;
    scrollToIndex(active + 1);
  }

  function openModal(index: number) {
    setModalIndex(index);
    pauseCardTilt(true);
  }

  function closeModal() {
    setModalIndex(null);
    pauseCardTilt(false);
  }

  function onScroll() {
    setActive(getClosestIndex());
  }

  function onMouseDown(e: React.MouseEvent) {
    if (e.button !== 0) return;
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

  function onControlPointerDownCapture(
    e: React.PointerEvent<HTMLButtonElement>,
  ) {
    e.stopPropagation();
  }

  function onControlClick(
    e: React.MouseEvent<HTMLButtonElement>,
    action: () => void,
  ) {
    e.preventDefault();
    e.stopPropagation();
    action();
  }

  // Reset to first slide when the list changes
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    requestAnimationFrame(() => {
      el.scrollTo({ left: 0, behavior: "auto" });
      setActive(0);
    });
  }, [safeImages.length]);

  // Prevent click firing after drag (only inside the track)
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    function preventClick(e: MouseEvent) {
      if (!dragged.current) return;
      e.preventDefault();
      e.stopPropagation();
      dragged.current = false;
    }

    el.addEventListener("click", preventClick, true);
    return () => el.removeEventListener("click", preventClick, true);
  }, []);

  // Fail-safe for interrupted pointer interactions
  useEffect(() => {
    function release() {
      pauseCardTilt(false);
    }

    window.addEventListener("mouseup", release);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    window.addEventListener("touchend", release);
    window.addEventListener("blur", release);

    return () => {
      window.removeEventListener("mouseup", release);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      window.removeEventListener("touchend", release);
      window.removeEventListener("blur", release);
    };
  }, []);

  // Modal behavior
  useEffect(() => {
    if (modalIndex === null) return;

    function onEsc(e: KeyboardEvent) {
      if (e.key === "Escape") closeModal();
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onEsc);
    requestAnimationFrame(() => closeModalRef.current?.focus());

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onEsc);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [modalIndex]);

  if (safeImages.length === 0) return null;

  const modalImage = modalIndex !== null ? safeImages[modalIndex] : null;

  return (
    <div className="relative isolate mt-6" dir="ltr">
      <div className="relative">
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
          dir="ltr"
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
                <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-white/5 px-3 py-2">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  </div>

                  <div className="text-[11px] text-muted">
                    {i + 1} / {safeImages.length}
                  </div>
                </div>

                {/* Image area */}
                <div className="relative h-[320px] w-full sm:h-[360px]">
                  {/* Subtle overlay */}
                  <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-white/[0.07] to-transparent" />

                  {/* Actual image */}
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    draggable={false}
                    className="object-contain p-4"
                    sizes="(max-width: 1024px) 92vw, 640px"
                    priority={i === 0}
                  />

                  {/* Full clickable overlay button */}
                  <button
                    type="button"
                    aria-label={`Abrir imagem ${i + 1} em destaque`}
                    onClick={() => openModal(i)}
                    className={cn(
                      "absolute inset-0 z-[2] cursor-zoom-in",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70",
                    )}
                  />
                </div>
              </div>

              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">
                {img.alt}
              </p>
            </div>
          ))}
        </div>

        {/* CONTROLS OVERLAY */}
        {safeImages.length > 1 && (
          <div className="pointer-events-none absolute inset-0 z-[300] flex items-center justify-between px-2">
            <button
              type="button"
              aria-label="Anterior"
              disabled={!canPrev}
              onPointerDownCapture={onControlPointerDownCapture}
              onClick={(e) => onControlClick(e, prev)}
              className={cn(
                "pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full",
                "border border-white/35 bg-black/65 text-white",
                "shadow-[0_12px_30px_-14px_rgba(0,0,0,0.9)] ring-1 ring-black/30 backdrop-blur-xl",
                "transition hover:bg-black/80 hover:border-white/60",
                "disabled:cursor-not-allowed disabled:opacity-40",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
              )}
            >
              <ChevronLeft className="h-6 w-6 stroke-[2.5] drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]" />
            </button>

            <button
              type="button"
              aria-label="Proximo"
              disabled={!canNext}
              onPointerDownCapture={onControlPointerDownCapture}
              onClick={(e) => onControlClick(e, next)}
              className={cn(
                "pointer-events-auto inline-flex h-11 w-11 items-center justify-center rounded-full",
                "border border-white/35 bg-black/65 text-white",
                "shadow-[0_12px_30px_-14px_rgba(0,0,0,0.9)] ring-1 ring-black/30 backdrop-blur-xl",
                "transition hover:bg-black/80 hover:border-white/60",
                "disabled:cursor-not-allowed disabled:opacity-40",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
              )}
            >
              <ChevronRight className="h-6 w-6 stroke-[2.5] drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]" />
            </button>
          </div>
        )}
      </div>

      {/* dots */}
      <div className="mt-4 flex items-center justify-end gap-2">
        {safeImages.map((img, i) => (
          <button
            key={"dot-" + img.src + i}
            type="button"
            onClick={() => scrollToIndex(i)}
            aria-label={`Ir para slide ${i + 1}`}
            className={cn(
              "h-2.5 w-2.5 rounded-full border border-white/15 transition",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
              i === active ? "bg-brand" : "bg-white/10 hover:bg-white/20",
            )}
          />
        ))}
      </div>

      {/* MODAL via Portal (fixes transformed parent issues) */}
      {mounted && modalImage && typeof document !== "undefined"
        ? createPortal(
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`Imagem ampliada: ${modalImage.alt}`}
              onMouseDown={(e) => {
                // close only when clicking the overlay itself
                if (e.target === e.currentTarget) closeModal();
              }}
              className="fixed inset-0 z-[9999] bg-black/85 p-4 backdrop-blur-sm sm:p-8"
            >
              <button
                ref={closeModalRef}
                type="button"
                aria-label="Fechar imagem ampliada"
                onClick={closeModal}
                className={cn(
                  "absolute right-4 top-4 z-[10000] inline-flex h-11 w-11 items-center justify-center rounded-full",
                  "border border-white/35 bg-black/70 text-white shadow-lg",
                  "transition hover:bg-black/85",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70",
                )}
              >
                <X className="h-5 w-5" />
              </button>

              <div className="mx-auto flex h-full max-w-6xl items-center justify-center">
                <div className="relative h-[86vh] w-full">
                  <Image
                    src={modalImage.src}
                    alt={modalImage.alt}
                    fill
                    priority
                    className="object-contain"
                    sizes="100vw"
                  />
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
