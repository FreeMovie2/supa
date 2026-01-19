"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Container from "@/components/Container";

type Slide = {
  title: string;
  description: string;
  imageUrl: string;
};

const AUTOPLAY_MS = 6500;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => setReduced(media.matches);
    onChange();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  return reduced;
}

export default function Hero() {
  const slides: Slide[] = useMemo(
    () => [
      {
        title: "Your daily scent",
        description:
          "กลิ่นที่อยู่กับคุณได้ทุกวัน — ไม่แรง ไม่ปรุงเกินจริง แต่เป็นกลิ่นที่คุณเลือกใช้ซ้ำ",
        imageUrl:
          "https://images.unsplash.com/photo-1543422655-ac1c6ca993ed?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      },
      {
        title: "Subtle, but memorable",
        description:
          "ความนิ่งและความเบา มักอยู่ได้นานกว่า — กลิ่นที่คนจดจำได้โดยไม่ต้องดัง",
        imageUrl:
          "https://images.unsplash.com/photo-1588514912908-8f5891714f8d?q=80&w=1169&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      },
      {
        title: "Clean. Calm. Fresh.",
        description:
          "3 กลิ่นใน MVP ที่ออกแบบให้เข้ากับชีวิตประจำวัน และทุกโอกาสที่อยากเป็นตัวเอง",
        imageUrl:
          "https://images.unsplash.com/photo-1544006593-1a0b9255782d?q=80&w=1163&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      }
    ],
    []
  );

  const prefersReducedMotion = usePrefersReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const timerRef = useRef<number | null>(null);

  const goTo = (index: number) => {
    setActiveIndex((prev) => {
      const next = (index + slides.length) % slides.length;
      return next === prev ? prev : next;
    });
  };

  const next = () => goTo(activeIndex + 1);
  const prev = () => goTo(activeIndex - 1);

  const stop = () => {
    if (timerRef.current) window.clearInterval(timerRef.current);
    timerRef.current = null;
  };

  const start = () => {
    stop();
    if (prefersReducedMotion) return;
    timerRef.current = window.setInterval(() => {
      setActiveIndex((i) => (i + 1) % slides.length);
    }, AUTOPLAY_MS);
  };

  useEffect(() => {
    start();
    return stop;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prefersReducedMotion, slides.length]);

  const active = slides[activeIndex];

  return (
    <section
      className="relative min-h-[calc(100dvh-4rem)] pt-10 sm:pt-14"
      aria-label="Hero banner"
    >
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${active.imageUrl})` }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle at 50% 55%, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.62) 45%, rgba(255,255,255,0.22) 78%, rgba(255,255,255,0.16) 100%)"
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-16 h-px bg-gradient-to-r from-transparent via-supa-gold/60 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[rgba(255,255,255,0.95)]"
        aria-hidden="true"
      />

      <div
        className="relative h-full"
        onMouseEnter={stop}
        onMouseLeave={start}
        onFocusCapture={stop}
        onBlurCapture={start}
      >
        <Container>
          <div className="relative flex min-h-[calc(100dvh-4rem)] items-center justify-center pb-16 sm:pb-20">
            <div className="w-full max-w-3xl">
              <div className="flex flex-col items-center">
                <p className="text-xs tracking-[0.32em] text-zinc-500">SUPA</p>
                <h1 className="pt-3 font-serif text-4xl tracking-wide text-zinc-900 sm:text-6xl">
                  {active.title}
                </h1>
                <p className="mx-auto max-w-2xl pt-4 text-sm leading-7 text-zinc-700 sm:text-base sm:leading-8">
                  {active.description}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-8">
                  <Link
                    href="/scents"
                    className="inline-flex items-center rounded-full bg-supa-blue px-6 py-2.5 text-xs tracking-[0.22em] text-white shadow-sm transition hover:bg-supa-blue/90"
                  >
                    EXPLORE SCENTS
                  </Link>
                  <Link
                    href="/philosophy"
                    className="inline-flex items-center rounded-full border border-supa-gold/60 bg-white/70 px-6 py-2.5 text-xs tracking-[0.22em] text-supa-blue shadow-sm transition hover:bg-white hover:border-supa-gold hover:text-supa-blue"
                  >
                    OUR PHILOSOPHY
                  </Link>
                </div>
              </div>
            </div>

            <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center justify-center gap-3 sm:bottom-8">
              <button
                type="button"
                onClick={prev}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border bg-white/70 text-supa-blue shadow-sm transition hover:bg-white"
                aria-label="Previous slide"
              >
                ‹
              </button>
              <div className="flex items-center gap-2" role="tablist">
                {slides.map((slide, i) => {
                  const isActive = i === activeIndex;
                  return (
                    <button
                      key={slide.title}
                      type="button"
                      onClick={() => goTo(i)}
                      className={[
                        "h-2.5 rounded-full border transition",
                        isActive
                          ? "w-10 border-supa-gold/70 bg-supa-gold/60"
                          : "w-2.5 border-supa-line bg-white/70 hover:border-supa-gold/50"
                      ].join(" ")}
                      aria-label={`Go to slide ${i + 1}`}
                      aria-current={isActive ? "true" : "false"}
                    />
                  );
                })}
              </div>
              <button
                type="button"
                onClick={next}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border bg-white/70 text-supa-blue shadow-sm transition hover:bg-white"
                aria-label="Next slide"
              >
                ›
              </button>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
