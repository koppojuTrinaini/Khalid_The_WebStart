export const SITE = {
  name: "Dr. Khalid Hakeem",
  title: "Dr. Khalid Hakeem — Career Coach and Strategist",
  description:
    "Dr. Khalid Rehman Hakeem, Professor, Environmentalist Career Coach, and founder of the Mother Hajrah Foundation, excels in research mentoring, and social impact.",
  email: "drkhalidhakeem@gmail.com",
  reachOut: "https://topmate.io/drkhalidhakeem/",
  logoUrl:
    "https://drkhalidhakeem.com/wp-content/uploads/2024/11/DRkh-2.svg",
  heroPortrait:
    "https://drkhalidhakeem.com/wp-content/uploads/2024/11/WhatsApp-Image-2024-09-21-at-22.23.50_de430f65-726x1024.jpg.webp",
  heroPortraitAlt:
    "https://drkhalidhakeem.com/wp-content/uploads/2024/10/client-picture-1024x1024.jpg.webp",
};

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/journey", label: "Journey" },
  { href: "/research", label: "Research" },
  { href: "/mother-hajrah-foundation", label: "Mother Hajrah Foundation" },
  {
    label: "Counselling",
    children: [
      { href: "/career-counsellor", label: "Career Counselling" },
      {
        href: "https://guidedpeakcareerconsultancy.drkhalidhakeem.com/",
        label: "Guided Counselling",
        external: true,
      },
    ],
  },
  { href: "/blogs", label: "Blogs" },
  { href: "/contact-us", label: "Contact" },
] as const;

export const SOCIAL = [
  { href: "https://www.facebook.com/kur.hakeem", label: "Facebook" },
  { href: "https://twitter.com/kurhakeem", label: "X (Twitter)" },
  {
    href: "https://www.youtube.com/@dr.khalidhakeem",
    label: "YouTube",
  },
  {
    href: "https://www.linkedin.com/in/khalid-hakeem-1382b820/",
    label: "LinkedIn",
  },
  {
    href: "https://www.instagram.com/kur.hakeem/",
    label: "Instagram",
  },
  {
    href: "https://chat.whatsapp.com/FShWX7f6aEAFWfSJ3aJOsU",
    label: "WhatsApp",
  },
] as const;

export type TimelineEntry = {
  period: string;
  title?: string;
  description: string;
};

export const TIMELINE: TimelineEntry[] = [
  {
    period: "08/10/2021 — Present",
    title: "HEAD (PLANT BIOTECHNOLOGY RESEARCH UNIT)",
    description:
      "Princess Dr. Najlaa Bint Saud Al Saud Center for Distinguished Research in Biotech, KAU, Jeddah",
  },
  {
    period: "22/05/2019 — Present",
    title: "PROFESSOR",
    description: "Department of Biological Sciences, Faculty of Science, KAU, Jeddah",
  },
  {
    period: "20/09/2016 — 21/05/2019",
    title: "ASSOCIATE PROFESSOR",
    description: "Department of Biological Sciences, Faculty of Science, KAU, Jeddah",
  },
  {
    period: "09/09/2013 — 18/09/2016",
    title: "FELLOW RESEARCHER UDQ-10",
    description:
      "Faculty of Forestry, Universiti Putra Malaysia, Serdang, Malaysia",
  },
  {
    period: "09/07/2012 — 08/07/2013",
    title: "POST-DOCTORAL FELLOW (PDF)",
    description:
      "University Grant Scheme (RUGS), Faculty of Forestry, Universiti Putra Malaysia",
  },
  {
    period: "04/05/2011 — 30/06/2012",
    title: "ASSISTANT PROFESSOR (Contractual)",
    description:
      "Department of Bioresources, Faculty of Science, University of Kashmir, Hazratbal, Srinagar, India",
  },
  {
    period: "15/06/2007 — 10/03/2011",
    description:
      "PhD Thesis title: Proteomics and Nanobiotechnological approach for the improvement of Nitrogen use Efficiency (NUE) in Rice",
  },
  {
    period: "10/06/2005 — 15/06/2006",
    description:
      "MSc. Project title: Revival of callusing, embryogenetic potential and effect of various temperatures on somatic embryos in Catharanthus roseus",
  },
];

export const RESEARCH_STATS = [
  { value: "215+", label: "Research & Review Papers" },
  { value: "110+", label: "Text & Edited Books" },
  { value: "85+", label: "Book Chapters" },
] as const;

export const TRENDING_BLOGS = [
  {
    title: "The Importance of Career Guidance in the Early Stages",
    excerpt:
      "In today's fast-paced and ever-evolving world, choosing the right career path is one of the most significant decisions a young person will ever make...",
    href: "https://drkhalidhakeem.com/the-importance-of-career-guidance-in-the-early-stages/",
    image:
      "https://drkhalidhakeem.com/wp-content/uploads/2026/04/pang-yuhao-_kd5cxwZOK4-unsplash-edited-scaled.jpg",
  },
  {
    title:
      "Exploring Career Choices Abroad: Opportunities, Challenges, and Smart Strategies for Indian Students",
    excerpt:
      "In 2026, pursuing higher education and building a career abroad remains one of the most transformative decisions for ambitious Indian students...",
    href: "https://drkhalidhakeem.com/exploring-career-choices-abroad-opportunities-challenges-and-smart-strategies-for-indian-students/",
    image:
      "https://drkhalidhakeem.com/wp-content/uploads/2026/04/student-sharing-her-knowledge-with-her-colleagues-edited-scaled.jpg",
  },
  {
    title: "Spreading Lies",
    excerpt:
      "Little knowledge is always a dangerous thing and spreading half or unauthentic information is even fatal...",
    href: "https://drkhalidhakeem.com/spreading-lies/",
    image:
      "https://drkhalidhakeem.com/wp-content/uploads/elementor/thumbs/pexels-photo-826388-826388-scaled-qx166218l7vyg33cgm07w4inswvogivn9fkh0ln8n4.jpg",
  },
] as const;

export const LECTURE_VIDEOS = [
  "https://www.youtube.com/embed/vagUpWK5U8c",
  "https://www.youtube.com/embed/Sn6plEMvgYQ",
  "https://www.youtube.com/embed/ujncWCaJmSY",
  "https://www.youtube.com/embed/wN0nLMEqCWk",
] as const;
