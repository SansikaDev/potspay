import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { startBloomField, type BloomHandle } from "@/lib/bloom-field";

gsap.registerPlugin(ScrollTrigger);

function reveal(selector: string) {
  const els = gsap.utils.toArray<HTMLElement>(selector);
  els.forEach((el) => {
    gsap.fromTo(
      el,
      { autoAlpha: 0, y: 32 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 0.85,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
        onStart: () => el.classList.add("is-in"),
      },
    );
  });
}

function staggerGroup(group: HTMLElement) {
  const kids = Array.from(group.children) as HTMLElement[];
  if (!kids.length) return;
  gsap.fromTo(
    kids,
    { autoAlpha: 0, y: 36 },
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
      stagger: 0.1,
      scrollTrigger: {
        trigger: group,
        start: "top 85%",
        once: true,
      },
      onStart: () => {
        group.classList.add("is-in");
        kids.forEach((k) => k.classList.add("is-in"));
      },
    },
  );
}

function animateJars() {
  const fills = Array.from(document.querySelectorAll<HTMLElement>(".jar-fill"));
  if (!fills.length) return;

  fills.forEach((fill, i) => {
    const full = parseFloat(fill.style.getPropertyValue("--full")) || 0;
    const pot = fill.closest(".pot");
    gsap.set(fill, { height: "0%" });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: pot || fill,
        start: "top 80%",
        once: true,
      },
    });

    tl.to(fill, {
      height: `${full}%`,
      duration: 1.2,
      delay: i * 0.12,
      ease: "power2.out",
      onStart: () => fill.classList.add("is-pouring"),
      onComplete: () => {
        fill.classList.add("is-filled");
        fill.classList.remove("is-pouring");
      },
    });

    if (pot) {
      const pct = pot.querySelector(".pct");
      if (pct) {
        const end = parseInt(pct.textContent || "0", 10) || full;
        const state = { n: 0 };
        tl.fromTo(
          state,
          { n: 0 },
          {
            n: end,
            duration: 1.2,
            ease: "power2.out",
            onUpdate: () => {
              pct.textContent = `${Math.round(state.n)}%`;
            },
          },
          "<",
        );
      }
    }
  });
}

function animatePageHero() {
  const hero = document.querySelector<HTMLElement>(".page-hero .wrap");
  if (!hero) return;
  const bits = hero.querySelectorAll("p.kicker, h1, p.lede");
  gsap.fromTo(
    bits,
    { autoAlpha: 0, y: 24 },
    { autoAlpha: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.12, delay: 0.05 },
  );
}

export function startSiteMotion(): () => void {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const blooms: BloomHandle[] = [];
  const header = document.querySelector(".site-header");
  const onScroll = () => header?.classList.toggle("is-scrolled", window.scrollY > 12);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  document.querySelectorAll<HTMLElement>("[data-bloom]").forEach((el) => {
    blooms.push(
      startBloomField(el, {
        seed: Number(el.dataset.bloomSeed) || 174074637,
        speed: Number(el.dataset.bloomSpeed) || 100,
        motionAmount: Number(el.dataset.bloomAmount) || 40,
      }),
    );
  });

  const timers: number[] = [];

  if (reduce) {
    document.querySelectorAll<HTMLElement>("[data-rise], [data-stagger] > *, .jar-fill").forEach((el) => {
      el.classList.add("is-in", "is-filled");
      if (el.classList.contains("jar-fill")) {
        const full = parseFloat(el.style.getPropertyValue("--full")) || 0;
        el.style.height = `${full}%`;
      }
    });
  } else {
    document.documentElement.classList.add("motion");
    animatePageHero();
    reveal("[data-rise]");
    document.querySelectorAll<HTMLElement>("[data-stagger]").forEach(staggerGroup);
    animateJars();
    reveal(".faq details, .cta-band");
    requestAnimationFrame(() => ScrollTrigger.refresh());
    timers.push(window.setTimeout(() => ScrollTrigger.refresh(), 600));
  }

  return () => {
    window.removeEventListener("scroll", onScroll);
    blooms.forEach((b) => b.stop());
    timers.forEach((id) => window.clearTimeout(id));
    ScrollTrigger.getAll().forEach((t) => t.kill());
  };
}
