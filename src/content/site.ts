/**
 * Everything visible on the site lives in this file.
 * Change copy, links, projects or skills here — the components only render it.
 */

export const site = {
  firstName: "Abdul",
  displayName: "Abdul Maruf",
  fullName: "Abdul Maruf Khan",
  handle: "0xAbdulMaruf",
  wordmark: "0xmaruf",
  url: "https://www.abdulmaruf.me",
  role: "Student of offensive security",
  college: "Haldia Institute of Technology",
  degree: "B.Tech in Computer Science & Engineering",
  location: "Paschim Medinipur, West Bengal, India",
  timeZone: "IST · UTC+5:30",
  email: "abdulmaruf9024@gmail.com",
  emailSubject: "Let's collaborate on a project",
  emailBody: "Hi MaruF, I am reaching out to you because...",
  availability: "Student, open to security research opportunities",
  resume: "/Abdul-Maruf-Khan-Resume.pdf",
  githubUrl: "https://github.com/0xAbdulMaruf",
  sourceUrl: "https://github.com/0xAbdulMaruf/0xPortfolio",
  description:
    "Abdul Maruf Khan is a B.Tech CSE student at Haldia Institute of Technology learning offensive security, web application security and bug hunting through labs, courses and student projects. PEN-200 certified (OffSec).",
} as const;

export const mailto = `mailto:${site.email}?subject=${encodeURIComponent(site.emailSubject)}&body=${encodeURIComponent(site.emailBody)}`;

export type Social = { label: string; href: string; icon: "github" | "instagram" };

export const socials: readonly Social[] = [
  { label: "GitHub", href: "https://github.com/0xAbdulMaruf", icon: "github" },
  { label: "Instagram", href: "https://www.instagram.com/_0xmaruf", icon: "instagram" },
];

/* Sections in home-page order. The index drives the "0x01 … 0x07" labels. */
const sectionOrder = ["work", "about", "stack", "journey", "certificates", "labs", "contact"] as const;
type SectionName = (typeof sectionOrder)[number];

const sectionLabels: Record<SectionName, string> = {
  work: "Projects",
  about: "About",
  stack: "Stack",
  journey: "Journey",
  certificates: "Certificates",
  labs: "Practice",
  contact: "Contact",
};

export const sectionIndex: Record<SectionName, string> = Object.fromEntries(
  sectionOrder.map((name, i) => [name, String(i + 1).padStart(2, "0")]),
) as Record<SectionName, string>;

export type NavItem = {
  id: SectionName;
  label: string;
  href: string;
  /** Links to its own page instead of an anchor on the home page. */
  page?: true;
};

/** "Practice" has no nav entry; it sits between Certificates and Contact. */
export const nav: readonly NavItem[] = sectionOrder
  .filter((name) => name !== "labs")
  .map((name) =>
    name === "certificates"
      ? { id: name, label: sectionLabels[name], href: "/certificates", page: true as const }
      : { id: name, label: sectionLabels[name], href: `#${name}` },
  );

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export type HeadlineWord = { text: string; accent?: boolean };

export const hero = {
  /** Rendered word by word for the reveal. `accent` words use the serif italic. */
  headline: [
    { text: "Learning" },
    { text: "offensive" },
    { text: "security," },
    { text: "one", accent: true },
    { text: "lab", accent: true },
    { text: "at", accent: true },
    { text: "a", accent: true },
    { text: "time.", accent: true },
  ] as readonly HeadlineWord[],
  headlineText: "Learning offensive security, one lab at a time.",
  lede: "I'm Abdul Maruf — a B.Tech CSE student at Haldia Institute of Technology, West Bengal. I spend most of my time on TryHackMe and HackTheBox labs, OffSec courses, and small projects that help me understand how web applications and networks break — and how to secure them.",
} as const;

export const facts = [
  { label: "Based in", value: "West Bengal, India" },
  { label: "Studying", value: "B.Tech CSE · HIT Haldia" },
  { label: "Certified", value: "PEN-200, OffSec" },
  { label: "Learning now", value: "WEB-300, OffSec" },
] as const;

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

export type Project = {
  slug: string;
  name: string;
  kicker: string;
  year: string;
  role: string;
  summary: string;
  highlights: string[];
  stack: string[];
  repo: string;
  diagram: "cipher" | "clusters" | "tiles";
};

export const projects: readonly Project[] = [
  {
    slug: "cipherchat",
    name: "0xCipherChat",
    kicker: "End-to-end encrypted messaging",
    year: "2026",
    role: "Student project · full stack",
    summary:
      "A full-stack chat app where the server never sees plaintext: direct and group messages are encrypted on the device with X25519 key exchange and XSalsa20-Poly1305 authenticated encryption (TweetNaCl), over a real-time layer with typing indicators, read receipts and polls.",
    highlights: [
      "End-to-end encryption with nacl.box — X25519 key exchange and XSalsa20-Poly1305 authenticated encryption",
      "Real-time messaging on Socket.IO: group chats, typing indicators, read receipts and polls",
      "Typed API surface — an OpenAPI spec, generated client and Zod schemas shared by the server and the mobile app",
    ],
    stack: ["TypeScript", "Express.js", "Socket.IO", "PostgreSQL", "Drizzle ORM", "React Native (Expo)", "TweetNaCl"],
    repo: "https://github.com/0xAbdulMaruf/0xCipherChat",
    diagram: "cipher",
  },
  {
    slug: "knowledgenest-ai",
    name: "KnowledgeNest AI",
    kicker: "AI study companion",
    year: "2026",
    role: "Final-year project · Machine learning",
    summary:
      "An academic companion that organizes study material by semester, subject, unit and topic, then recommends related topics with TF-IDF vectorization and K-Means clustering. A local Ollama model answers questions and explains topics from the syllabus.",
    highlights: [
      "ML-driven topic recommendations — TF-IDF vectorization, K-Means clustering and NLTK preprocessing",
      "FastAPI and SQLAlchemy backend with a React, TypeScript and Tailwind frontend",
      "Optional local LLM through Ollama — everything except the AI assistant works fully offline",
    ],
    stack: ["Python", "FastAPI", "SQLAlchemy", "React", "TypeScript", "Tailwind CSS", "NLTK", "Ollama", "SQLite", "Docker"],
    repo: "https://github.com/0xAbdulMaruf/KnowledgeNest-AI",
    diagram: "clusters",
  },
  {
    slug: "dotforarch",
    name: "0xDotForArch",
    kicker: "Hyprland dotfiles for Arch Linux",
    year: "2026",
    role: "Personal setup · Arch Linux",
    summary:
      "A keyboard-first Hyprland setup written in Lua and split into three files that each own one concern: keybinds, touchpad gestures and window rules. Ships with a documented mnemonic shortcut map.",
    highlights: [
      "One consistent directional model: arrows focus, Shift moves, Alt resizes",
      "Window rules for floating apps, special workspaces and pinned overlays",
    ],
    stack: ["Lua", "Hyprland", "Arch Linux"],
    repo: "https://github.com/0xAbdulMaruf/0xDotForArch",
    diagram: "tiles",
  },
];

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const about = {
  paragraphs: [
    "Hi, I'm Abdul Maruf. I'm a B.Tech CSE student at Haldia Institute of Technology, and most of what I know about security comes from doing: labs on TryHackMe and HackTheBox, OffSec's PEN-200, and a lot of breaking things on my own machines to see how they work.",
    "Right now I'm learning web application security and bug hunting, and how to automate the repetitive parts with Python, Bash and LLM-based tools — including experiments with AI-powered security automation using LLMs and MCP frameworks.",
    "I'm still early in this journey. This site is my record of what I'm learning as I go.",
  ],
  principle: "I learn best by breaking something, working out why it broke, and building it back better.",
  now: {
    heading: "Right now I'm learning",
    items: [
      "WEB-300 · Advanced Web Attacks and Exploitation (OffSec)",
      "Web application security & bug hunting",
      "Linux system administration",
      "Networking & network security",
      "Python & Bash automation",
    ],
  },
} as const;

/* ------------------------------------------------------------------ */
/* Stack                                                               */
/* ------------------------------------------------------------------ */

export const stack = [
  { label: "Languages", items: ["Python", "Bash", "SQL", "TypeScript"] },
  { label: "Security tooling", items: ["Nmap", "Burp Suite", "Metasploit", "Wireshark"] },
  { label: "Platforms", items: ["Kali Linux", "Ubuntu", "Arch Linux", "Docker", "PostgreSQL"] },
  {
    label: "Learning about",
    items: [
      "Web application security",
      "Reconnaissance",
      "Exploitation",
      "Vulnerability analysis",
      "Penetration testing",
      "Security tooling automation",
    ],
  },
] as const;

/* ------------------------------------------------------------------ */
/* Journey                                                             */
/* ------------------------------------------------------------------ */

export const journey = [
  {
    year: "2023",
    title: "PEN-200 — Penetration Testing with Kali Linux",
    org: "OffSec",
    note: "My first certification. Hands-on vulnerability discovery, exploitation and real-world offensive security scenarios.",
  },
  {
    year: "2023–26",
    title: "Diploma in Computer Science & Technology",
    org: "Itahar Government Polytechnic, West Bengal",
    note: "GPA 8.2 · Final-year project: KnowledgeNest AI",
  },
  {
    year: "2024 →",
    title: "Learning bug hunting on my own",
    org: "Self-directed",
    note: "Reconnaissance, web application testing and writing small security tools.",
  },
  {
    year: "2026",
    title: "0xCipherChat & KnowledgeNest AI",
    org: "Student projects",
    note: "Built two full projects on my own; KnowledgeNest AI as my final-year project.",
  },
  {
    year: "2026 →",
    title: "B.Tech in Computer Science & Engineering",
    org: "Haldia Institute of Technology (HIT Haldia)",
    note: "Lateral entry into the second year, after the diploma.",
  },
  {
    year: "2026",
    title: "WEB-300 — Advanced Web Attacks and Exploitation",
    org: "OffSec",
    note: "In progress. Authentication bypass, SQL injection, XSS and insecure deserialization.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Certificates                                                        */
/* ------------------------------------------------------------------ */

export type Certificate = {
  id: string;
  title: string;
  company: string;
  /** Short mark shown inside the card's seal. */
  mark: string;
  /** "YYYY" or "YYYY-MM". */
  date: string;
  category: string;
  /** Path to a scan of the certificate, when there is one. */
  image?: string;
  /** Add these when you have them; both appear in the detail view. */
  credentialId?: string;
  verifyUrl?: string;
};

/** Issuers in display order: professional certifications first, then learning platforms. */
export const certificateCompanies = [
  "OffSec",
  "EC-Council",
  "CompTIA",
  "Google",
  "TryHackMe",
  "HackTheBox",
  "Coursera",
  "Cisco",
] as const;

/** Only certificates actually earned. WEB-300 is in progress, so it lives in the Journey instead. */
export const certificates: readonly Certificate[] = [
  { id: "pen-200", title: "PEN-200 · Penetration Testing with Kali Linux", company: "OffSec", mark: "OS", date: "2023", category: "Security" },
  { id: "ceh", title: "Certified Ethical Hacker (CEH)", company: "EC-Council", mark: "EC", date: "2024-10", category: "Security" },
  { id: "chfi", title: "Computer Hacking Forensic Investigator (CHFI)", company: "EC-Council", mark: "EC", date: "2024-12", category: "Security" },
  { id: "security-plus", title: "CompTIA Security+", company: "CompTIA", mark: "CT", date: "2024-06", category: "Security" },
  { id: "network-plus", title: "CompTIA Network+", company: "CompTIA", mark: "CT", date: "2024-02", category: "Networking" },
  { id: "google-cybersecurity", title: "Google Cybersecurity Professional", company: "Google", mark: "G", date: "2024-03", category: "Security" },
  { id: "google-it-support", title: "Google IT Support Professional", company: "Google", mark: "G", date: "2024-01", category: "Networking" },
  { id: "thm-intro", title: "Introduction to Cyber Security", company: "TryHackMe", mark: "THM", date: "2024-04", category: "Security" },
  { id: "thm-pre-security", title: "Pre Security Path", company: "TryHackMe", mark: "THM", date: "2024-05", category: "Security" },
  { id: "thm-penetration-tester", title: "Penetration Tester Path", company: "TryHackMe", mark: "THM", date: "2024-07", category: "Security" },
  { id: "htb-starting-point", title: "Starting Point", company: "HackTheBox", mark: "HTB", date: "2024-08", category: "Security" },
  { id: "htb-bug-bounty-hunter", title: "Bug Bounty Hunter Path", company: "HackTheBox", mark: "HTB", date: "2024-09", category: "Security" },
  { id: "coursera-python", title: "Python for Everybody", company: "Coursera", mark: "C", date: "2023-11", category: "Programming" },
  {
    id: "cisco-packet-tracer",
    title: "Getting Started with Cisco Packet Tracer",
    company: "Cisco",
    mark: "CS",
    date: "2026-07",
    category: "Networking",
    image: "/images/certs/cisco-packet-tracer.jpg",
  },
];

export type CertificateGroup = { company: string; items: readonly Certificate[] };

export const certificateGroups: readonly CertificateGroup[] = certificateCompanies
  .map((company) => ({ company, items: certificates.filter((certificate) => certificate.company === company) }))
  .filter((group) => group.items.length > 0);

/* ------------------------------------------------------------------ */
/* Practice                                                            */
/* ------------------------------------------------------------------ */

export const labs = {
  lead: "Rooms and machines I've worked through, and the technique each one taught.",
  items: [
    {
      platform: "TryHackMe",
      name: "Blue",
      technique: "EternalBlue (MS17-010) over SMB for initial access, then privilege escalation to SYSTEM.",
    },
    {
      platform: "TryHackMe",
      name: "Kenobi",
      technique: "Samba share enumeration, the ProFTPD mod_copy bug, and path-based privilege escalation through a SUID binary.",
    },
    {
      platform: "HackTheBox",
      name: "Lame",
      technique: "The Samba username map script issue (CVE-2007-2447) all the way to root.",
    },
    {
      platform: "picoCTF",
      name: "Web Gauntlet",
      technique: "Bypassing layered SQL injection filters across several rounds to pull the flag from a login form.",
    },
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export const contact = {
  text: "I'm a student and still learning, so I'm always glad to hear from people working in security — opportunities, advice, or just to talk. Email is the fastest way to reach me.",
  footerTagline: "B.Tech CSE student learning offensive security, based in West Bengal, India.",
  credit: "Designed & built by Abdul Maruf",
} as const;
