"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

import { startSiteMotion } from "@/site-motion";

export function SiteBoot() {
  const pathname = usePathname();

  useEffect(() => {
    const stop = startSiteMotion();
    return typeof stop === "function" ? stop : undefined;
  }, [pathname]);

  return null;
}
