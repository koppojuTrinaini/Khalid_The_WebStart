"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { SITE } from "@/lib/site-data";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const ySlow = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const yMid = useTransform(scrollYProgress, [0, 1], ["0%", "32%"]);
  const yFast = useTransform(scrollYProgress, [0, 1], ["0%", "48%"]);
  const rotateGlow = useTransform(scrollYProgress, [0, 1], [0, 8]);
  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const decorY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const bottomFade = useTransform(scrollYProgress, [0, 1], ["0%", "24%"]);

  return (
    <section
      ref={ref}
      className="relative isolate min-h-[100svh] overflow-hidden bg-[#fafaf9]"
    >
      {/* Parallax decorative layers — light gold + white */}
      <motion.div
        style={{ y: ySlow }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_65%_at_75%_10%,rgba(201,169,97,0.14),transparent_55%),radial-gradient(ellipse_55%_45%_at_10%_85%,rgba(232,220,196,0.35),transparent_50%)]"
      />

      <motion.div
        style={{ y: yMid }}
        className="pointer-events-none absolute -left-[18%] top-[18%] h-[min(88vw,680px)] w-[min(88vw,680px)] rounded-full bg-[#f5efe4]/90 blur-[90px]"
      />

      <motion.div
        style={{ y: yFast, rotate: rotateGlow }}
        className="pointer-events-none absolute -right-[12%] bottom-[-8%] h-[min(75vw,560px)] w-[min(75vw,560px)] rounded-full bg-[#e8dcc4]/50 blur-[85px]"
      />

      <motion.div
        style={{ y: decorY }}
        className="pointer-events-none absolute right-[8%] top-[22%] h-40 w-40 rounded-full border border-[#c9a961]/25 bg-white/60 shadow-[0_0_60px_-10px_rgba(201,169,97,0.35)]"
      />

      <motion.div
        style={{ y: bottomFade }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#fafaf9] via-[#fafaf9]/70 to-transparent"
      />

      <div className="relative z-10 mx-auto grid min-h-[100svh] max-w-[1400px] grid-cols-1 items-center gap-12 px-5 pb-24 pt-28 md:px-10 lg:grid-cols-12 lg:gap-10 lg:pb-16 lg:pt-28">
        <motion.div
          style={{ opacity: textOpacity }}
          className="relative lg:col-span-6 xl:col-span-6"
        >
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#e8dcc4] bg-white/90 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-neutral-600 shadow-sm"
          >
            Professor · Research · Careers
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-[clamp(2.25rem,5vw,3.5rem)] font-bold leading-[1.08] tracking-tight text-neutral-950"
          >
            Dr. Khalid{" "}
            <span className="bg-gradient-to-r from-neutral-950 via-[#8a7355] to-[#c9a961] bg-clip-text text-transparent">
              Rehman Hakeem
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mt-6 max-w-lg text-lg leading-relaxed text-neutral-600"
          >
            Botany professor, environmental scientist, and career strategist—bridging rigorous research
            with human-centered mentoring for lasting impact.
          </motion.p>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.18, duration: 0.45 }}
            className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-sm text-neutral-500"
          >
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-neutral-950" />
              Research leadership
            </li>
            <li className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#c9a961]" />
              Career coaching
            </li>
          </motion.ul>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.45 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link
              href="/journey"
              className="group inline-flex items-center gap-2 rounded-full bg-neutral-950 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-neutral-900/15 transition hover:bg-neutral-800"
            >
              Explore journey
              <span aria-hidden className="transition group-hover:translate-x-1">
                →
              </span>
            </Link>
            <a
              href={SITE.reachOut}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#c9a961]/80 bg-white px-6 py-3.5 text-sm font-semibold text-neutral-950 transition hover:border-[#c9a961] hover:bg-[#fbf9f4]"
            >
              Book a conversation
            </a>
          </motion.div>
        </motion.div>

        <div className="relative flex min-h-[380px] justify-center lg:col-span-6 lg:min-h-[520px] lg:justify-end">
          <motion.div
            style={{ y: portraitY }}
            className="relative w-full max-w-[420px] lg:max-w-[460px]"
          >
            <div className="absolute -right-4 -top-4 h-full w-full rounded-[2rem] border border-[#e8dcc4] bg-[#f5efe4]/80" />
            <div className="relative overflow-hidden rounded-[2rem] border border-neutral-200 bg-white shadow-[0_32px_80px_-24px_rgba(0,0,0,0.12)]">
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src={SITE.heroPortrait}
                  alt="Dr. Khalid Rehman Hakeem"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 460px"
                  className="object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-neutral-950/20 via-transparent to-transparent" />
              </div>
              <p className="border-t border-[#e8dcc4] bg-[#fbf9f4] px-4 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-600">
                Professor · KAU
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.75, duration: 0.5 }}
        className="pointer-events-none absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.35em] text-neutral-400"
      >
        <span>Scroll</span>
        <span className="block h-10 w-px bg-gradient-to-b from-[#c9a961]/70 to-transparent" />
      </motion.div>
    </section>
  );
}
