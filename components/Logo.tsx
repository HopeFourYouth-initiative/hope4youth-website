import { site } from "@/content/site";
import { asset, cx } from "@/lib/utils";

/**
 * OFFICIAL LOGO (files are listed in content/site.ts — the artwork is never edited).
 *
 * <Logo />              horizontal lock-up for the header: icon beside the wordmark
 * <Logo hideWordmark /> icon only (used when the header sits on the dark menu)
 * <LogoBadge />         the circular badge (footer, About page, partner diagram)
 */
export function Logo({ className, hideWordmark = false }: { className?: string; hideWordmark?: boolean }) {
  const { icon, wordmark } = site.logo;
  return (
    <span className={cx("inline-flex items-center gap-2.5", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(icon.src)}
        alt=""
        width={icon.width}
        height={icon.height}
        className="h-9 w-auto flex-none min-[400px]:h-11"
        fetchPriority="high"
      />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(wordmark.src)}
        alt={site.logo.alt}
        width={wordmark.width}
        height={wordmark.height}
        className={cx(
          "h-[2.15rem] w-auto flex-none transition-opacity duration-300 min-[400px]:h-[2.6rem]",
          hideWordmark && "opacity-0",
        )}
        fetchPriority="high"
      />
    </span>
  );
}

/** The circular badge. On dark backgrounds it already sits on its own white circle. */
export function LogoBadge({
  className,
  alt = site.logo.alt,
  lazy = true,
}: {
  className?: string;
  alt?: string;
  lazy?: boolean;
}) {
  const { badge } = site.logo;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={asset(badge.src)}
      alt={alt}
      width={badge.width}
      height={badge.height}
      loading={lazy ? "lazy" : undefined}
      decoding="async"
      className={cx("h-auto", className)}
    />
  );
}
