/**
 * TEAM — edit this file to update names, titles, biographies, and photos.
 *
 * PHOTOS: background-free cut-outs live in /public/images/team/ as .webp.
 * Each person has one full-colour file; the black-and-white version is made
 * from it in the browser, so both layers always line up exactly.
 * `photo` is the file path and `photoSize` its pixel size [width, height].
 *
 * Every person gets an `id` used for links such as /about/#anshika-aindala.
 */

import type { BrandColor } from "./programs";

export type TeamMember = {
  id: string;
  name: string;
  title: string;
  focus?: string;
  bio: string;
  photo: string;
  photoSize?: [number, number];
  color: BrandColor;
  team?: "Programs" | "Community Engagement" | "Communications";
};

export const coFounders: TeamMember[] = [
  {
    id: "anshika-aindala",
    name: "Anshika Aindala",
    title: "Co-Founder & Chief Operations Officer (COO)",
    focus: "Internal Operations & Organizational Growth",
    bio: "I'm passionate about Hope4Youth because I believe in breaking the stigma surrounding mental health, especially in communities where it isn't always openly discussed. I hope to help educate families and make sure all youth have access to the mental health support they deserve. I plan to pursue business and business management, and I'm involved in FBLA as a Rookie Committee member and competitor, as well as playing guitar outside of school. I also volunteer with AAI FBLA and have qualified for NLC and the VEX IQ World Championship four times.",
    photo: "/images/team/anshika-aindala.webp",
    photoSize: [509, 949],
    color: "coral",
  },
  {
    id: "chetana-sirigireddy",
    name: "Chetana Sirigireddy",
    title: "Co-Founder & Chief Programs Officer (CPO)",
    focus: "Programs & Community Impact",
    bio: "I am passionate about mental health advocacy and expanding access to care for underserved youth, which inspired me to co-found Hope4Youth and serve as its Chief Programs Officer. After recognizing mental health stigma within my own cultural community and the barriers young people face in accessing support, I brought the original idea for Hope4Youth to my fellow co-founders. I aspire to become a psychiatrist and am involved in Kuchipudi Indian classical dance, HOSA, and FBLA, while also volunteering through HOSA. My achievements include multiple HOSA and FBLA conference placements, two ILC qualifications, an NLC qualification, and a CTAE Award in the Healthcare Science Cluster.",
    photo: "/images/team/chetana-sirigireddy.webp",
    photoSize: [599, 942],
    color: "teal",
    team: "Programs",
  },
  {
    id: "mithra-ambati",
    name: "Mithra Ambati",
    title: "Co-Founder & Chief Community Engagement Officer (CCEO)",
    focus: "Volunteer Management, Community Outreach & Fundraising",
    bio: "I'm passionate about Hope4Youth because I want to spread mental health awareness and help our organization grow. I plan to pursue a career in medicine and hope to become a surgeon. I'm involved in volleyball and dance, and I've also gained experience through clinic internships and shadowing, along with volunteering at religious centers and robotics events. I've earned several awards in robotics, including first place in teamwork and qualifying for state, as well as multiple dance awards.",
    photo: "/images/team/mithra-ambati.webp",
    photoSize: [393, 1000],
    color: "pink",
    team: "Community Engagement",
  },
  {
    id: "jeanina-xavier",
    name: "Jeanina Xavier",
    title: "Co-Founder & Chief Marketing Officer (CMO)",
    focus: "Branding, Communications & Public Relations",
    bio: "I'm passionate about Hope4Youth because I believe challenging the stigma surrounding mental health is incredibly important, especially in cultures where these conversations are often overlooked. I want to help make mental health education and resources more accessible so everyone feels comfortable speaking up and seeking support. I hope to pursue a career in software engineering and enjoy exploring dance, singing, music, robotics, engineering, and coding. I also volunteer at my church, Meals for Grace, Boxes of Joy, robotics tutoring at school, and GATS, and have earned achievements in FBLA, competitive robotics, business competitions, and singing.",
    photo: "/images/team/jeanina-xavier.webp",
    photoSize: [488, 967],
    color: "periwinkle",
    team: "Communications",
  },
];

export const directorsAndCoordinators: TeamMember[] = [
  {
    id: "lohitha-maddukuru",
    name: "Lohitha Maddukuru",
    title: "Director of Programs",
    bio: "I'm passionate about Hope4Youth because underserved youth already face so many challenges, and mental health is one of them. I hope to help make their lives at least a little easier through our initiatives. I plan to pursue a career in finance and am involved in Chorus and FBLA. I also volunteer as a Summer Library Volunteer and a Mentor Me North GA After-School Mentor, and I've earned several FBLA state awards, including State Winner in Elevator Speech, 3rd in Exploring Public Speaking, and 7th in Exploring Personal Finance.",
    photo: "/images/team/lohitha-maddukuru.webp",
    photoSize: [552, 928],
    color: "teal",
    team: "Programs",
  },
  {
    id: "vaaruni-hebbale",
    name: "Vaaruni Hebbale",
    title: "Programs Coordinator",
    bio: "I'm passionate about Hope4Youth because I believe mental health deserves to be talked about more, and I want to help make resources more accessible to young people while reducing stigma. I'm still exploring my future career interests and how I can use my skills to make an impact. I'm involved in FBLA, DECA, and serve as the Programs Coordinator for Hope4Youth, where I help promote mental health awareness. I've also volunteered at the Chattahoochee Nature Center, a Kannada school, and Chamber of Concert dance recitals, and I'm always looking for opportunities to grow as a person and leader.",
    photo: "/images/team/vaaruni-hebbale.webp",
    photoSize: [701, 1000],
    color: "teal",
    team: "Programs",
  },
  {
    id: "sridhruthi-chilakapati",
    name: "Sridhruthi Chilakapati",
    title: "Director of Community Engagement",
    bio: "I'm passionate about Hope4Youth because I want to help teens and young adults with their mental health and spread awareness about its importance. I hope to pursue a career as a criminal justice lawyer in the future. I'm involved in FBLA, DECA, Debate, Band, Carnatic Music, Track and Field, and Badminton, and I also volunteer with VT Seva. Through Hope4Youth, I hope to make a meaningful difference in the lives of young people.",
    photo: "/images/team/sridhruthi-chilakapati.webp",
    photoSize: [834, 775],
    color: "pink",
    team: "Community Engagement",
  },
  {
    id: "nivi-agarwal",
    name: "Nivi Agarwal",
    title: "Community Outreach Coordinator",
    bio: "I'm passionate about Hope4Youth because I believe every teenager deserves to feel heard, supported, and understood. I hope to help create an environment where teens feel comfortable asking for help and know they aren't alone. I plan to pursue orthodontics and am involved in HOSA, volleyball, band, and track, along with volunteering at a pediatric dental office and participating in research focused on teen mental health. I also received first place in an academic achievement award through Global Prep Academy in recognition of my academic accomplishments and leadership potential.",
    photo: "/images/team/nivi-agarwal.webp",
    photoSize: [835, 852],
    color: "pink",
    team: "Community Engagement",
  },
  {
    id: "varshini-yannam",
    name: "Varshini Yannam",
    title: "Director of Communications",
    bio: "I'm passionate about Hope4Youth because I know many people face stigma around mental health and feel like they have to hide their struggles. I want to help make a difference and create an environment where no one feels alone. I hope to pursue a career as a cardiologist and am involved in DECA, HOSA, Model UN, and Track and Field. I also volunteer with the Post Road Library Teen Advisory Board, Volunteen, and MentorMe, and earned 4th place in the HOSA Middle School SLC Prepared Speaking event.",
    photo: "/images/team/varshini-yannam.webp",
    photoSize: [727, 879],
    color: "periwinkle",
    team: "Communications",
  },
  {
    id: "izzah-zia",
    name: "Izzah Zia",
    title: "Content & Design Coordinator",
    bio: "I'm passionate about Hope4Youth because I enjoy helping others and making a positive impact in my community. In the future, I hope to pursue architecture, specifically interior design. I'm involved in SkillsUSA and MSA, and I also won first place at a Film Fest for my PSA about stress. Through Hope4Youth, I hope to continue making a difference and helping others.",
    photo: "/images/team/izzah-zia.webp",
    photoSize: [826, 830],
    color: "periwinkle",
    team: "Communications",
  },
];

/** How the organization is structured (shown on the About page). */
export const structure = {
  intro:
    "Our team is organized into three different teams: the Programs Team, Community Engagement Team, and Communications Team. Each of these teams consists of one leader from the Executive Board, one director, and one coordinator.",
  teams: [
    { name: "Programs", label: "Programs Team", color: "teal" as BrandColor },
    {
      name: "Community Engagement",
      label: "Community Engagement Team",
      color: "pink" as BrandColor,
    },
    {
      name: "Communications",
      label: "Communications Team",
      color: "periwinkle" as BrandColor,
    },
  ],
};

export const allMembers = [...coFounders, ...directorsAndCoordinators];

/**
 * ADULT ADVISORY BOARD — no photos have been supplied, so each adviser is
 * shown with a brand-coloured monogram. Add `photo` later if photos arrive.
 */
export type Adviser = { id: string; name: string; title: string; bio: string; color: BrandColor };

export const advisoryBoard: Adviser[] = [
  {
    id: "indira-gadekar",
    name: "Indira Gadekar",
    title: "Adult Advisory Board Member",
    bio: "Indira Gadekar works in the Information Technology industry at Akamai Technologies. She is deeply passionate about youth mental health, believing that the teenage and growing-up years shape who young people become and that a healthy mind builds a brighter future. Dedicated to ensuring every young person feels safe, heard, and valued, Indira aims to support Hope4Youth by connecting the organization with guest speakers, including a well-known therapist in her network, as well as potential collaborators, sponsors, and community resources.",
    color: "teal",
  },
  {
    id: "shamala-pasam",
    name: "Shamala Pasam",
    title: "Adult Advisory Board Member",
    bio: "Shamala Pasam works in the Technology industry at Wellsky Corporation. Driven by commitment to helping students maintain a healthy lifestyle and overcome mental health challenges, Shamala brings her perspective and support to the Hope4Youth Adult Advisory Board to help empower young people.",
    color: "pink",
  },
  {
    id: "thulasi-gollaiahgari",
    name: "Thulasi Gollaiahgari",
    title: "Adult Advisory Board Member",
    bio: "Thulasi Gollaiahgari works in the IT industry at TCS. Inspired by seeing today’s youth take action to ensure everyone receives the care they deserve, Thulasi is passionate about Hope4Youth’s mission to expand access to youth mental health care regardless of circumstances. As an advisory board member, Thulasi is excited to be part of this journey and hopes to help the organization continue to flourish and expand its impact.",
    color: "periwinkle",
  },
];
