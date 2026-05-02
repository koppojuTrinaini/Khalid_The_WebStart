"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { TIMELINE } from "@/lib/site-data";

export function TimelineSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const yBg = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-y border-[#e7e5e4] bg-white py-20 md:py-28"
    >
      <motion.div
        style={{ y: yBg }}
        className="pointer-events-none absolute -right-24 top-20 h-80 w-80 rounded-full bg-[#f5efe4] blur-3xl"
      />

      <div className="relative mx-auto max-w-4xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#8a7355]">
            Milestones
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-neutral-950 md:text-[2.35rem]">
            Professional <span className="text-[#b8975c]">timeline</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-neutral-600">
            Research leadership, academic roles, and formative chapters across institutions.
          </p>
        </motion.div>

        <div className="relative mt-16 md:mt-20">
          <div className="absolute left-[13px] top-3 bottom-3 w-px bg-gradient-to-b from-[#c9a961] via-[#e8dcc4] to-transparent md:left-1/2 md:-translate-x-1/2" />
          <ul className="space-y-12 md:space-y-14">
            {TIMELINE.map((entry, i) => (
              <motion.li
                key={entry.period}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: Math.min(i * 0.04, 0.28) }}
                className="relative grid gap-3 pl-11 md:grid-cols-2 md:gap-10 md:pl-0"
              >
                <span className="absolute left-0 top-2 flex h-[22px] w-[22px] items-center justify-center rounded-full border-2 border-[#c9a961] bg-white shadow-sm md:left-1/2 md:-translate-x-1/2">
                  <span className="h-2 w-2 rounded-full bg-neutral-950" />
                </span>
                <div
                  className={
                    i % 2 === 0
                      ? "md:col-start-1 md:text-right md:pr-12"
                      : "md:col-start-2 md:pl-12"
                  }
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-[#8a7355]">
                    {entry.period}
                  </p>
                </div>
                <div
                  className={
                    i % 2 === 0
                      ? "md:col-start-2 md:border-l md:border-[#e7e5e4] md:pl-12"
                      : "md:col-start-1 md:border-r md:border-[#e7e5e4] md:pr-12 md:text-right"
                  }
                >
                  {entry.title && (
                    <h3 className="font-semibold leading-snug text-neutral-950">{entry.title}</h3>
                  )}
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">{entry.description}</p>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
