import type { BrandColor } from "@/content/programs";

/** Prefixes a file path with the site's base path (needed for GitHub Pages). */
export function asset(path: string) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return `${base}${path}`;
}

/** Turns a brand color name into its CSS variable. */
export function colorVar(color: BrandColor) {
  return `var(--color-${color})`;
}

/** Joins class names, skipping empty ones. */
export function cx(...classes: (string | false | null | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}

/** Two-digit number, e.g. 3 -> "03". */
export function pad(n: number) {
  return String(n).padStart(2, "0");
}

/** Initials from a name, e.g. "Anshika Aindala" -> "AA". */
export function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
