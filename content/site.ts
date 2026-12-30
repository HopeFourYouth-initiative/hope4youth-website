/**
 * SITE-WIDE SETTINGS — edit this file to change contact details, form links,
 * social links, the logo files, and the navigation menu.
 */

/**
 * PRODUCTION ADDRESS (the one value to change when the domain is decided).
 * Used for social-preview links, the sitemap and robots.txt.
 * - On GitHub Pages the deploy workflow fills this in automatically.
 * - For a custom domain, set NEXT_PUBLIC_SITE_URL (for example
 *   "https://www.hope4youth.org") or replace the fallback below.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://hope4youth.example").replace(/\/$/, "");

/** Faint label shown in the footer corner of every page. */
export const SITE_VERSION = "version2";

export const site = {
  name: "Hope4Youth",
  descriptor: "Youth-led nonprofit initiative",
  location: "Cumming, Georgia, United States",
  email: "hope4youth.initiative@gmail.com",
  url: SITE_URL,

  description:
    "Hope4Youth is a youth-led nonprofit initiative working to bridge the gap between mental-health awareness and meaningful support for underserved young people.",

  /** Official logo files (in /public/images/logo). Do not edit the artwork. */
  logo: {
    badge: { src: "/images/logo/badge.webp", width: 638, height: 640 },
    icon: { src: "/images/logo/icon.webp", width: 243, height: 256 },
    wordmark: { src: "/images/logo/wordmark.webp", width: 504, height: 150 },
    alt: "Hope4Youth initiative",
  },

  socialHandle: "@Hope4Youth.initiative",
};

/**
 * GOOGLE FORMS — every button on the site reads its link from here.
 * Change a URL once and it updates everywhere.
 */
export const forms = {
  partner: {
    label: "Become a Partner",
    url: "https://forms.gle/6MuUR2bBABQHAKpf9",
    description: "Partner and collaboration form",
  },
  sponsor: {
    label: "Sponsor Hope4Youth",
    url: "https://forms.gle/LfNXPvbqSR9J96FA8",
    description: "Sponsor form",
  },
  volunteer: {
    label: "Join Our Team",
    url: "https://forms.gle/EyunyUGbcLLFNvCt6",
    description: "Volunteer form",
  },
  contact: {
    label: "Contact Us",
    url: "https://forms.gle/Gy7xZpLvpTQsLPyZA",
    description: "General contact form",
  },
} as const;

export type FormKey = keyof typeof forms;

/** SOCIAL MEDIA — full profile addresses. */
export const socials = [
  { name: "Instagram", url: "https://www.instagram.com/hope4youth.initiative" },
  { name: "YouTube", url: "https://www.youtube.com/@hope4youth.initiative" },
  { name: "Facebook", url: "https://facebook.com/hope4youth.initiative" },
  { name: "TikTok", url: "https://www.tiktok.com/@hope4youth.initiative" },
];

/** MAIN NAVIGATION — the order here is the order shown in the header. */
export const mainNav = [
  { label: "About Us", href: "/about/" },
  { label: "Our Programs", href: "/programs/" },
  { label: "Partner With Us", href: "/partner/", hasAudienceMenu: true },
  { label: "Get Involved", href: "/get-involved/" },
  { label: "Our Impact", href: "/impact/" },
  { label: "Contact", href: "/contact/" },
];

/**
 * CRISIS NOTE — approved wording. The long form is used on the Contact and
 * Youth & Families pages, the short form in the footer.
 * Phone numbers are turned into tap-to-call links automatically.
 */
export const crisisNote = {
  long: {
    heading: "Need immediate support?",
    text: "Your safety matters. Hope4Youth does not provide emergency or crisis services. If you or someone you know is experiencing a mental-health crisis, call or text 988 to reach the Suicide & Crisis Lifeline. If you are in immediate danger or experiencing a life-threatening emergency, call 911. Free, confidential crisis support is available 24/7 through 988 in the United States.",
  },
  short: {
    heading: "In crisis or need urgent help?",
    text: "Call or text 988 for immediate mental-health crisis support. If you are in immediate danger or experiencing a life-threatening emergency, call 911.",
  },
};

/** Short statement of what Hope4Youth does not provide. */
export const notProvided =
  "Hope4Youth does not provide therapy, clinical care, or crisis services.";
