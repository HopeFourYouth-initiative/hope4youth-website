import Link from "next/link";
import { forms, mainNav, notProvided, site, socials, SITE_VERSION } from "@/content/site";
import { audiences } from "@/content/audiences";
import { Draw } from "./motion/Draw";
import { LogoBadge } from "./Logo";
import { CrisisNote } from "./CrisisNote";

export function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden bg-ink text-cream">
      <div className="wrap relative grid gap-14 pb-10 pt-20 md:grid-cols-12 md:pt-28">
        <div className="md:col-span-5">
          <LogoBadge className="mb-8 w-24 md:w-28" />
          <p className="eyebrow text-cream/60">{site.descriptor}</p>
          <p className="serif mt-5 max-w-[22ch] text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.08]">
            Youth-led. Turning awareness into community-based action.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="link-line mt-8 inline-block break-all text-lg"
          >
            {site.email}
          </a>
          <p className="mt-2 text-sm text-cream/60">{site.location}</p>
        </div>

        <nav aria-label="Footer — pages" className="md:col-span-2">
          <p className="eyebrow mb-5 text-cream/60">Explore</p>
          <ul className="space-y-2.5">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-grow">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer — who we work with" className="md:col-span-3">
          <p className="eyebrow mb-5 text-cream/60">Who we work with</p>
          <ul className="space-y-2.5">
            {audiences.map((a) => (
              <li key={a.slug}>
                <Link href={`/for/${a.slug}/`} className="link-grow">
                  {a.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2">
          <p className="eyebrow mb-5 text-cream/60">Forms</p>
          <ul className="space-y-2.5">
            {Object.values(forms).map((f) => (
              <li key={f.url}>
                <a href={f.url} target="_blank" rel="noopener noreferrer" className="link-grow">
                  {f.label}
                  <span aria-hidden="true"> ↗</span>
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>

          <p className="eyebrow mb-4 mt-10 text-cream/60">Social</p>
          <p className="text-sm">{site.socialHandle}</p>
          <ul className="mt-2 space-y-1.5 text-sm">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-grow inline-block py-1"
                  aria-label={`Hope4Youth on ${s.name} (opens in a new tab)`}
                >
                  {s.name}
                  <span aria-hidden="true"> ↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Giant wordmark with a thread running through it */}
      <div className="relative select-none" aria-hidden="true">
        <Draw className="pointer-events-none absolute inset-0" start="top 95%" duration={2.4}>
          <svg viewBox="0 0 1440 260" preserveAspectRatio="none" className="h-full w-full" fill="none">
            <path
              data-draw
              pathLength={1}
              strokeDasharray="1 2"
              d="M-20 190 C 260 40, 420 250, 720 130 S 1180 20, 1460 150"
              stroke="var(--color-coral)"
              strokeOpacity="0.6"
              strokeWidth="2.5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </Draw>
        <p className="display wrap whitespace-nowrap text-center text-[clamp(3.5rem,17.5vw,17rem)] leading-[0.8] text-cream/[0.09]">
          Hope4Youth
        </p>
      </div>

      <div className="wrap relative border-t border-cream/15 pb-10 pt-8">
        <div className="grid gap-4 text-[0.8125rem] leading-relaxed text-cream/70 md:grid-cols-12">
          <div className="md:col-span-7">
            <CrisisNote variant="short" headingClassName="text-cream" />
            <p className="mt-2">{notProvided}</p>
          </div>
          <p className="md:col-span-5 md:text-right">
            © {new Date().getFullYear()} Hope4Youth — a youth-led nonprofit initiative.
          </p>
        </div>
      </div>
      {/* Version label — decorative, never interactive */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 right-3 select-none font-mono text-[0.625rem] tracking-[0.08em] text-cream/25"
      >
        {SITE_VERSION}
      </span>
    </footer>
  );
}
