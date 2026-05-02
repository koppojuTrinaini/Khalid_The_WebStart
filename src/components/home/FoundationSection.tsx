"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const IMG =
  "https://drkhalidhakeem.com/wp-content/uploads/2024/11/HAJRAH-1.png.webp";

export function FoundationSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);

  return (
    <section
      ref={ref}
      className="relative overflow-hidden border-y border-[#e7e5e4] bg-white py-20 md:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_100%_0%,rgba(201,169,97,0.08),transparent)]" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#8a7355]">
            Giving back
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-neutral-950 md:text-[2.35rem]">
            Mother Hajrah Foundation
          </h2>
        </motion.div>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            style={{ y: imgY }}
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-[1.75rem] border border-[#e7e5e4] bg-[#fafaf9] shadow-lg shadow-neutral-900/5"
          >
            <Image
              src={IMG}
              alt="Mother Hajrah Foundation"
              width={1280}
              height={904}
              className="h-auto w-full object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg leading-relaxed text-neutral-700">
              Founded by Dr. Khalid R. Hakeem in memory of Late Hajrah Begum—supporting the poor,
              orphans, and underprivileged with dignity and care.
            </p>
            <p className="leading-relaxed text-neutral-600">
              Healthcare access for all: assistance for those who cannot afford treatment, and programs
              guided by the compassion Hajrah Begum embodied.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="https://forms.gle/sR8T98KAF8djPrV8A"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-full border-2 border-neutral-950 bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
              >
                Join Foundation ↗
              </a>
              <a
                href="https://forms.gle/q1CAkL7Mp4iimiGu5"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-full border-2 border-[#c9a961] bg-[#fbf9f4] px-5 py-2.5 text-sm font-semibold text-neutral-950 transition hover:bg-[#e8dcc4]/50"
              >
                Apply Scholarship ↗
              </a>
              <Link
                href="/mother-hajrah-foundation"
                className="inline-flex items-center text-sm font-semibold text-[#8a7355] underline-offset-4 hover:underline"
              >
                Foundation page →
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
