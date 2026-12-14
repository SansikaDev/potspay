"use client";

import { useEffect, useState } from "react";

import { BrandMark } from "@/components/brand-mark";

type Phase = "brand" | "screens" | "out";

const SCREENS = [
  { src: "/assets/screens/home.jpg", label: "Home" },
  { src: "/assets/screens/orders.jpg", label: "Orders" },
  { src: "/assets/screens/pots.jpg", label: "Pots" },
  { src: "/assets/screens/add.jpg", label: "Paste" },
];

const BRAND_MS = 1100;
const SCREEN_MS = 520;
const OUT_MS = 480;

export function LoadingSplash() {
  const [phase, setPhase] = useState<Phase>("brand");
  const [screen, setScreen] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];

    if (reduce) {
      timers.push(
        window.setTimeout(() => {
          setPhase("out");
          timers.push(window.setTimeout(() => setVisible(false), 280));
        }, 600),
      );
      return () => timers.forEach((id) => window.clearTimeout(id));
    }

    // Wait for fonts, then run the brand → screens → site sequence.
    const run = () => {
      timers.push(
        window.setTimeout(() => {
          setPhase("screens");
          SCREENS.forEach((_, i) => {
            timers.push(
              window.setTimeout(() => {
                setScreen(i);
              }, i * SCREEN_MS),
            );
          });
          timers.push(
            window.setTimeout(() => {
              setPhase("out");
              timers.push(window.setTimeout(() => setVisible(false), OUT_MS));
            }, SCREENS.length * SCREEN_MS + 180),
          );
        }, BRAND_MS),
      );
    };

    if (document.fonts?.ready) {
      void document.fonts.ready.then(run).catch(run);
    } else {
      run();
    }

    // Hard failsafe so the site is never stuck behind the splash.
    timers.push(
      window.setTimeout(() => {
        setPhase("out");
        setVisible(false);
      }, 6000),
    );

    return () => timers.forEach((id) => window.clearTimeout(id));
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`pp-loader pp-loader--${phase}${phase === "out" ? " is-leaving" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Loading PotsPay"
    >
      <div className="pp-loader-stage">
        {/* Phase 1 — brand */}
        <div className={`pp-loader-brand${phase === "brand" ? " is-on" : ""}`} aria-hidden={phase !== "brand"}>
          <div className="pp-loader-mark">
            <BrandMark size={72} />
          </div>
          <p className="pp-loader-name">PotsPay</p>
          <p className="pp-loader-ok">OK</p>
          <p className="pp-loader-tag">Paste the order. See the real profit.</p>
        </div>

        {/* Phase 2 — app screens slide past */}
        <div className={`pp-loader-screens${phase === "screens" || phase === "out" ? " is-on" : ""}`} aria-hidden={phase === "brand"}>
          <p className="pp-loader-screens-kicker">Opening the app</p>
          <div className="pp-loader-phone">
            {SCREENS.map((item, i) => (
              <img
                key={item.src}
                src={item.src}
                alt=""
                className={`pp-loader-shot${i === screen ? " is-active" : ""}${i < screen ? " is-past" : ""}${i > screen ? " is-next" : ""}`}
              />
            ))}
          </div>
          <p className="pp-loader-screen-label">{SCREENS[screen]?.label}</p>
          <div className="pp-loader-dots" aria-hidden="true">
            {SCREENS.map((item, i) => (
              <span key={item.src} className={i === screen ? "is-on" : undefined} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
