import type { ProgramStatus } from "@/content/programs";
import { cx } from "@/lib/utils";

/**
 * Program status badge. The look changes with the status so that
 * "Launching Soon" and "Coming Soon" are never confused with "Active".
 */
export function StatusPill({
  status,
  className,
}: {
  status: ProgramStatus;
  className?: string;
}) {
  const base =
    "inline-flex items-center gap-2 whitespace-nowrap rounded-full px-3 py-1.5 font-mono text-[0.6875rem] uppercase leading-none tracking-[0.12em]";

  if (status === "Coming Soon") {
    return (
      <span className={cx(base, "border border-dashed border-current", className)}>
        <span className="h-1.5 w-1.5 rounded-full border border-current" aria-hidden="true" />
        Coming Soon
      </span>
    );
  }

  return (
    <span
      className={cx(
        base,
        status === "Active" ? "bg-teal text-ink" : "bg-ink text-cream",
        className,
      )}
    >
      <span className="relative grid h-1.5 w-1.5 place-items-center" aria-hidden="true">
        <span
          className={cx(
            "absolute h-1.5 w-1.5 rounded-full",
            status === "Active" ? "bg-ink" : "bg-coral",
          )}
          style={{ animation: "pulse-dot 2s ease-out infinite" }}
        />
        <span
          className={cx(
            "h-1.5 w-1.5 rounded-full",
            status === "Active" ? "bg-ink" : "bg-coral",
          )}
        />
      </span>
      {status}
    </span>
  );
}
