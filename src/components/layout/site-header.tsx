"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { BrandMark } from "@/components/brand-mark";
import { demoIsExternal, demoUrl } from "@/site-config";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const external = demoIsExternal ? { target: "_blank", rel: "noopener noreferrer" } : {};

  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
    return () => document.body.classList.remove("nav-open");
  }, [open]);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/" onClick={() => setOpen(false)}>
          <BrandMark />
          <span>PotsPay</span>
        </Link>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg className="icon-menu" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
          </svg>
          <svg className="icon-close" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
          </svg>
        </button>
        <nav id="site-nav" className={`site-nav${open ? " is-open" : ""}`} aria-label="Primary">
          <Link href="/#product" aria-current={pathname === "/" ? "page" : undefined} onClick={() => setOpen(false)}>
            The pitch
          </Link>
          <Link href="/guide" aria-current={pathname === "/guide" ? "page" : undefined} onClick={() => setOpen(false)}>
            Guide
          </Link>
          <Link href="/partners" aria-current={pathname === "/partners" ? "page" : undefined} onClick={() => setOpen(false)}>
            Partners
          </Link>
          <a className="btn btn-primary" href={demoUrl} {...external} onClick={() => setOpen(false)}>
            Try the demo
          </a>
        </nav>
      </div>
    </header>
  );
}
