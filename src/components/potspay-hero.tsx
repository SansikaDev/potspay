"use client";
import { ClipboardPaste, Landmark, PiggyBank, Wallet } from "lucide-react";

import { CinematicHero } from "@/components/ui/cinematic-landing-hero";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { demoIsExternal, demoUrl } from "@/site-config";

const COVER = "/assets/screens/cover.jpg";
const COVER_ALT = "PotsPay demo: orders, home and pots";

export function PotsPayHero() {
  const reduced = usePrefersReducedMotion();
  const external = demoIsExternal ? { target: "_blank", rel: "noopener noreferrer" } : {};

  if (reduced) {
    return (
      <section className="mx-auto flex min-h-[80vh] max-w-5xl flex-col items-center justify-center gap-6 px-5 py-16 text-center">
        <h1 className="font-display text-5xl font-extrabold tracking-tight md:text-7xl">
          Paste the order.
          <br />
          See the real profit.
        </h1>
        <p className="max-w-md text-lg text-muted-foreground">Chat in. Costs out. Money into four pots.</p>
        <a className="btn btn-primary" href={demoUrl} {...external}>
          Try the demo
        </a>
        <img src={COVER} alt={COVER_ALT} className="mt-4 w-full rounded-3xl shadow-2xl" />
      </section>
    );
  }

  return (
    <CinematicHero
      brandName="PotsPay"
      tagline1="Paste the order."
      tagline2="See the real profit."
      cardHeading="Every order. Real profit."
      cardDescription={
        <>
          Paste the chat. <span className="font-semibold text-white">PotsPay</span> shows what you earned - then splits
          the payment into four pots.
        </>
      }
      cardCoverImage={COVER}
      cardCoverAlt={COVER_ALT}
      cardAspectRatio={1200 / 630}
      dockCardAtEnd
      phoneEyebrow="Demo bakery"
      phoneTitle="Sarah’s order"
      phoneAvatar="SC"
      phonePreviewImage="/assets/screens/pots-preview.jpg"
      phonePreviewAlt="PotsPay pots screen"
      phonePreviewTag="Demo"
      metricValue={33}
      metricLabel="Real profit"
      metricSublabel="£85 in · £52 costs"
      phoneFeatures={[
        {
          icon: <ClipboardPaste className="h-4 w-4 text-blue-300" aria-hidden="true" />,
          title: "Pasted from WhatsApp",
          subtitle: "Cake + 12 cupcakes",
          tag: "DRAFT",
          accent: "blue",
        },
        {
          icon: <PiggyBank className="h-4 w-4 text-emerald-300" aria-hidden="true" />,
          title: "Split into four pots",
          subtitle: "40 · 20 · 30 · 10",
          tag: "PAID",
          accent: "emerald",
        },
      ]}
      badges={[
        {
          icon: <Wallet className="h-4 w-4 text-blue-300 lg:h-5 lg:w-5" aria-hidden="true" />,
          title: "Owner Pay £34",
          subtitle: "Pay yourself first",
        },
        {
          icon: <Landmark className="h-4 w-4 text-indigo-300 lg:h-5 lg:w-5" aria-hidden="true" />,
          title: "Tax £17",
          subtitle: "Set aside",
        },
      ]}
      ctaHeading="Try the demo bakery."
      ctaDescription="One tap. Sample orders. No account."
      ctaButtonsVariant="dither"
      primaryCta={{
        label: "Try the demo",
        sublabel: "Open",
        href: demoUrl,
        ...external,
        ariaLabel: "Try the PotsPay demo",
      }}
      secondaryCta={{
        label: "Short guide",
        sublabel: "Read",
        href: "/guide",
        ariaLabel: "Read the short guide",
      }}
      scrollDistancePx={4800}
    />
  );
}
