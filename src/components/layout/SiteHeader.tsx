"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_LINKS, SITE } from "@/lib/site-data";

function cn(...parts: (string | false | undefined)[]) {
  return parts.filter(Boolean).join(" ");
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [counsellingOpen, setCounsellingOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || pathname !== "/";

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-colors duration-300",
        /* Always keep solid bar + explicit nav contrast — no transparent “dark text on unknown bg” flash */
        solid
          ? "border-[#e7e5e4] bg-white/98 backdrop-blur-md shadow-sm shadow-neutral-900/5"
          : "border-neutral-800 bg-neutral-950",
      )}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-3.5 md:px-10">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <Image
            src={SITE.logoUrl}
            alt={SITE.name}
            width={160}
            height={54}
            className={cn(
              "h-9 w-auto md:h-10",
              /* Dark bar at top of home: invert logo so dark artwork reads on black */
              !solid && "brightness-0 invert",
            )}
            priority
          />
        </Link>

        <nav
          className={cn(
            "hidden items-center gap-0.5 lg:flex",
            solid ? "text-neutral-800" : "text-neutral-100",
          )}
          aria-label="Main"
        >
          {NAV_LINKS.map((item) => {
            if ("children" in item) {
              return (
                <div key={item.label} className="relative">
                  <button
                    type="button"
                    className={cn(
                      "flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition",
                      solid
                        ? "text-neutral-800 hover:bg-[#f5efe4]"
                        : "text-neutral-100 hover:bg-white/10",
                    )}
                    onClick={() => setCounsellingOpen((v) => !v)}
                    aria-expanded={counsellingOpen}
                  >
                    {item.label}
                    <span
                      className={cn("text-xs", solid ? "text-neutral-500" : "text-neutral-400")}
                      aria-hidden
                    >
                      ▾
                    </span>
                  </button>
                  {counsellingOpen && (
                    <>
                      <button
                        type="button"
                        className="fixed inset-0 z-40 cursor-default bg-neutral-900/25"
                        aria-label="Close menu"
                        onClick={() => setCounsellingOpen(false)}
                      />
                      <div className="absolute left-0 top-full z-50 mt-2 min-w-[230px] rounded-xl border border-[#e7e5e4] bg-white py-1 shadow-xl shadow-neutral-900/15">
                        {item.children.map((c) => (
                          <Link
                            key={c.href}
                            href={c.href}
                            {...("external" in c && c.external
                              ? { target: "_blank", rel: "noopener noreferrer" }
                              : {})}
                            className="block px-4 py-2.5 text-sm text-neutral-800 hover:bg-[#fbf9f4]"
                            onClick={() => setCounsellingOpen(false)}
                          >
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              );
            }
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-lg px-3 py-2 text-sm font-medium transition",
                  solid
                    ? active
                      ? "bg-neutral-950 text-white"
                      : "text-neutral-800 hover:bg-[#f5efe4]"
                    : active
                      ? "bg-white text-neutral-950"
                      : "text-neutral-200 hover:bg-white/10 hover:text-white",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <a
          href={SITE.reachOut}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full border-2 border-[#c9a961] bg-[#fbf9f4] px-5 py-2.5 text-sm font-semibold text-neutral-950 transition hover:bg-[#c9a961] hover:text-white lg:inline-flex"
        >
          Reach Out
        </a>

        <button
          type="button"
          className={cn(
            "inline-flex rounded-xl border p-2 lg:hidden",
            solid
              ? "border-neutral-300 bg-white/90 text-neutral-900"
              : "border-white/25 bg-white/10 text-white",
          )}
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Toggle menu</span>
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className={cn(
            "border-t px-5 py-5 lg:hidden",
            solid ? "border-[#e7e5e4] bg-white" : "border-neutral-700 bg-neutral-950",
          )}
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              if ("children" in item) {
                return (
                  <div key={item.label} className="flex flex-col gap-1 py-2">
                    <span
                      className={cn(
                        "text-xs font-semibold uppercase tracking-wide",
                        solid ? "text-[#8a7355]" : "text-[#c9a961]",
                      )}
                    >
                      {item.label}
                    </span>
                    {item.children.map((c) => (
                      <Link
                        key={c.href}
                        href={c.href}
                        {...("external" in c && c.external
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        className={cn(
                          "rounded-lg px-3 py-2",
                          solid
                            ? "text-neutral-800 hover:bg-[#f5efe4]"
                            : "text-neutral-200 hover:bg-white/10",
                        )}
                        onClick={() => setOpen(false)}
                      >
                        {c.label}
                      </Link>
                    ))}
                  </div>
                );
              }
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-lg px-3 py-2.5 text-sm font-medium",
                    solid
                      ? active
                        ? "bg-neutral-950 text-white"
                        : "text-neutral-800 hover:bg-[#f5efe4]"
                      : active
                        ? "bg-white text-neutral-950"
                        : "text-neutral-200 hover:bg-white/10",
                  )}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={SITE.reachOut}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 rounded-full border-2 border-[#c9a961] bg-[#fbf9f4] px-4 py-3 text-center text-sm font-semibold text-neutral-950"
              onClick={() => setOpen(false)}
            >
              Reach Out
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
