/**
 * PROGRAMS — edit this file to update program names, statuses, and descriptions.
 *
 * TO CHANGE A PROGRAM'S STATUS: edit the `status` line for that program.
 * Allowed values: "Launching Soon", "Coming Soon", "Active".
 * The status badge updates everywhere on the site automatically.
 *
 * IMPORTANT (as of Version 2): no program is active. Care in Kits is the only
 * program launching soon. Everything else is Coming Soon.
 */

export type ProgramStatus = "Launching Soon" | "Coming Soon" | "Active";
export type BrandColor = "coral" | "periwinkle" | "pink" | "teal" | "yellow";

export type Program = {
  slug: string; // used in the page address: /programs/<slug>/
  name: string;
  status: ProgramStatus;
  tagline: string;
  color: BrandColor;
  /** Which part of Hope4Youth's approach this program belongs to. */
  strand: string;
  /** Short summary shown in program lists. */
  summary: string;
  /** Full description paragraphs shown on the program page. */
  body: string[];
  /** Honest status note shown prominently on the program page. */
  notice: string;
  /** Extra bullet-list sections on the program page. */
  lists: { title: string; intro?: string; items: string[] }[];
  /** Optional infographic: the image plus its full text as accessible HTML. */
  infographic?: {
    src: string;
    width: number;
    height: number;
    alt: string;
    title: string;
    tagline: string;
    summary: string;
    flow: string[];
    includes: string[];
    distributedThrough: string[];
    note: string;
  };
  /** Optional paragraph about professional oversight. */
  oversight?: boolean;
  /** Optional decorative illustration (empty alt). */
  illustration?: { src: string; width: number; height: number };
};

export const programs: Program[] = [
  {
    slug: "care-in-kits",
    name: "Care in Kits",
    status: "Launching Soon",
    tagline: "Tools, resources, and support.",
    color: "coral",
    strand: "Practical resources",
    summary:
      "A hands-on service program providing research-informed well-being and resource kits to young people through trusted partner organizations.",
    body: [
      "Care in Kits is a hands-on service program providing research-informed well-being and resource kits to young people through trusted partner organizations. Hope4Youth chapters raise funds and host packing events; partner organizations (such as school counselors, youth clinics, grief centers, foster-care agencies, and shelters) decide kit contents and recipients.",
      "Potential kit contents include grounding activities, journals or creative-expression materials, guidance on talking to a trusted adult, and local partner-selected resources. The kits are intended to support young people alongside counselors, services, and relationships; they are not therapy or a substitute for professional care.",
      "The initial concept includes a School Support Edition, with possible future editions for grief centers, foster care, and community youth programs. Distribution is intended to occur privately through partner organizations. No diagnosis is required.",
    ],
    notice:
      "Care in Kits is launching soon and is not yet active. Kits are not available to request yet — partner inquiries register interest for the launch.",
    lists: [
      {
        title: "How participation is planned to work",
        items: [
          "Potential partners can inquire about requesting or distributing kits.",
          "Partner organizations help select materials and identify appropriate recipients.",
          "Volunteers may help with future supply collection and kit-packing events.",
          "Kits are intended as practical support alongside existing services — not therapy or clinical care.",
        ],
      },
      {
        title: "Ways to support the program",
        items: [
          "Donate requested supplies",
          "Sponsor kits or approved program expenses",
          "Join future packing events",
          "Become a trusted distribution partner",
        ],
      },
    ],
    illustration: { src: "/images/illustrations/box.webp", width: 233, height: 230 },
    infographic: {
      src: "/images/programs/care-in-kits-infographic.webp",
      width: 1100,
      height: 1073,
      alt: "Care in Kits infographic. All of its text is also written out on this page.",
      title: "Care in Kits",
      tagline: "Real support. Brighter tomorrow.",
      summary:
        "Brings students, volunteers, and local businesses together to create wellbeing kits for underserved youth.",
      flow: ["Students + Volunteers", "Local Businesses", "Wellbeing Kits", "Underserved Youth"],
      includes: ["Creative activities", "Practical tools", "Trusted mental-health resources"],
      distributedThrough: ["Schools", "Clinics", "Youth-serving orgs"],
      note: "Complements — not replaces — professional care.",
    },
  },
  {
    slug: "pathways-to-care",
    name: "Pathways to Care",
    status: "Coming Soon",
    tagline: "Making care realistically accessible.",
    color: "teal",
    strand: "Access to professional care",
    summary:
      "A planned initiative intended to connect youth with professional mental-health support and help address cost and logistical barriers.",
    body: [
      "Pathways to Care is a planned initiative intended to connect youth with professional mental-health support and help address cost and logistical barriers.",
    ],
    notice:
      "Pathways to Care is not active and is not accepting referrals or providing assistance at this time.",
    lists: [
      {
        title: "Ideas being explored",
        intro: "These are ideas under discussion, not available services.",
        items: [
          "School partnerships",
          "A maintained list of trustworthy local providers with pricing, insurance, and accessibility details",
          "Direct funding for counseling or copays",
          "Transportation or technology support for virtual visits",
        ],
      },
    ],
  },
  {
    slug: "unmuted",
    name: "Unmuted",
    status: "Coming Soon",
    tagline: "Share stories. Change minds. Speak for change.",
    color: "pink",
    strand: "Advocacy and awareness",
    summary:
      "A planned youth storytelling, education, public-speaking, and advocacy program — a platform for youth to talk about mental health in their own words.",
    body: [
      "Unmuted is a planned youth storytelling, education, public-speaking, and advocacy program. Its concept includes a platform for youth to talk about mental health in their own words.",
      "Future goals include a speaker network and more school partnerships.",
    ],
    notice: "Unmuted is a planned program and is not currently operating.",
    lists: [
      {
        title: "What the concept includes",
        items: [
          "Stories told by youth in their own words",
          "Workshops",
          "Trained teen speakers",
          "Advocacy campaigns",
          "Multilingual storytelling",
          "Conversations about culture and identity",
        ],
      },
    ],
  },
  {
    slug: "mindwise",
    name: "MindWise",
    status: "Coming Soon",
    tagline: "Mental-health education that works in real life.",
    color: "periwinkle",
    strand: "Education",
    summary:
      "A planned mental-health education initiative intended to provide professionally reviewed education for schools and communities.",
    body: [
      "MindWise is a planned mental-health education initiative intended to provide professionally reviewed education for schools and communities through workshops, lived-experience speakers, hands-on activities, and public spaces such as libraries.",
      "Its goal is to build basic mental-health knowledge and comfort discussing mental health.",
    ],
    oversight: true,
    notice:
      "MindWise is a planned program and is not currently operating. Professional review is an intended feature, not a confirmed current activity.",
    lists: [
      {
        title: "Planned formats",
        items: [
          "Workshops",
          "Lived-experience speakers",
          "Hands-on activities",
          "Public spaces such as libraries",
        ],
      },
    ],
  },
];

export function getProgram(slug: string) {
  return programs.find((p) => p.slug === slug);
}

/**
 * NOTE: MindForward (a youth-informed research lab) is in early development and
 * is intentionally not listed as a program. Its full description is kept in
 * docs/MINDFORWARD-FUTURE.md for a later launch.
 */
