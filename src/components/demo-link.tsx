"use client";

import { demoIsExternal, demoUrl } from "@/site-config";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  children: React.ReactNode;
};

export function DemoLink({ className, children }: Props) {
  const external = demoIsExternal ? { target: "_blank" as const, rel: "noopener noreferrer" } : {};
  return (
    <a className={cn(className)} href={demoUrl} {...external}>
      {children}
    </a>
  );
}
