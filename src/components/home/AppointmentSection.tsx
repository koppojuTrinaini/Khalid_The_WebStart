"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { SITE } from "@/lib/site-data";

export function AppointmentSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const shift = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section ref={ref} className="relative overflow-hidden py-20 md:py-28">
      <motion.div
        style={{ y: shift }}
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_50%_120%,rgba(201,169,97,0.2),transparent_55%)]"
      />
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(201,169,97,0.12)_0%,transparent_45%)]" />

      <div className="relative mx-auto max-w-3xl px-5 text-center md:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-3xl font-bold text-white md:text-4xl"
        >
          Book an appointment
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          className="mx-auto mt-6 h-px w-20 origin-center bg-gradient-to-r from-transparent via-[#c9a961] to-transparent"
        />
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.06 }}
          className="mt-6 text-lg text-neutral-300"
        >
          Schedule time to discuss plans, research direction, or career questions—confidential and
          collaborative.
        </motion.p>
        <motion.a
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          href={SITE.reachOut}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex rounded-full border-2 border-[#c9a961] bg-[#fbf9f4] px-9 py-3.5 text-sm font-semibold text-neutral-950 shadow-lg transition hover:bg-[#e8dcc4]"
        >
          Open calendar
        </motion.a>
      </div>
    </section>
  );
}
