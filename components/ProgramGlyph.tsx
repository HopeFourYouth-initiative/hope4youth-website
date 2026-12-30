/**
 * A small custom symbol for each program, built from the site's
 * "thread and dots" visual language. Purely decorative.
 */
export function ProgramGlyph({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      {slug === "care-in-kits" && (
        <g {...common}>
          {/* a kit, tied with a thread */}
          <path d="M22 50h76v48H22z" />
          <path d="M16 36h88v14H16z" />
          <path d="M60 36v62" />
          <path d="M60 36c-6-16-26-18-26-6s18 8 26 6c8 2 26 6 26-6s-20-10-26 6" />
        </g>
      )}
      {slug === "pathways-to-care" && (
        <g {...common}>
          {/* a winding path between two points */}
          <path d="M22 98c0-30 32-18 38-38S44 30 60 22c14-6 38 0 38 0" />
          <circle cx="22" cy="98" r="7" fill="currentColor" stroke="none" />
          <circle cx="98" cy="22" r="9" />
        </g>
      )}
      {slug === "unmuted" && (
        <g {...common}>
          {/* a voice carrying outward */}
          <circle cx="30" cy="60" r="8" fill="currentColor" stroke="none" />
          <path d="M50 42c8 10 8 26 0 36" />
          <path d="M66 30c14 18 14 42 0 60" />
          <path d="M82 18c20 26 20 58 0 84" />
        </g>
      )}
      {slug === "mindwise" && (
        <g {...common}>
          {/* an open book with a spark of understanding */}
          <path d="M60 46c-10-8-24-10-40-8v52c16-2 30 0 40 8 10-8 24-10 40-8V38c-16-2-30 0-40 8z" />
          <path d="M60 46v52" />
          <path d="M60 10v14M46 16l6 9M74 16l-6 9" />
        </g>
      )}
    </svg>
  );
}
