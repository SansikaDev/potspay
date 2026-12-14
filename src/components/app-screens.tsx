"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { BloomField } from "@/components/bloom-field";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const SCREENS = [
  { src: "/assets/screens/onb-0.jpg", title: "Start", body: "Name, currency, pots - or jump into the demo." },
  { src: "/assets/screens/add.jpg", title: "Paste", body: "Drop the chat. The order drafts itself." },
  { src: "/assets/screens/home.jpg", title: "Home", body: "What’s owed. What’s profit. What’s in the pots." },
  { src: "/assets/screens/orders.jpg", title: "Orders", body: "Deposit due. Part-paid. Overdue." },
  { src: "/assets/screens/pots.jpg", title: "Pots", body: "Owner Pay, Tax, Restock, Growth." },
  { src: "/assets/screens/customers.jpg", title: "People", body: "Who pays on time." },
];

export function AppScreens() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const ctx = gsap.context(() => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const slide = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: true,
          scrub: 1,
          start: "top top",
          end: () => `+=${distance()}`,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (barRef.current) barRef.current.style.transform = `scaleX(${self.progress})`;
          },
        },
      });

      gsap.utils.toArray<HTMLElement>(".screen-card").forEach((card) => {
        const phone = card.querySelector(".screen-phone");
        const copy = card.querySelector(".screen-copy");
        gsap.fromTo(
          phone,
          { y: 80, rotate: 6, scale: 0.88, autoAlpha: 0.35 },
          {
            y: 0,
            rotate: 0,
            scale: 1,
            autoAlpha: 1,
            ease: "power2.out",
            scrollTrigger: { trigger: card, containerAnimation: slide, start: "left 95%", end: "left 45%", scrub: true },
          },
        );
        gsap.fromTo(
          copy,
          { y: 30, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            ease: "power2.out",
            scrollTrigger: { trigger: card, containerAnimation: slide, start: "left 80%", end: "left 50%", scrub: true },
          },
        );
      });
    }, section);

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, [reduced]);

  return (
    <section ref={sectionRef} aria-labelledby="screens-title" className="relative overflow-hidden text-white">
      <BloomField className="pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative z-[1] flex min-h-screen flex-col justify-center gap-6 pt-20 pb-24 md:gap-10 md:py-24">
        <div className="mx-auto w-[min(1120px,calc(100%-40px))]">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[#fbbf24]">The app</p>
          <h2 id="screens-title" className="font-display max-w-[12em] text-4xl font-extrabold tracking-tight md:text-6xl">
            Six screens. The whole pitch.
          </h2>
          <div className="mt-6 h-[3px] w-40 overflow-hidden rounded-full bg-white/15" aria-hidden="true">
            <div ref={barRef} className="h-full w-full origin-left scale-x-0 bg-[#fbbf24]" />
          </div>
        </div>

        <div
          ref={trackRef}
          className={cn(
            "flex w-max gap-8 pl-[max(20px,calc((100vw-1120px)/2))] pr-[12vw] will-change-transform md:gap-14",
            reduced && "w-auto snap-x snap-mandatory overflow-x-auto pb-6",
          )}
        >
          {SCREENS.map((screen, i) => (
            <article
              key={screen.src}
              className="screen-card flex w-[min(72vw,300px,calc((100svh-480px)/1.55))] min-w-[200px] shrink-0 snap-start flex-col gap-5"
            >
              <div className="screen-phone relative rounded-[2.6rem] bg-[#0f172a] p-2.5 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.75)] ring-1 ring-white/10">
                <img
                  src={screen.src}
                  alt={`PotsPay: ${screen.title}`}
                  loading="lazy"
                  className="aspect-[500/757] w-full rounded-[2rem] object-cover"
                />
              </div>
              <div className="screen-copy">
                <p className="font-display text-sm font-bold text-[#fbbf24]">0{i + 1}</p>
                <h3 className="font-display mt-1 text-2xl font-bold tracking-tight">{screen.title}</h3>
                <p className="mt-2 text-[0.95rem] text-white/75 md:text-base">{screen.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
