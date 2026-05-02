"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const IELTS_IMG =
  "https://drkhalidhakeem.com/wp-content/uploads/2025/05/IELTS-ACADEMIC-PREPARATION.jpg";

export function IeltsSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const decor = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);

  return (
    <section
      ref={ref}
      id="ielts"
      className="relative overflow-hidden border-y border-[#e7e5e4] bg-white py-20 md:py-28"
    >
      <motion.div
        style={{ y: decor }}
        className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-[#f5efe4] blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-2 overflow-hidden rounded-[1.75rem] border border-[#e7e5e4] shadow-md lg:order-1"
          >
            <Image
              src={IELTS_IMG}
              alt="IELTS preparation course"
              width={940}
              height={788}
              className="h-auto w-full object-cover"
            />
          </motion.div>

          <div className="order-1 space-y-6 lg:order-2">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8a7355]">
              Mother Hajrah Foundation
            </p>
            <h2 className="font-serif text-3xl font-bold leading-tight text-neutral-950 md:text-[2.15rem]">
              Free two-month IELTS preparation
            </h2>
            <p className="leading-relaxed text-neutral-600">
              A <strong className="text-neutral-950">free, two-month</strong> course designed to build skills and
              confidence for the IELTS exam—quality preparation without financial barriers.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/mother-hajrah-foundation#ielts"
                className="inline-flex rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
              >
                Program details
              </Link>
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSdblTyt6P-unftr7o7jir7saq0FTDvAhHPCAnKPh3ybW4Eqwg/viewform"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex rounded-full border-2 border-[#c9a961] bg-[#fbf9f4] px-5 py-2.5 text-sm font-semibold text-neutral-950 transition hover:bg-[#e8dcc4]/40"
              >
                Register ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
