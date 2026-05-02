import Link from "next/link";
import { NAV_LINKS, SITE, SOCIAL } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-[#e7e5e4] bg-neutral-950 text-neutral-300">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-16 md:grid-cols-3 md:px-10">
        <div>
          <h2 className="font-serif text-lg font-semibold text-white">Quick links</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {NAV_LINKS.map((item) =>
              "children" in item ? null : (
                <li key={item.href}>
                  <Link href={item.href} className="transition hover:text-[#e8dcc4]">
                    {item.label}
                  </Link>
                </li>
              ),
            )}
            <li>
              <Link href="/career-counsellor" className="transition hover:text-[#e8dcc4]">
                Career Counselling
              </Link>
            </li>
            <li>
              <a
                href="https://guidedpeakcareerconsultancy.drkhalidhakeem.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-[#e8dcc4]"
              >
                Guided Counselling
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-serif text-lg font-semibold text-white">Contact</h2>
          <p className="mt-5 text-sm text-neutral-200">{SITE.name}</p>
          <p className="mt-3 text-sm">
            <a href={`mailto:${SITE.email}`} className="text-[#e8dcc4] hover:underline">
              {SITE.email}
            </a>
          </p>
        </div>
        <div>
          <h2 className="font-serif text-lg font-semibold text-white">Follow</h2>
          <ul className="mt-5 flex flex-wrap gap-2.5 text-sm">
            {SOCIAL.map((s) => (
              <li key={s.href}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-neutral-700 px-3 py-1.5 transition hover:border-[#c9a961] hover:text-[#f5efe4]"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-neutral-800">
        <div className="mx-auto max-w-7xl px-5 py-8 text-center text-xs text-neutral-500 md:px-10">
          <p>
            Copyright © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
