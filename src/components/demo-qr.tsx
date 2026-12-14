"use client";
import { demoIsExternal, demoUrl } from "@/site-config";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  tone?: "light" | "dark";
  compact?: boolean;
};

export function DemoQr({ className, tone = "dark", compact = false }: Props) {
  const external = demoIsExternal ? { target: "_blank" as const, rel: "noopener noreferrer" } : {};
  const dark = tone === "dark";

  return (
    <aside
      className={cn(
        "demo-qr flex items-center gap-5 rounded-[1.5rem] border p-4 sm:gap-6 sm:p-5",
        dark
          ? "border-white/15 bg-white/10 text-white backdrop-blur-sm"
          : "border-[var(--line)] bg-white text-[var(--ink)] shadow-[0_18px_40px_rgba(15,23,42,0.08)]",
        className,
      )}
    >
      <a
        href={demoUrl}
        {...external}
        className={cn(
          "shrink-0 overflow-hidden rounded-2xl p-2.5 ring-1 transition hover:scale-[1.02]",
          dark ? "bg-white ring-white/20" : "bg-[var(--teal-50)] ring-[var(--teal-100)]",
        )}
        aria-label="Open the PotsPay demo"
      >
        <img
          src="/assets/demo-qr.svg"
          alt=""
          width={compact ? 112 : 132}
          height={compact ? 112 : 132}
          className="block"
        />
      </a>
      <div className="min-w-0">
        <p
          className={cn(
            "text-[0.7rem] font-bold uppercase tracking-[0.16em]",
            dark ? "text-[#fbbf24]" : "text-[var(--teal-700)]",
          )}
        >
          On your phone
        </p>
        <h3 className="font-display mt-1 text-xl font-bold tracking-tight sm:text-2xl">Scan the demo</h3>
        {!compact && (
          <p className={cn("mt-1.5 text-sm leading-snug", dark ? "text-white/75" : "text-[var(--muted)]")}>
            Opens the bakery demo. No account.
          </p>
        )}
        <a
          className={cn("btn mt-3", dark ? "btn-on-dark" : "btn-primary")}
          href={demoUrl}
          {...external}
          data-demo
        >
          Or open in browser
        </a>
      </div>
    </aside>
  );
}
