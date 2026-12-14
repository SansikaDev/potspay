"use client";
import { useEffect, useRef, type HTMLAttributes, type ReactNode } from "react";

import { startBloomField, type BloomFieldOptions } from "@/lib/bloom-field";
import { cn } from "@/lib/utils";

type Props = HTMLAttributes<HTMLDivElement> &
  BloomFieldOptions & {
    children?: ReactNode;
  };

export function BloomField({
  className,
  children,
  seed,
  speed,
  motionAmount,
  motionReverse,
  wave,
  backdrop,
  grain,
  vignette,
  ...props
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handle = startBloomField(el, {
      seed,
      speed,
      motionAmount,
      motionReverse,
      wave,
      backdrop,
      grain,
      vignette,
    });
    return () => handle.stop();
  }, [seed, speed, motionAmount, motionReverse, wave, backdrop, grain, vignette]);

  return (
    <div ref={ref} className={cn("bloom-field", className)} {...props}>
      {children}
    </div>
  );
}
