import { crisisNote } from "@/content/site";
import { cx } from "@/lib/utils";

/** Turns "988" and "911" in the approved wording into tap-to-call links. */
function withPhoneLinks(text: string) {
  return text.split(/(988|911)/).map((part, i) =>
    part === "988" || part === "911" ? (
      <a key={i} href={`tel:${part}`} className="font-semibold underline decoration-[1.5px] underline-offset-[3px]">
        {part}
      </a>
    ) : (
      part
    ),
  );
}

export function CrisisNote({
  variant = "long",
  className,
  headingClassName,
}: {
  variant?: "long" | "short";
  className?: string;
  headingClassName?: string;
}) {
  const note = crisisNote[variant];
  return (
    <p className={cx("leading-relaxed", className)}>
      <strong className={cx("font-semibold", headingClassName)}>{note.heading}</strong> {withPhoneLinks(note.text)}
    </p>
  );
}
