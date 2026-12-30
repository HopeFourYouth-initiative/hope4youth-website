import Link from "next/link";
import type { ReactNode } from "react";
import { forms, type FormKey } from "@/content/site";
import { cx } from "@/lib/utils";

type Variant = "ink" | "coral" | "cream" | "outline";

function Arrow({ external }: { external: boolean }) {
  return (
    <span className="btn-arrow" aria-hidden="true">
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        style={{ transform: external ? "rotate(0deg)" : "rotate(45deg)" }}
      >
        <path
          d="M3 11 11 3M4.5 3H11v6.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

/**
 * The site's button. Internal links (starting with "/") navigate within the site.
 * External links (https://, mailto:) open in a new tab and are announced as such.
 */
export function Button({
  href,
  children,
  variant = "ink",
  small = false,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  small?: boolean;
  className?: string;
}) {
  const classes = cx(
    "btn",
    variant !== "ink" && `btn-${variant}`,
    small && "btn-sm",
    className,
  );
  const isInternal = href.startsWith("/");
  const isMail = href.startsWith("mailto:");

  if (isInternal) {
    return (
      <Link href={href} className={classes}>
        <span>{children}</span>
        <Arrow external={false} />
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={classes}
      {...(isMail ? {} : { target: "_blank", rel: "noopener noreferrer" })}
    >
      <span>
        {children}
        {!isMail && <span className="sr-only"> (opens in a new tab)</span>}
      </span>
      <Arrow external />
    </a>
  );
}

/** A button that opens one of the Google Forms defined in content/site.ts. */
export function FormButton({
  form,
  label,
  variant = "ink",
  small,
  className,
}: {
  form: FormKey;
  label?: string;
  variant?: Variant;
  small?: boolean;
  className?: string;
}) {
  return (
    <Button
      href={forms[form].url}
      variant={variant}
      small={small}
      className={className}
    >
      {label ?? forms[form].label}
    </Button>
  );
}
