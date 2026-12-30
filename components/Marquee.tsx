import { cx } from "@/lib/utils";

const DOT_COLORS = ["bg-coral", "bg-teal", "bg-pink", "bg-periwinkle", "bg-yellow"];

/**
 * A slowly scrolling strip of phrases (pauses on hover, stays still for
 * visitors who prefer reduced motion). Screen readers get the phrases once.
 */
export function Marquee({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  const loop = [...items, ...items, ...items, ...items];
  return (
    <div className={cx("marquee overflow-hidden", className)}>
      <p className="sr-only">{items.join(". ")}.</p>
      <div className="marquee-track" aria-hidden="true">
        {loop.map((item, i) => (
          <span
            key={i}
            className="display flex items-center whitespace-nowrap text-[clamp(2rem,5vw,4.25rem)]"
          >
            <span className={i % 2 === 1 ? "italic" : ""}>{item}</span>
            <span
              className={cx(
                "mx-[0.6em] inline-block h-[0.28em] w-[0.28em] rounded-full",
                DOT_COLORS[i % DOT_COLORS.length],
              )}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
