import type { TeamMember } from "@/content/team";
import type { BrandColor } from "@/content/programs";
import { colorVar, cx, initials } from "@/lib/utils";
import { TeamPhoto } from "./TeamPhoto";

/** A team member's photo, with the liquid colour-reveal interaction. */
export function MemberPortrait({
  member,
  className,
  priority,
}: {
  member: TeamMember;
  className?: string;
  priority?: boolean;
}) {
  if (!member.photo || !member.photoSize) return <Monogram name={member.name} color={member.color} className={className} />;
  return (
    <TeamPhoto
      src={member.photo}
      width={member.photoSize[0]}
      height={member.photoSize[1]}
      name={member.name}
      title={member.title}
      className={className}
      priority={priority}
    />
  );
}

/** Brand-coloured initials, used for people without a photo (Adult Advisory Board). */
export function Monogram({ name, color, className }: { name: string; color: BrandColor; className?: string }) {
  return (
    <div
      className={cx("relative grid aspect-square w-full place-items-center overflow-hidden rounded-full text-ink", className)}
      style={{ background: colorVar(color) }}
      role="img"
      aria-label={`Initials of ${name}`}
    >
      <span
        aria-hidden="true"
        className="absolute inset-[9%] rounded-full border border-ink/15"
      />
      <span className="display text-[clamp(2rem,4.6vw,3.25rem)] italic" aria-hidden="true">
        {initials(name)}
      </span>
    </div>
  );
}
