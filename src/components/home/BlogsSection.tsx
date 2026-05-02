"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { TRENDING_BLOGS } from "@/lib/site-data";

export function BlogsSection() {
  return (
    <section className="relative border-t border-[#e7e5e4] bg-[#fafaf9] py-20 md:py-28">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_35%_at_50%_0%,rgba(201,169,97,0.08),transparent)]" />

      <div className="relative mx-auto max-w-7xl px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#8a7355]">
            Writing
          </p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-neutral-950 md:text-4xl">
            Trending blogs
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {TRENDING_BLOGS.map((post, i) => (
            <motion.article
              key={post.href}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#e7e5e4] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg hover:shadow-neutral-900/10"
            >
              <a
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                className="relative aspect-[16/10] overflow-hidden"
              >
                <Image
                  src={post.image}
                  alt=""
                  fill
                  className="object-cover transition duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </a>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-serif text-lg font-semibold leading-snug text-neutral-950">
                  <a
                    href={post.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#8a7355]"
                  >
                    {post.title}
                  </a>
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-600">{post.excerpt}</p>
                <a
                  href={post.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex text-sm font-semibold text-[#b8975c] hover:text-neutral-950"
                >
                  Read article →
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
