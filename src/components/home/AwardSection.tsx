"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const AWARD_IMG =
  "https://drkhalidhakeem.com/wp-content/uploads/2025/10/WhatsApp-Image-2025-10-05-at-09.58.32_c51fb461.jpg";

export function AwardSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["12%", "-12%"]);
  const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);

  return (
    <section ref={ref} id="ieti-award" className="relative overflow-hidden bg-[#fbf9f4] py-20 md:py-28">
      <motion.div
        style={{ y: glowY }}
        className="pointer-events-none absolute left-1/4 top-0 h-56 w-56 -translate-x-1/2 rounded-full bg-[#e8dcc4]/70 blur-[70px]"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:grid-cols-2 md:gap-16 md:px-10 lg:gap-20">
        <motion.div
          style={{ y: imgY }}
          className="relative overflow-hidden rounded-[1.75rem] border border-[#e7e5e4] bg-white shadow-xl shadow-neutral-900/10"
        >
          <Image
            src={AWARD_IMG}
            alt="IETI James Crabbe Award"
            width={1600}
            height={1116}
            className="h-auto w-full object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </motion.div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8a7355]">
            Recognition
          </p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-3 font-serif text-3xl font-bold leading-tight text-neutral-950 md:text-[2.15rem]"
          >
            IETI James Crabbe Award
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.05 }}
            className="mt-5 leading-relaxed text-neutral-600"
          >
            Prof. (Dr.) Khalid Rehman Hakeem received the{" "}
            <strong className="text-neutral-950">
              2nd 2025 IETI James Crabbe Award for Life and Environmental Sciences
            </strong>{" "}
            — honoring interdisciplinary research and lasting contributions to environmental and life sciences.
          </motion.p>
          <motion.a
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            href="https://www.ieti.net/news/detail.aspx?id=435"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex rounded-full border-2 border-[#c9a961] bg-white px-6 py-2.5 text-sm font-semibold text-neutral-950 transition hover:bg-[#f5efe4]"
          >
            Official announcement ↗
          </motion.a>
        </div>
      </div>
    </section>
  );
}
