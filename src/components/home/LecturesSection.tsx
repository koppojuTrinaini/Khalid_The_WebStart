"use client";

import { motion } from "framer-motion";
import { LECTURE_VIDEOS } from "@/lib/site-data";

export function LecturesSection() {
  return (
    <section className="relative overflow-hidden border-t border-[#e7e5e4] bg-white py-20 md:py-28">
      <div className="pointer-events-none absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-[#e8dcc4] to-transparent" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-neutral-500">
              Video
            </p>
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-2 font-serif text-3xl font-bold text-neutral-950 md:text-4xl"
            >
              Latest lectures
            </motion.h2>
            <p className="mt-3 max-w-xl text-neutral-600">
              Talks and sessions from the channel—research, careers, and environmental themes.
            </p>
          </div>
          <a
            href="http://www.youtube.com/@dr.khalidhakeem"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-neutral-950 px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-neutral-800"
          >
            YouTube channel
          </a>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {LECTURE_VIDEOS.map((src, i) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="aspect-video overflow-hidden rounded-2xl border border-[#e7e5e4] bg-neutral-100 shadow-md"
            >
              <iframe
                title={`Lecture ${i + 1}`}
                src={src}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
