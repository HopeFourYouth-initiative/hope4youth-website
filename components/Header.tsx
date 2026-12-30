"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { mainNav, forms, site } from "@/content/site";
import { audiences } from "@/content/audiences";
import { Logo } from "./Logo";
import { FormButton } from "./Button";
import { colorVar, cx, pad } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false); // mobile full-screen menu
  const [panelOpen, setPanelOpen] = useState(false); // desktop "Partner With Us" panel
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);
  const panelWrapRef = useRef<HTMLLIElement>(null);

  // Close menus whenever the page changes
  useEffect(() => {
    setMenuOpen(false);
    setPanelOpen(false);
  }, [pathname]);

  // Hide header when scrolling down, show when scrolling up; update progress line
  useEffect(() => {
    let lastY = window.scrollY;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      }
      setScrolled(y > 24);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 320);
        lastY = y;
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Lock page scroll while the mobile menu is open; Escape closes menus
  useEffect(() => {
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setPanelOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  // Click outside closes the desktop panel
  useEffect(() => {
    if (!panelOpen) return;
    const onDown = (e: PointerEvent) => {
      if (panelWrapRef.current && !panelWrapRef.current.contains(e.target as Node)) {
        setPanelOpen(false);
      }
    };
    window.addEventListener("pointerdown", onDown);
    return () => window.removeEventListener("pointerdown", onDown);
  }, [panelOpen]);

  const isActive = (href: string) =>
    pathname === href || pathname === href.slice(0, -1) || pathname.startsWith(href);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-cream"
      >
        Skip to main content
      </a>

      <header
        className={cx(
          "fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          hidden && !menuOpen && !panelOpen ? "-translate-y-full" : "translate-y-0",
        )}
      >
        <div
          className={cx(
            "relative transition-colors duration-300",
            scrolled || panelOpen
              ? "bg-cream/90 backdrop-blur-md"
              : "bg-transparent",
            menuOpen && "!bg-transparent !backdrop-blur-none",
          )}
        >
          <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
            <Link
              href="/"
              aria-label="Hope4Youth — home"
              className={cx("relative z-[60] transition-colors", menuOpen && "on-dark text-cream")}
            >
              <Logo hideWordmark={menuOpen} />
            </Link>

            {/* ---------- Desktop navigation ---------- */}
            <nav aria-label="Main" className="hidden min-[1120px]:block">
              <ul className="flex items-center gap-7 text-[0.9375rem] font-medium">
                {mainNav.map((item) =>
                  item.hasAudienceMenu ? (
                    <li
                      key={item.href}
                      ref={panelWrapRef}
                      onMouseEnter={() => setPanelOpen(true)}
                      onMouseLeave={() => setPanelOpen(false)}
                    >
                      <button
                        type="button"
                        aria-expanded={panelOpen}
                        aria-controls="audience-panel"
                        onClick={() => setPanelOpen((v) => !v)}
                        className="link-grow flex items-center gap-1.5 py-6"
                        aria-current={isActive(item.href) || pathname.startsWith("/for/") ? "page" : undefined}
                      >
                        {item.label}
                        <svg
                          width="10"
                          height="10"
                          viewBox="0 0 10 10"
                          aria-hidden="true"
                          className={cx(
                            "transition-transform duration-500",
                            panelOpen && "rotate-180",
                          )}
                        >
                          <path d="M1.5 3.5 5 7l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                      </button>

                      <AnimatePresence>
                        {panelOpen && (
                          <motion.div
                            id="audience-panel"
                            initial={{ opacity: 0, y: -12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            transition={{ duration: 0.45, ease: EASE }}
                            className="absolute inset-x-0 top-full border-y border-ink/10 bg-cream shadow-[0_30px_60px_-30px_rgba(34,30,58,0.25)]"
                          >
                            <div className="wrap grid grid-cols-12 gap-8 py-10">
                              <div className="col-span-4 flex flex-col justify-between gap-8 pr-8">
                                <div>
                                  <p className="eyebrow text-ink-soft">Partner With Us</p>
                                  <p className="serif mt-3 text-[1.75rem] leading-[1.1]">
                                    One page for every kind of partner.
                                  </p>
                                </div>
                                <div className="flex flex-wrap items-center gap-4">
                                  <FormButton form="partner" small />
                                  <Link href="/partner/" className="link-line text-sm font-semibold">
                                    Partnership overview
                                  </Link>
                                </div>
                              </div>
                              <ul className="col-span-8 grid grid-cols-2 gap-x-10">
                                {audiences.map((a, i) => (
                                  <motion.li
                                    key={a.slug}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, ease: EASE, delay: 0.04 * i }}
                                  >
                                    <Link
                                      href={`/for/${a.slug}/`}
                                      className="group flex items-baseline gap-4 border-b border-ink/10 py-3.5"
                                    >
                                      <span className="eyebrow w-6 text-ink-soft">{pad(i + 1)}</span>
                                      <span className="flex-1 text-base font-medium transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1.5">
                                        {a.title}
                                      </span>
                                      <span
                                        aria-hidden="true"
                                        className="h-2.5 w-2.5 flex-none scale-0 self-center rounded-full transition-transform duration-500 group-hover:scale-100"
                                        style={{ background: colorVar(a.color) }}
                                      />
                                    </Link>
                                  </motion.li>
                                ))}
                              </ul>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </li>
                  ) : (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="link-grow py-2"
                        aria-current={isActive(item.href) ? "page" : undefined}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ),
                )}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              <FormButton form="partner" small className="hidden sm:inline-flex" variant={menuOpen ? "cream" : "ink"} />

              {/* ---------- Mobile menu button ---------- */}
              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className={cx(
                  "relative z-[60] flex h-11 items-center gap-3 rounded-full border-[1.5px] border-current pl-4 pr-3.5 text-sm font-semibold min-[1120px]:hidden",
                  menuOpen && "on-dark text-cream",
                )}
              >
                <span>{menuOpen ? "Close" : "Menu"}</span>
                <span className="relative block h-3 w-5" aria-hidden="true">
                  <span
                    className={cx(
                      "absolute left-0 h-[1.5px] w-5 bg-current transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      menuOpen ? "top-1/2 rotate-45" : "top-0.5",
                    )}
                  />
                  <span
                    className={cx(
                      "absolute left-0 h-[1.5px] w-5 bg-current transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
                      menuOpen ? "top-1/2 -rotate-45" : "top-[9px]",
                    )}
                  />
                </span>
              </button>
            </div>
          </div>

          {/* Scroll progress line */}
          <div
            ref={progressRef}
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-coral"
          />
        </div>
      </header>

      {/* ---------- Mobile full-screen menu (sits just beneath the header bar) ---------- */}
      <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              initial={{ clipPath: "circle(0% at calc(100% - 3rem) 2.25rem)" }}
              animate={{ clipPath: "circle(150% at calc(100% - 3rem) 2.25rem)" }}
              exit={{ clipPath: "circle(0% at calc(100% - 3rem) 2.25rem)" }}
              transition={{ duration: 0.8, ease: EASE }}
              className="on-dark fixed inset-0 z-40 overflow-y-auto bg-ink text-cream"
            >
              <div className="wrap flex min-h-full flex-col gap-10 pb-10 pt-28">
                <nav aria-label="Mobile">
                  <ul>
                    <motion.li
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, ease: EASE, delay: 0.15 }}
                    >
                      <Link href="/" className="display block py-1.5 text-[clamp(2rem,9vw,3.25rem)]">
                        Home
                      </Link>
                    </motion.li>
                    {mainNav.map((item, i) => (
                      <motion.li
                        key={item.href}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, ease: EASE, delay: 0.2 + i * 0.05 }}
                      >
                        <Link
                          href={item.href}
                          className={cx(
                            "display block py-1.5 text-[clamp(2rem,9vw,3.25rem)]",
                            isActive(item.href) && "italic text-coral",
                          )}
                        >
                          {item.label}
                        </Link>
                        {item.hasAudienceMenu && (
                          <ul className="mb-4 mt-2 grid gap-x-8 border-l border-cream/25 pl-5 sm:grid-cols-2">
                            {audiences.map((a, j) => (
                              <li key={a.slug}>
                                <Link
                                  href={`/for/${a.slug}/`}
                                  className="flex items-baseline gap-3 py-2 text-[0.9375rem] text-cream/85"
                                >
                                  <span className="eyebrow text-cream/50">{pad(j + 1)}</span>
                                  {a.shortTitle}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </motion.li>
                    ))}
                  </ul>
                </nav>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.55 }}
                  className="mt-auto flex flex-col gap-6 border-t border-cream/20 pt-8"
                >
                  <div className="flex flex-wrap gap-3">
                    <FormButton form="partner" variant="coral" />
                    <FormButton form="volunteer" variant="outline" />
                  </div>
                  <a href={`mailto:${site.email}`} className="link-line w-fit text-sm">
                    {site.email}
                  </a>
                  <p className="sr-only">{forms.partner.description}</p>
                </motion.div>
              </div>
            </motion.div>
          )}
      </AnimatePresence>
    </>
  );
}
