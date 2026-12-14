"use client";

import { useEffect, useState } from "react";

import { BrandMark } from "@/components/brand-mark";

const MIN_MS = 900;

export function LoadingSplash() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const started = performance.now();
    let cancelled = false;

    const finish = () => {
      if (cancelled) return;
      const wait = Math.max(0, MIN_MS - (performance.now() - started));
      window.setTimeout(() => {
        setLeaving(true);
        window.setTimeout(() => setVisible(false), 420);
      }, wait);
    };

    if (document.fonts?.ready) {
      void document.fonts.ready.then(finish).catch(finish);
    } else {
      finish();
    }

    const failsafe = window.setTimeout(finish, 2200);
    return () => {
      cancelled = true;
      window.clearTimeout(failsafe);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`pp-loader${leaving ? " is-leaving" : ""}`} role="status" aria-live="polite" aria-label="Loading PotsPay">
      <div className="pp-loader-inner">
        <div className="pp-loader-mark">
          <BrandMark size={64} />
        </div>
        <p className="pp-loader-name">PotsPay</p>
        <p className="pp-loader-tag">Paste the order. See the real profit.</p>
        <div className="pp-loader-bar" aria-hidden="true">
          <span />
        </div>
      </div>
    </div>
  );
}
