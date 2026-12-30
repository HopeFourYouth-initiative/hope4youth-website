/**
 * AUDIENCE PAGES — each block below becomes its own page at /for/<slug>/
 * and appears in the "Partner With Us" menu.
 *
 * - `opportunities` are the ways that audience can get involved.
 * - Add `program: "<program slug>"` to an opportunity to show that program's
 *   current status badge next to it (the badge updates automatically when you
 *   change the status in content/programs.ts).
 * - `form` chooses which Google Form the main button opens
 *   ("partner", "sponsor", "volunteer", or "contact" — see content/site.ts).
 * - `illustration` (optional) is a small decorative drawing for the page.
 */

import type { BrandColor } from "./programs";
import type { FormKey } from "./site";

export type Audience = {
  slug: string;
  shortTitle: string; // used in menus
  title: string; // full page title
  color: BrandColor;
  group: "Institutional partners" | "Individuals and supporters";
  form: FormKey;
  ctaLabel: string;
  opportunities: { text: string; program?: string }[];
  illustration?: { src: string; width: number; height: number };
};

export const audiences: Audience[] = [
  {
    slug: "schools",
    illustration: { src: "/images/illustrations/school.webp", width: 183, height: 137 },
    shortTitle: "Schools",
    title: "Schools and Educational Partners",
    color: "coral",
    group: "Institutional partners",
    form: "partner",
    ctaLabel: "Submit a school partnership inquiry",
    opportunities: [
      { text: "Request Care in Kits for students", program: "care-in-kits" },
      {
        text: "Host a MindWise workshop or another Hope4Youth program",
        program: "mindwise",
      },
      { text: "Access professionally reviewed educational materials" },
      { text: "Learn about safeguarding and partner responsibilities" },
      { text: "Connect school counselors and students with support resources" },
      { text: "Submit a school partnership inquiry" },
    ],
  },
  {
    slug: "healthcare",
    illustration: { src: "/images/illustrations/high-five.webp", width: 291, height: 374 },
    shortTitle: "Healthcare",
    title: "Hospitals, Mental-Health Facilities, and Healthcare Partners",
    color: "teal",
    group: "Institutional partners",
    form: "partner",
    ctaLabel: "Submit a healthcare partnership inquiry",
    opportunities: [
      { text: "Request or distribute Care in Kits", program: "care-in-kits" },
      { text: "Collaborate on Pathways to Care", program: "pathways-to-care" },
      { text: "Provide professional review and program guidance" },
      { text: "Connect eligible young people with appropriate services" },
      { text: "Host educational or community-outreach programs" },
      { text: "Submit a healthcare partnership inquiry" },
    ],
  },
  {
    slug: "community",
    illustration: { src: "/images/illustrations/friends.webp", width: 222, height: 254 },
    shortTitle: "Community organizations",
    title: "Community and Youth-Serving Organizations",
    color: "pink",
    group: "Institutional partners",
    form: "partner",
    ctaLabel: "Propose a community partnership",
    opportunities: [
      {
        text: "Request kits, workshops, or campaign materials",
        program: "care-in-kits",
      },
      { text: "Serve as a trusted distribution partner" },
      { text: "Help Hope4Youth understand local and cultural needs" },
      { text: "Host volunteer or community events" },
      { text: "Adapt resources for the populations they serve" },
      { text: "Propose a community partnership" },
    ],
  },
  {
    slug: "students",
    illustration: { src: "/images/illustrations/raised-hand.webp", width: 277, height: 275 },
    shortTitle: "Students & chapters",
    title: "Students, Volunteers, and Chapters",
    color: "yellow",
    group: "Individuals and supporters",
    form: "volunteer",
    ctaLabel: "Join Our Team",
    opportunities: [
      { text: "Join or start a Hope4Youth chapter" },
      { text: "Volunteer at approved events" },
      { text: "Participate in campaigns and youth-leadership opportunities" },
      { text: "Complete program and safety training" },
      { text: "Access chapter resources" },
      { text: "Report chapter activities and impact" },
    ],
  },
  {
    slug: "sponsors",
    illustration: { src: "/images/illustrations/hearts.webp", width: 186, height: 180 },
    shortTitle: "Sponsors & donors",
    title: "Businesses, Sponsors, and Donors",
    color: "periwinkle",
    group: "Individuals and supporters",
    form: "sponsor",
    ctaLabel: "Sponsor Hope4Youth",
    opportunities: [
      { text: "Fund approved program expenses" },
      { text: "Donate requested Care in Kits supplies", program: "care-in-kits" },
      { text: "Sponsor a partner’s kit request or community event" },
      { text: "Host a fundraiser or collection site" },
      { text: "Provide in-kind services, space, printing, or transportation" },
      { text: "Register interest in becoming a sponsor" },
    ],
  },
  {
    slug: "professionals",
    shortTitle: "Professionals & researchers",
    title: "Professionals and Researchers",
    color: "teal",
    group: "Individuals and supporters",
    form: "partner",
    ctaLabel: "Offer your expertise",
    opportunities: [
      { text: "Review mental-health and educational materials" },
      { text: "Advise Hope4Youth programs" },
      { text: "Mentor youth research and writing" },
      { text: "Support program evaluation" },
      { text: "Participate as a speaker, judge, or professional adviser" },
    ],
  },
  {
    slug: "youth-and-families",
    shortTitle: "Youth & families",
    title: "Youth and Families",
    color: "pink",
    group: "Individuals and supporters",
    form: "contact",
    ctaLabel: "Contact Us",
    opportunities: [
      { text: "Access professionally reviewed educational resources" },
      { text: "Learn how to approach a trusted adult" },
      { text: "Understand the types of support available" },
      { text: "Find programs offered through participating institutions" },
      { text: "Suggest a school or community organization for partnership" },
      { text: "Learn what Hope4Youth does and does not provide" },
    ],
  },
];

export function getAudience(slug: string) {
  return audiences.find((a) => a.slug === slug);
}
