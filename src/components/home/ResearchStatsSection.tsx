"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { RESEARCH_STATS } from "@/lib/site-data";

export function ResearchStatsSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const yDecor = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-[#fbf9f4] py-20 md:py-24">
      <motion.div
        style={{ y: yDecor }}
        className="pointer-events-none absolute right-[-15%] top-1/4 h-[min(70vw,480px)] w-[min(70vw,480px)] rounded-full bg-[#e8dcc4]/60 blur-[100px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center font-serif text-3xl font-bold text-neutral-950 md:text-4xl"
        >
          Research <span className="text-[#b8975c]">footprint</span>
        </motion.h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-neutral-600">
          Publications and edited volumes that shape environmental and life-science dialogue.
        </p>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {RESEARCH_STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="rounded-2xl border border-[#e8dcc4] bg-white p-8 text-center shadow-sm transition hover:border-[#c9a961]/50"
            >
              <p className="font-serif text-4xl font-bold tabular-nums text-neutral-950 md:text-[2.75rem]">
                {stat.value}
              </p>
              <p className="mt-3 text-sm font-medium text-neutral-600">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
