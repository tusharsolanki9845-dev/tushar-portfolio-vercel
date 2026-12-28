import { ArrowUp, ArrowUpRight, Check, Copy, Download, FileText, Github, Linkedin, Mail, Menu, MessageCircle, Moon, Phone, Search, Send, Sun, X } from "lucide-react";
import { track } from "@vercel/analytics";
import { lazy, Suspense, useEffect, useRef, useState, type CSSProperties, type FormEvent, type PointerEvent as ReactPointerEvent } from "react";
import { CommandPalette } from "@/components/CommandPalette";
import { CyberGlobe } from "@/components/CyberGlobe";
import { buildContactEmailUrl, type ContactFormPayload } from "@/lib/contact";

/* Design: Reference-led dark build log with editorial data panels, amber status accents, and responsive reveal motion across GitHub, Vercel, Netlify, and Cloudflare releases. */

const Analytics = lazy(() => import("@vercel/analytics/react").then(({ Analytics: AnalyticsComponent }) => ({ default: AnalyticsComponent })));

export type Project = {
  slug: string;
  releaseDate: string;
  category: "web" | "campus" | "commerce" | "civic";
  previewImage?: string;
  name: string;
  tagline: string;
  speciality: string;
  description: string;
  contribution: string;
  stack: string[];
  results?: { title: string; detail: string }[];
  status: "live" | "shipped" | "wip";
  statusLabel: string;
  theme: "luxury" | "industrial" | "warm" | "civic";
  link: string | null;
  linkLabel: string;
  github?: string;
  isClient?: boolean;
};

type Credential = {
  title: string;
  issuer: string;
  completed: string;
  focus: string;
};

const roles = [
  "Building web products that ship",
  "Studying AI & ML at IEC College, AKTU",
  "Freelancing on real client projects",
  "Shipping on a zero-budget stack",
];

const stats = [
  { count: 17, label: "projects built" },
  { count: 5, label: "Forage simulations" },
  { count: 3, label: "client builds shipped" },
  { count: 2029, label: "graduation year" },
];

const focusPoints = [
  {
    title: "Build for real users",
    description: "Every project on this page is either live for a client or fully functional end-to-end — not a tutorial clone.",
  },
  {
    title: "Keep the stack lean",
    description: "Static-first, free-tier backends, and an upgrade path — not infrastructure for infrastructure's sake.",
  },
  {
    title: "Own the whole build",
    description: "Frontend, backend, payments, admin panels, SEO — I'd rather learn the missing piece than hand it off.",
  },
];

const howIWorkSteps = [
  {
    step: "01",
    title: "Discovery call",
    detail: "15–20 minutes to clarify goals, scope, constraints, and timeline. No commitment required.",
  },
  {
    step: "02",
    title: "Clear proposal",
    detail: "Fixed or milestone-based quote with deliverables, timeline, and price. No surprise fees.",
  },
  {
    step: "03",
    title: "Build & review",
    detail: "Regular updates and a live preview link so you can see progress and give feedback early.",
  },
  {
    step: "04",
    title: "Launch & handoff",
    detail: "Domain, hosting, basic training, and 14–30 days of free support after go-live.",
  },
];

const engagementNotes = [
  { label: "Stack default", value: "Lean React or vanilla JS + Supabase/Firebase + Vercel so monthly costs stay near zero." },
  { label: "Payment", value: "Usually 40% start / 60% on delivery, or milestones for larger work." },
  { label: "Support window", value: "14–30 days of free fixes and small adjustments after launch." },
];

const pricingBands = [
  { name: "Brochure / business site", range: "₹2,999 – 7,999", timeline: "3–7 days", detail: "Budget-friendly site for local shops & services — pages, contact, mobile-first layout." },
  { name: "Ordering / WhatsApp flow", range: "₹7,999 – 17,999", timeline: "1–3 weeks", detail: "Menu, cart, COD/UPI, and WhatsApp handoff without monthly platform fees." },
  { name: "Admin + payments", range: "₹15,999 – 34,999", timeline: "2–5 weeks", detail: "Custom admin, order tracking, and payment flows when you outgrow a simple storefront." },
];

const fitFor = {
  yes: [
    "Local shops, restaurants, and service businesses that need a fast site or ordering flow",
    "Owners who want WhatsApp / COD / UPI instead of heavy monthly platform fees",
    "Projects where one developer can own design, build, and launch end-to-end",
  ],
  no: [
    "Large enterprise rebuilds with big teams and long procurement cycles",
    "Unpaid equity-only or speculative work without a clear scope",
    "Fully custom design systems that need a dedicated brand studio",
  ],
};

const handoffChecklist = [
  "Live site on your domain (or a staging URL until DNS is ready)",
  "Source code access and a short handoff note for updates",
  "Basic training on how to change content or take orders",
  "14–30 days of free support for fixes and small adjustments",
];

const featuredCaseStudy = {
  name: "Pizza Connect",
  client: "Local pizzeria & bakery · Khurja",
  link: "https://pizza-connect-pwa-crocksy.vercel.app",
  problem: "The outlet needed mobile ordering without paying monthly fees to a big delivery platform. Customers had to call or message ad-hoc, and the menu was hard to browse on a phone.",
  built: "A production ordering PWA with a 54-item vegetarian menu, persistent cart, COD and UPI options, WhatsApp confirmation handoff, and offline-ready install support.",
  result: "Customers pick items, send the order on WhatsApp, and the outlet confirms — no monthly SaaS bill. The same pattern now informs how I scope other local commerce builds.",
};

const clientOutcomes = [
  {
    quote: "The ordering flow via WhatsApp works exactly how we needed — customers send the order, we confirm, and there are no monthly platform fees.",
    context: "Local pizzeria & bakery · Pizza Connect",
  },
  {
    quote: "We got a clean storefront and an admin path without locking into a heavy SaaS subscription.",
    context: "Hardware manufacturer · IRONCLASP",
  },
  {
    quote: "Service packages and quote handoffs are clear on mobile — visitors can reach us in one tap.",
    context: "Technology studio · AlphaTech Solutions",
  },
];

const faqs = [
  {
    q: "How much does a typical project cost?",
    a: "Small-business-friendly ballpark rates: brochure or business sites about ₹2,999–7,999; WhatsApp-first ordering or small commerce about ₹7,999–17,999; admin and custom payment flows about ₹15,999–34,999. After a short discovery call I send a fixed or milestone quote so the number is clear before work starts.",
  },
  {
    q: "Do you handle design, or do I need a designer?",
    a: "I can own the full UI for practical product and storefront work. If you already have brand guidelines or a designer, I work from those. For complex brand systems, a dedicated designer is a good partner.",
  },
  {
    q: "Can you work with my existing domain and hosting?",
    a: "Yes. I can deploy to your domain on Vercel, Netlify, or similar, or hand off build files for your current host. Domain and DNS setup is part of launch support.",
  },
  {
    q: "What happens after launch?",
    a: "You get 14–30 days of free support for fixes and small adjustments. After that, optional maintenance or change requests are quoted separately so you only pay when you need more work.",
  },
  {
    q: "Are you available for ongoing support or small changes?",
    a: "Yes. Many clients come back for menu updates, new pages, or small feature tweaks. Reach out on WhatsApp or email with what you need and I will give a clear time and cost estimate.",
  },
  {
    q: "What stack do you prefer for small businesses?",
    a: "Lean by default: HTML/CSS/JS or React, free-tier backends (Supabase/Firebase), and Vercel or Netlify hosting. Payment often stays as COD / UPI / WhatsApp handoff so you avoid monthly platform fees until volume justifies them.",
  },
];

const skillGroups = [
  { name: "Frontend", items: ["React", "TypeScript", "JavaScript", "HTML5 & CSS3", "Responsive Design"] },
  { name: "Backend & Data", items: ["Node.js", "Express", "Supabase", "Firebase & Firestore", "PostgreSQL"] },
  { name: "Payments & Deploy", items: ["COD / UPI Handoff", "Vercel", "Netlify", "Cloudflare Pages"] },
  { name: "AI & Automation", items: ["Prompt Engineering", "GPT-4o-mini API", "Claude API", "Gemini / Workflow"] },
];

export const projects: Project[] = [
  {
    slug: "ai-duniya",
    releaseDate: "Dec 2026",
    category: "web",
    previewImage: "/previews/ai-duniya.webp",
    name: "AI Duniya",
    tagline: "Learning and innovation studio for making AI easier to understand",
    speciality: "AI learning experiences — practical courses, interactive labs, guided exams, and a focused site guide in one approachable platform.",
    description: "I built a learning and innovation studio that turns AI concepts into approachable, interactive experiences. Visitors can explore guided lessons, run original browser-based labs, test their understanding, and move through the platform without relying on external AI APIs.",
    contribution: "I shaped the product architecture, learning flows, interactive rover and neural-sandbox experiences, tokenizer and prompt-builder tools, exam runner, site-guide interaction, responsive visual system (`01`–`06` sections, instant course filter reset, laptop/desktop nav), and deployable web and Android-ready foundation.",
    stack: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Interactive Labs", "Capacitor"],
    results: [
      { title: "Learn by interacting", detail: "Original browser-based labs make abstract AI ideas tangible through visual experiments, simulations, and guided controls." },
      { title: "Self-contained platform", detail: "The site guide uses a transparent rule-based matcher, so the public learning experience does not depend on hidden AI API calls." },
      { title: "Ready for multiple surfaces", detail: "The same product foundation supports a responsive web release and an Android-ready Capacitor build." },
    ],
    status: "live",
    statusLabel: "live · learning platform",
    theme: "civic",
    link: "https://ai-duniya-crocksy.vercel.app",
    linkLabel: "view live site",
    github: "https://github.com/tusharsolanki9845-dev/ai-duniya",
  },
  {
    slug: "alphatech-solutions",
    releaseDate: "Dec 2026",
    category: "web",
    previewImage: "/previews/alphatech-solutions.webp",
    name: "AlphaTech Solutions",
    tagline: "Business website and Android-ready service platform for a technology studio",
    speciality: "Client-facing service delivery — clear packages, quote handoffs, mobile-ready PWA behavior, and a native Android build path.",
    description: "I built a polished service website for AlphaTech Solutions with focused sections for services, packages, process, FAQs, and contact. The experience is designed to turn a visitor's question into a direct quote conversation while remaining fast and installable on mobile.",
    contribution: "I implemented the responsive interface, service and showcase links (`StudySphere`, `campustrack-iec.pages.dev`), accessible navigation and modal flows, WhatsApp quote handoffs, cache-versioned PWA shell, TypeScript build, and Capacitor Android packaging workflow.",
    stack: ["TypeScript", "esbuild", "PWA", "Capacitor", "Android", "Vercel"],
    results: [
      { title: "Clear service journey", detail: "Visitors can move from services and packages to a prefilled quote conversation without a heavy backend or confusing checkout state." },
      { title: "Mobile-ready delivery", detail: "The site includes installable PWA assets and a Capacitor Android path for a more native client experience." },
      { title: "Automated build path", detail: "GitHub Actions builds and publishes a debug Android APK so the mobile release can be tested consistently." },
    ],
    status: "live",
    statusLabel: "live · Android-ready",
    theme: "industrial",
    link: "https://alphatech-solutions.vercel.app",
    linkLabel: "view live site",
    github: "https://github.com/tusharsolanki9845-dev/alphatech-solutions",
    isClient: true,
  },
  {
    slug: "ai-night-security",
    releaseDate: "Dec 2026",
    category: "web",
    previewImage: "/previews/ai-night-security.webp",
    name: "AI Night Security",
    tagline: "Multi-tenant CCTV security platform with Supabase backend & token-gated camera view",
    speciality: "Security operations — package-based camera capacity, server-side bcrypt camera credentials in a private Postgres schema, and AI night incident triage.",
    description: "I built and shipped a full-stack security SaaS platform for account authentication, package-based camera capacity, camera provisioning, bcrypt-verified protected camera viewing, and AI night incident triage. Connected live to Supabase Postgres (with Row Level Security and private schema credential hashing) and Netlify serverless functions (/api/health, /api/ai-triage).",
    contribution: "I designed the dark cyber-security interface, built the Supabase Postgres schema, RLS policies, and SECURITY DEFINER bcrypt verification RPCs, implemented Netlify Functions for health and AI incident triage, and deployed the full-stack application to Netlify.",
    stack: ["React 19", "TypeScript", "Vite", "Supabase Auth & Postgres", "RLS + pgcrypto", "Netlify Functions"],
    results: [
      { title: "Live Supabase backend & auth", detail: "Authenticated operator accounts, quiet-hours preferences, package tiers, cameras, and AI night alerts persist in Supabase Postgres with strict Row Level Security." },
      { title: "Zero-exposure protected camera view", detail: "Per-camera viewer passwords are stored as bcrypt hashes in an unexposed private schema; unlocking verifies credentials server-side and issues a 15-minute audit-logged token." },
      { title: "AI night triage & mobile ready", detail: "Includes live /api/ai-triage threat scoring, interactive IR Night Vision canvas monitoring, severity filtering, and verified end-to-end persistence on Netlify." },
    ],
    status: "live",
    statusLabel: "live · Supabase + Netlify backend",
    theme: "industrial",
    link: "https://ai-night-security.netlify.app",
    linkLabel: "view live dashboard",
    github: "https://github.com/tusharsolanki9845-dev/ai-night-security",
  },
  {
    slug: "webclient-hunter",
    releaseDate: "Aug 2026",
    category: "web",
    previewImage: "/previews/webclient-hunter.webp",
    name: "WebClient Hunter",
    tagline: "Evidence-first web prospect research for freelancers and local businesses",
    speciality: "Research boundaries — source-labelled OpenStreetMap discovery, explicit heuristic checks, and a protected performance-audit route.",
    description: "I built a SaaS-style prospect-research workspace that keeps discovery evidence separate from website heuristics and labels sample dashboard content as sample-only rather than presenting it as customer activity.",
    contribution: "I designed the evidence-first interface, public discovery boundaries, protected PageSpeed route, production health checks, and truthful demo disclosures.",
    stack: ["JavaScript", "OpenStreetMap", "Nominatim", "Protected PageSpeed Route", "Vercel"],
    results: [
      { title: "Evidence-labelled discovery", detail: "Public discovery and website signals are presented as separate, bounded checks rather than invented lead intelligence." },
      { title: "Protected audit boundary", detail: "The live backend health endpoint responds, while the protected PageSpeed route returns 401 before an unauthenticated request can process a URL." },
      { title: "Honest demo state", detail: "Sample dashboard records are visibly labelled so visitors do not mistake them for customer activity or measured outcomes." },
    ],
    status: "live",
    statusLabel: "frontend live · protected route verified",
    theme: "civic",
    link: "https://webclient-hunter-ai.vercel.app",
    linkLabel: "view live demo",
    github: "https://github.com/tusharsolanki9845-dev/Webclient-hunter-ai",
  },
  {
    slug: "iec-college-campus-track",
    releaseDate: "Dec 2026",
    category: "campus",
    previewImage: "/previews/iec-campus-track.webp",
    name: "IEC College Campus Track",
    tagline: "Role-based student, subject-teacher & admin companion for IEC College",
    speciality: "Role-scoped college operations — mandatory student login & sign-up, section-wise subject roll call for teachers, and full admin oversight alongside What-If attendance simulation and AKTU SGPA/CGPA tracking.",
    description: "I built and deployed a role-based college companion for IEC College of Engineering & Technology (AKTU). Students sign up for isolated attendance, calendar logs, What-If skip simulation, weekly timetables, internal marks (/50), and SGPA/CGPA tools; subject teachers manage roll call, sessional scores, tasks, and notices per assigned course; and administrators inspect and edit any workspace, user, subject, or directory record anytime.",
    contribution: "I architected and shipped the React 19 + TypeScript application, role-gated Student/Teacher/Admin authentication, SVG attendance & SGPA visualizations, interactive attendance calendar & skip simulator, AKTU internal marks & CGPA calculator, responsive modal bottom-sheets, and Cloudflare Pages deployment.",
    stack: ["React 19", "TypeScript", "Vite", "Cloudflare Pages", "SVG Charts", "Local Persistence"],
    results: [
      { title: "Role-based Student, Teacher & Admin portals", detail: "Mandatory login and sign-up gate separates each student's attendance and timetable, scopes teachers to their assigned subjects with section-wise roll call, and gives administrators full oversight anytime." },
      { title: "Interactive attendance & AKTU academic tools", detail: "Includes a What-If skip simulator, monthly calendar attendance log, AKTU /50 internal marks tracker, live SGPA/CGPA calculator, and saved/interested campus notice filters." },
      { title: "Verified live & responsive", detail: "Type-checked, built, and verified end-to-end across Student, Teacher, and Admin flows on desktop and mobile viewports at campustrack-iec.pages.dev." },
    ],
    status: "live",
    statusLabel: "live · role-based campus portal",
    theme: "civic",
    link: "https://campustrack-iec.pages.dev",
    linkLabel: "view live website",
    github: "https://github.com/tusharsolanki9845-dev/campustrack-iec",
  },
  {
    slug: "studysphere",
    releaseDate: "Dec 2026",
    category: "campus",
    previewImage: "/previews/studysphere.webp",
    name: "StudySphere",
    tagline: "Free academic hub for AKTU & CCSU B.Tech notes, PYQs, syllabus, and practicals",
    speciality: "Structured academic navigation — course-by-course subjects, verified notes, past papers, and an offline-ready PWA deployed on Cloudflare Pages + Workers.",
    description: "I built StudySphere as an open-access student learning platform covering AKTU and CCSU subjects, unit-wise syllabus notes, previous-year question papers, and practical guides with zero paywalls or artificial gates.",
    contribution: "I built the React/TypeScript frontend, Cloudflare Worker API integration, course/semester catalog expansion for AKTU and CCSU students, responsive navigation, and PWA caching.",
    stack: ["React", "TypeScript", "Vite", "Cloudflare Pages", "Cloudflare Workers", "PWA"],
    results: [
      { title: "Full AKTU & CCSU coverage", detail: "Organises semester subjects, notes, PYQs, and practical manuals clearly for engineering students." },
      { title: "Edge-hosted availability", detail: "Static frontend on Cloudflare Pages paired with an Express/Worker API layer and offline PWA support." },
      { title: "Open student access", detail: "Every free study resource opens directly without sign-up walls or misleading metrics." },
    ],
    status: "live",
    statusLabel: "live · Cloudflare Pages",
    theme: "civic",
    link: "https://studysphere-44q.pages.dev",
    linkLabel: "view live site",
    github: "https://github.com/tusharsolanki9845-dev/studysphere",
  },
  {
    slug: "pdfhub",
    releaseDate: "Dec 2026",
    category: "web",
    previewImage: "/previews/pdfhub.webp",
    name: "PDFHub",
    tagline: "Privacy-first browser toolbox for 20+ everyday PDF and document utilities",
    speciality: "Local client-side processing — merge, split, rotate, watermark, image-to-PDF, and inspection utilities running inside the browser without server uploads.",
    description: "I built PDFHub as an open, ad-free document utility suite on Netlify where files stay on the user's device during processing rather than being uploaded to external servers.",
    contribution: "I architected the Next.js responsive tool directory, browser-side pdf-lib transformations, accessible controls, refined editorial UI copy, and Netlify production deployment.",
    stack: ["Next.js", "TypeScript", "pdf-lib", "Tailwind CSS", "Netlify"],
    results: [
      { title: "20+ browser-local tools", detail: "Handles merging, extracting, rotating, numbering, and image conversion without account gates or watermarks." },
      { title: "On-device file privacy", detail: "Processing happens locally in browser memory, so user documents never touch an external upload queue." },
      { title: "Fast direct workflow", detail: "Clean tool navigation and instant downloads tested end-to-end as a first-time user." },
    ],
    status: "live",
    statusLabel: "live · Netlify",
    theme: "warm",
    link: "https://pdfhub-toolbox.netlify.app",
    linkLabel: "view live site",
    github: "https://github.com/tusharsolanki9845-dev/pdfhub",
  },
  {
    slug: "omniflow",
    releaseDate: "Dec 2026",
    category: "web",
    previewImage: "/previews/omniflow.webp",
    name: "OmniFlow",
    tagline: "Personal AI control center for task orchestration, approvals, and workflow tracking",
    speciality: "Unified personal operations — account-scoped tasking, approval queues, project timelines, and AI-assisted command workflows deployed on Netlify.",
    description: "I built OmniFlow as a centralized control center to organize projects, review queues, and AI-assisted workflows from a single responsive interface backed by persistent account state.",
    contribution: "I streamlined the dashboard navigation, account tasking verification, approval workflow controls, Express/Gemini service integration, and Netlify deployment.",
    stack: ["React", "TypeScript", "Express", "Firebase Auth", "Tailwind CSS", "Netlify"],
    results: [
      { title: "Account-verified tasking", detail: "Tested end-to-end with fresh user registration, task creation, approval toggles, and project state updates." },
      { title: "Focused command interface", detail: "Removed cluttered placeholders so every route and action reflects working functionality." },
      { title: "Live Netlify deployment", detail: "Hosted continuously on Netlify with responsive desktop and mobile layouts." },
    ],
    status: "live",
    statusLabel: "live · Netlify",
    theme: "industrial",
    link: "https://gentle-basbousa-10894f.netlify.app",
    linkLabel: "view live site",
    github: "https://github.com/tusharsolanki9845-dev/omniflow-ai-control-center",
  },
  {
    slug: "agentatlas",
    releaseDate: "Dec 2026",
    category: "web",
    previewImage: "/previews/agentatlas.webp",
    name: "AgentAtlas",
    tagline: "3D global directory exclusively indexing verified free AI tools and location-aware discovery",
    speciality: "Interactive 3D globe exploration — curated free global AI catalog, region-aware matching, and Netlify serverless deployment configuration.",
    description: "I built AgentAtlas as an interactive 3D directory dedicated strictly to free AI tools worldwide, pairing an animated 3D spatial interface with category filters and regional discovery.",
    contribution: "I upgraded the 3D scene visuals, added location-aware native AI recommendations, purged non-free web directories to focus purely on free AI tools, and refined matching fallbacks.",
    stack: ["React", "TypeScript", "TanStack Start", "Three.js / 3D", "Supabase", "Netlify config"],
    results: [
      { title: "Interactive 3D discovery", detail: "Spatial 3D visual presentation highlights global free AI tools with smooth category filtering and detail sheets." },
      { title: "Location-aware recommendations", detail: "Supports optional regional access to surface native and fast-working free AI assistants." },
      { title: "Pure free-AI focus", detail: "Curated specifically around free AI tools with resilient local fallback when external matching keys are absent." },
    ],
    status: "live",
    statusLabel: "live · Vercel",
    theme: "civic",
    link: "https://agentatlas-tau.vercel.app",
    linkLabel: "view live site",
    github: "https://github.com/tusharsolanki9845-dev/agentatlas",
  },
  {
    slug: "proctorx",
    releaseDate: "Dec 2026",
    category: "campus",
    previewImage: "/previews/proctorx.webp",
    name: "ProctorX",
    tagline: "Privacy-conscious online assessment platform with local AI signals and audit trails",
    speciality: "Assessment integrity — permission-first MediaPipe camera/audio signals, server-side MCQ scoring, configurable focus policies, and role-scoped review workflows.",
    description: "I built and deployed a full-stack online exam and proctoring platform backed by Firebase Firestore, Firebase Auth, tRPC, and serverless Netlify Functions. Candidates verify devices with explicit consent and take timed assessments with server-recorded answers, while administrators manage exam policies, review integrity timelines, handle support messages, and export CSV/PDF reports.",
    contribution: "I designed the assessment OS interface, implemented the tRPC + Express/Netlify Functions backend, integrated Firebase Auth and Firestore persistence, built local focus/audio/face-presence signal monitoring and PDF report export, and verified 62 automated unit and procedure tests.",
    stack: ["React 19", "TypeScript", "tRPC", "Firebase Auth & Firestore", "MediaPipe", "Netlify Functions"],
    results: [
      { title: "Server-side scoring & isolation", detail: "Correct options stay on the server during active attempts, candidate reports are strictly owner-scoped, and administrator consoles enforce role-based access." },
      { title: "Configurable integrity thresholds", detail: "Supports face-absence, multi-face, focus-loss, and optional microphone-level triggers with full-brightness dark-cyber `/signin`, `/signup`, and 404 routes." },
      { title: "Verified full-stack test suite", detail: "Backed by 22 passing Vitest test files (62 tests, 3 env-gated skipped), /api/health diagnostics, candidate profile editing, and administrator inventory filters." },
    ],
    status: "live",
    statusLabel: "live · Firebase + tRPC backend",
    theme: "industrial",
    link: "https://proctorx-assessment.netlify.app",
    linkLabel: "view live platform",
    github: "https://github.com/tusharsolanki9845-dev/proctorx",
  },
  {
    slug: "crocksy",
    releaseDate: "Dec 2026",
    category: "commerce",
    previewImage: "/previews/crocksy.webp",
    name: "Crocksy",
    tagline: "Full-stack luxury crockery e-commerce platform",
    speciality: "Commerce operations — authentication, cart, wishlist, checkout, and admin control in one storefront.",
    description: "I built and deployed a responsive e-commerce platform with authentication, cart, wishlist, checkout, and an owner administration flow, then moved its customer data path to Firebase.",
    contribution: "I owned the storefront UX, account flows, cart state, contact confirmation & owner asset cleanup, protected data migration, and production fixes (17/17 passing tests).",
    stack: ["HTML/CSS/JS", "Firebase Auth", "Firestore", "Vercel"],
    results: [
      { title: "Customer account flow", detail: "Email/password and Google entry points, with mobile-sized password controls tested for clear touch targets." },
      { title: "Commerce workflow", detail: "Catalog, account-scoped cart and wishlist behavior, live contact alerts (`+91 63960 15608`), and COD or manual UPI confirmation through WhatsApp." },
      { title: "Trust-first storefront", detail: "Public ratings and testimonials were removed rather than invented; customer data stays behind Firebase controls." },
    ],
    status: "live",
    statusLabel: "live",
    theme: "luxury",
    link: "https://crocksy.vercel.app",
    linkLabel: "view project",
    github: "https://github.com/tusharsolanki9845-dev/Crocksy",
  },
  {
    slug: "ironclasp",
    releaseDate: "Dec 2026",
    category: "commerce",
    previewImage: "/previews/ironclasp.webp",
    name: "IRONCLASP",
    tagline: "E-commerce store for a hardware manufacturer client",
    speciality: "Hardware commerce operations — Firestore-backed catalog and orders, protected admin access, manual phone-confirmation handoff, and free-tier deployment design.",
    description: "I migrated this hardware-store product from local files to Firestore, then deployed its Node/Express storefront on a no-cost Vercel runtime with server-only Firebase credentials. The current public checkout submits a request for WhatsApp phone confirmation; it does not show a live card or UPI payment selector.",
    contribution: "I rebuilt persistence, protected `/admin` and order routes, added race-safe catalog search, disabled unsafe free-tier uploads, and verified 9/9 automated tests plus live checkout/admin paths.",
    stack: ["Vanilla JS", "Node.js", "Express", "Firestore", "WhatsApp Confirmation", "PWA", "Vercel"],
    results: [
      { title: "Firestore-backed state", detail: "Products, orders, stock changes, and backup metadata moved from local JSON into transactional Firestore operations." },
      { title: "Protected operations", detail: "Admin sessions are signed (owner-scoped identity, env-driven server password); unauthenticated order-record access is rejected." },
      { title: "Truthful request state", detail: "The public flow validates phone inputs cleanly and submits a request for WhatsApp phone confirmation before accepting any order." },
    ],
    status: "live",
    statusLabel: "live · Firestore-backed",
    theme: "industrial",
    link: "https://ironclasp-store-live.vercel.app",
    linkLabel: "view live site",
    github: "https://github.com/tusharsolanki9845-dev/ironclasp",
    isClient: true,
  },
  {
    slug: "pizza-connect",
    releaseDate: "Dec 2026",
    category: "commerce",
    previewImage: "/previews/pizza-connect.webp",
    name: "Pizza Connect",
    tagline: "Production ordering PWA for a local pizzeria & bakery in Khurja",
    speciality: "WhatsApp-first ordering — a 54-item menu, persistent cart with inline quantity steppers, payment intent, and direct outlet confirmation.",
    description: "I built a mobile-first ordering PWA for a Khurja outlet with a 54-item vegetarian menu, persistent cart with in-drawer quantity controls, COD and UPI options, OpenStreetMap/Google map embeds, a WhatsApp confirmation handoff, and offline support.",
    contribution: "I implemented the menu experience, cart drawer stepper and payment-intent flow, strict CSP headers, offline-ready PWA support, and contrast/typography refinements.",
    stack: ["HTML/CSS/JS", "PWA", "COD / UPI", "WhatsApp Ordering", "Vercel"],
    results: [
      { title: "Offline-ready storefront", detail: "Install-ready assets and a resilient cache keep the core menu experience available when connectivity is intermittent." },
      { title: "Clear WhatsApp handoff", detail: "In-drawer `−`/`+` steppers and customer details bundle cleanly into one order request for outlet confirmation." },
      { title: "Flexible payment intent", detail: "COD and UPI choices are captured before the order request, making the intended payment method clear to the outlet." },
    ],
    status: "live",
    statusLabel: "live",
    theme: "warm",
    link: "https://pizza-connect-pwa-crocksy.vercel.app",
    linkLabel: "view live site",
    github: "https://github.com/tusharsolanki9845-dev/pizza-connect-pwa",
    isClient: true,
  },
  {
    slug: "tehsil-sahayak",
    releaseDate: "Dec 2026",
    category: "civic",
    previewImage: "/previews/tehsil-sahayak.webp",
    name: "Tehsil Sahayak",
    tagline: "Bilingual civic-services guidance PWA for Uttar Pradesh residents",
    speciality: "Civic navigation — 100,800 source-traceable Hindi/English search phrasings linked to official service routes for certificates, land records, and grievances.",
    description: "I built a bilingual civic-service PWA that helps Uttar Pradesh residents search for the correct official route before visiting a tehsil office, with 100,800 labelled query phrasings that retrieve cited service cards rather than unsupported policy answers.",
    contribution: "I structured the plain-language service flows, bilingual retrieval index, strict Indian PIN format checker, mobile navigation drawer, full Hindi translations, and official-link handoffs (16/16 automated tests).",
    stack: ["JavaScript", "Bilingual UX", "PWA", "Source-traceable Search", "Official Service Links"],
    results: [
      { title: "100,800 search routes", detail: "Labelled Hindi and English search phrasings guide visitors to source-linked service cards across 7 UP civic services without claiming to provide official decisions." },
      { title: "Official-route evidence", detail: "Each indexed phrasing maps to an existing service record with an official government URL and a displayed source-review date." },
      { title: "Privacy-first civic guidance", detail: "Rejects invalid PIN patterns like 000000 locally, collects no application data, and directs visitors to confirm requirements with the responsible authority." },
    ],
    status: "live",
    statusLabel: "live",
    theme: "civic",
    link: "https://tehsil-sahayak.vercel.app",
    linkLabel: "view live site",
    github: "https://github.com/tusharsolanki9845-dev/tehsil-sahayak",
  },
  {
    slug: "nestnavi",
    releaseDate: "Dec 2026",
    category: "web",
    previewImage: "/previews/nestnavi.webp",
    name: "NestNavi",
    tagline: "Trust-first hostel, PG & co-living finder for students and working professionals",
    speciality: "Verified listing operations — Firebase-backed public records, a device-only shortlist, mobile drawer nav, and an authorised administrator workspace without placeholder properties.",
    description: "I built a browser-first hostel and PG finder whose public cards load only from Firestore records marked as published. Until an authorised administrator reviews a genuine record, the live site presents an honest empty state instead of invented properties.",
    contribution: "I designed the transparent discovery and shortlist flows, mobile navigation drawer, owner-review handoff, Google-authenticated administrator workspace, Firestore access controls, and cache-safe PWA delivery (12/12 passing tests).",
    stack: ["JavaScript", "Firebase", "Firestore", "Google Sign-In", "PWA", "Vercel"],
    results: [
      { title: "Genuine public inventory", detail: "The public finder queries only Firestore listings approved for publication and disables sorting until at least two published stays exist." },
      { title: "Protected listing controls", detail: "A Google-authenticated workspace is restricted to the authorised owner account for creating, editing, publishing, unpublishing, or removing listing records." },
      { title: "Cache-safe release", detail: "The service worker now uses versioned network-first navigation, preventing a returning browser from continuing to receive retired sample-listing code." },
    ],
    status: "live",
    statusLabel: "live · Firestore-backed",
    theme: "civic",
    link: "https://nestnavi-hostel-pg-finder.vercel.app",
    linkLabel: "view live site",
    github: "https://github.com/tusharsolanki9845-dev/nestnavi-hostel-pg-finder",
  },
  {
    slug: "taskclick",
    releaseDate: "Nov 2026",
    category: "web",
    previewImage: "/previews/taskclick.webp",
    name: "TaskClick",
    tagline: "Review-first microtask rewards platform for India and the United States",
    speciality: "Trust-aware earning workflows — verified task completion, auditable points, review-first wallet states, country-ready payouts, and fraud controls.",
    description: "I built TaskClick as a broader microtask marketplace where members can discover surveys, research, testing, moderation, transcription, data, and sponsor tasks, then submit evidence for review before points become withdrawable. The refreshed release adds a sharper responsive landing page, task sorting, result-count feedback, review-first cues, and a proper product mark.",
    contribution: "I designed and implemented the task catalog, responsive UI system, evidence-based submissions, points ledger, referrals, country-aware payout methods, admin review queues, signed sponsor webhook intake, fraud scoring, deployment pipeline, monitoring hooks, and India/US rollout foundation.",
    stack: ["React", "TypeScript", "Express", "Drizzle", "MySQL", "Responsive UI", "Fraud controls", "GitHub Actions"],
    results: [
      { title: "Review before reward", detail: "Task evidence stays pending until a reviewer approves the work, keeping the wallet trail distinct from unverified activity." },
      { title: "Broader task catalog", detail: "The product supports eight task categories, searchable and sortable listings, member levels, a leaderboard, referrals, and a sponsor-facing webhook foundation." },
      { title: "Country-ready payouts", detail: "India and US profile defaults are modeled alongside UPI, bank, PayPal, ACH, gift-card, and mobile-money payout options." },
      { title: "Clearer product surface", detail: "The public workbench now communicates verification, evidence, and payout boundaries at a glance, with responsive layouts tested at desktop and mobile widths." },
    ],
    status: "live",
    statusLabel: "live · Vercel",
    theme: "civic",
    link: "https://taskclick-murex.vercel.app",
    linkLabel: "view live site",
    github: "https://github.com/tusharsolanki9845-dev/taskclick",
  },
  {
    slug: "aeris",
    releaseDate: "Aug 2026",
    category: "web",
    previewImage: "/previews/aeris.webp",
    name: "Aeris",
    tagline: "Location-first live weather desk for everyday decisions",
    speciality: "Weather at a glance — local forecast discovery, flexible units, and a calm, focused interface.",
    description: "Aeris turns local weather into a clear daily view, helping people start with their current location or choose a city instead.",
    contribution: "I shaped the location-first experience, live forecast presentation, unit switching, and calm weather-focused visual system.",
    stack: ["Live Weather", "Location-first UX", "Open-Meteo"],
    results: [
      { title: "Start with place", detail: "Use device location for a local forecast or choose a city when you want a different view." },
      { title: "Read it quickly", detail: "A focused interface keeps the weather signal clear without overwhelming the first visit." },
      { title: "Choose your units", detail: "Switch between Celsius and Fahrenheit to match personal preference." },
    ],
    status: "live",
    statusLabel: "live · Open-Meteo",
    theme: "civic",
    link: "https://weathernow-zmvf3inw.manus.space",
    linkLabel: "view live site",
  },
];

const moreProjects: { name: string; status: string; speciality: string; description: string; link?: string; linkLabel?: string }[] = [
  { name: "Build Before You're Ready", status: "shipped", speciality: "Beginner-first developer roadmap", description: "Self-published ebook guiding beginner developers from first line of code to junior-ready." },
  { name: "Birthday Surprise Site", status: "live", speciality: "Emotional interaction design", description: "A single-file interactive site built for my brother — animations, sound effects, and SVG art." },
];

const integrationExperience = [
  { name: "OpenStreetMap", detail: "Source-labelled public discovery and location-map foundations." },
  { name: "Nominatim", detail: "Policy-aware fixed-address geocoding and place-search handoffs." },
  { name: "Firebase", detail: "Authentication, Firestore access rules, and protected administrator workflows." },
  { name: "EmailJS", detail: "Owner-configured, client-side email notices with explicit recipient validation and bounded resend behaviour." },
  { name: "PageSpeed route", detail: "A server-protected audit boundary that rejects unauthenticated requests before analysis." },
  { name: "WhatsApp handoff", detail: "Human-confirmed local ordering and enquiry workflows without claiming automatic acceptance." },
];

const credentials: Credential[] = [
  {
    title: "Shields Up: Cybersecurity Job Simulation",
    issuer: "Forage",
    completed: "Completed June 2026",
    focus: "Practical work in zero-day vulnerability response and technical ransomware bypass.",
  },
  {
    title: "Cybersecurity Analyst Job Simulation",
    issuer: "Forage",
    completed: "Completed June 2026",
    focus: "Identity and access management fundamentals, strategy assessment, solution design, and platform integration.",
  },
  {
    title: "Project Manager Job Simulation",
    issuer: "Forage",
    completed: "Completed June 2026",
    focus: "Developing key performance indicators and managing project dashboards.",
  },
  {
    title: "Cybersecurity Job Simulation",
    issuer: "Forage",
    completed: "Completed June 2026",
    focus: "Designing phishing email simulations and interpreting simulation results.",
  },
  {
    title: "EY Technology Risk Virtual Job Simulation",
    issuer: "Forage",
    completed: "Completed July 2026",
    focus: "Technology-risk fundamentals, business interaction, probing questions, teamwork, and conclusion planning.",
  },
];

const featuredProjectOrder = ["TaskClick", "StudySphere", "PDFHub", "OmniFlow", "AgentAtlas", "Pizza Connect", "IRONCLASP", "AlphaTech Solutions", "Crocksy", "AI Duniya", "Tehsil Sahayak", "WebClient Hunter", "IEC College Campus Track", "ProctorX", "Aeris", "AI Night Security"];

const projectFilters = [
  { id: "all", label: "All releases" },
  { id: "client", label: "Client builds" },
  { id: "web", label: "Web & SaaS" },
  { id: "campus", label: "Campus" },
  { id: "commerce", label: "Commerce" },
  { id: "civic", label: "Civic" },
] as const;

const portfolioProjects = [...projects].sort((left, right) => {
  const leftPosition = featuredProjectOrder.indexOf(left.name);
  const rightPosition = featuredProjectOrder.indexOf(right.name);
  return (leftPosition === -1 ? 999 : leftPosition) - (rightPosition === -1 ? 999 : rightPosition);
});

const releaseSnapshot = [
  { state: "verified live", title: "Public releases across Vercel, Netlify & Cloudflare", detail: "All 17 featured releases — including AI Duniya, AlphaTech Solutions, Aeris, IEC College Campus Track (campustrack-iec.pages.dev), StudySphere (studysphere-44q.pages.dev), PDFHub (pdfhub-toolbox.netlify.app), OmniFlow (gentle-basbousa-10894f.netlify.app), AgentAtlas (agentatlas-tau.vercel.app), TaskClick (taskclick-murex.vercel.app), ProctorX, AI Night Security, Pizza Connect, Tehsil Sahayak, NestNavi, IRONCLASP, Crocksy, and WebClient Hunter — are verified live across their public URLs." },
  { state: "verified live", title: "Role-based campus portal", detail: "IEC College Campus Track is live on Cloudflare Pages (campustrack-iec.pages.dev) with mandatory Student login/sign-up, subject-scoped Teacher roll call and internal marks, Administrator oversight, and interactive AKTU academic tools." },
  { state: "protected by design", title: "Private workspace boundary", detail: "WebClient Hunter keeps saved records and its protected audit route behind authentication, while the evidence-first public workspace remains available for exploration." },
  { state: "intentional human handoff", title: "Core product boundaries", detail: "Pizza Connect uses WhatsApp for custom-cake consultation, Crocksy uses COD or manual UPI confirmation, and NestNavi shows only authorised published listings without placeholder properties or public owner contacts." },
];

function AnimatedStat({ count, label }: { count: number; label: string }) {
  const [display, setDisplay] = useState(0);
  const [started, setStarted] = useState(false);
  const nodeRef = useState(() => ({ current: null as HTMLDivElement | null }))[0];

  useEffect(() => {
    const node = nodeRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(count);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [count, nodeRef]);

  useEffect(() => {
    if (!started) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(count);
      return;
    }
    const duration = 1200;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(count * eased));
      if (t < 1) frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [started, count]);

  return (
    <div className="stat" ref={(node) => { nodeRef.current = node; }}>
      <div className="stat-number">{display}{count < 2029 ? "+" : ""}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

function formatMockupHost(link: string | null, slug: string) {
  if (!link) return `${slug}.local`;
  try {
    return new URL(link).hostname.replace(/^www\./, "");
  } catch {
    return `${slug}.app`;
  }
}

function ProjectMockup({
  theme,
  name,
  previewImage,
  slug,
  category,
  status,
  tagline,
  stack,
  link,
}: {
  theme: Project["theme"];
  name: string;
  previewImage?: string;
  slug: string;
  category: Project["category"];
  status: Project["status"];
  tagline: string;
  stack: string[];
  link: string | null;
}) {
  if (previewImage) {
    return (
      <div className="project-stage" aria-hidden="false">
        <div className="project-stage-shadow" aria-hidden="true" />
        <div className={`project-mockup project-preview ${theme}`} role="img" aria-label={`${name} live project preview`}>
          <div className="project-mockup-glare" aria-hidden="true" />
          <img src={previewImage} alt={`${name} live website preview`} loading="lazy" />
          <span className="project-preview-label">live interface</span>
        </div>
      </div>
    );
  }

  const host = formatMockupHost(link, slug);
  const topStack = stack.slice(0, 3);

  return (
    <div className="project-stage" aria-hidden="false">
      <div className="project-stage-shadow" aria-hidden="true" />
      <div className={`project-mockup ${theme}`} role="img" aria-label={`${name} project preview`}>
        <div className="project-mockup-glare" aria-hidden="true" />
        <div className="mockup-window">
          <div className="mockup-top">
            <span className="mockup-dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="mockup-url">{host}</span>
            <span className={`mockup-state ${status}`}>{status}</span>
          </div>
          <div className="mockup-content">
            <div className="mockup-kicker">{category} · build preview</div>
            <div className="mockup-heading">{name}</div>
            <p className="mockup-tagline">{tagline}</p>
            <div className="mockup-stack">
              {topStack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            <div className="mockup-lines" aria-hidden="true"><i /><i /><i /></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroField() {
  const [field, setField] = useState({ x: 50, y: 50, pressed: false });

  const updateField = (event: ReactPointerEvent<HTMLDivElement>, pressed = field.pressed) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    setField({
      x: Math.max(0, Math.min(100, ((event.clientX - bounds.left) / bounds.width) * 100)),
      y: Math.max(0, Math.min(100, ((event.clientY - bounds.top) / bounds.height) * 100)),
      pressed,
    });
  };

  return (
    <div
      className={`hero-field ${field.pressed ? "is-pressed" : ""}`}
      style={{
        "--hero-x": `${field.x}%`,
        "--hero-y": `${field.y}%`,
        "--hero-shift-x": `${(field.x - 50) * 0.16}px`,
        "--hero-shift-y": `${(field.y - 50) * 0.16}px`,
        "--hero-shift-x-reverse": `${(field.x - 50) * -0.1}px`,
        "--hero-shift-y-reverse": `${(field.y - 50) * -0.1}px`,
        "--hero-rotate-x": `${(field.y - 50) * -0.28}deg`,
        "--hero-rotate-y": `${(field.x - 50) * 0.28}deg`,
      } as CSSProperties}
      onPointerMove={(event) => updateField(event, event.currentTarget.hasPointerCapture(event.pointerId))}
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId);
        updateField(event, true);
      }}
      onPointerUp={(event) => {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
        updateField(event, false);
      }}
      onPointerCancel={() => setField({ x: 50, y: 50, pressed: false })}
      onPointerLeave={() => setField({ x: 50, y: 50, pressed: false })}
      aria-label="Interactive portfolio signal field. Move a pointer or drag to shift the visual layers."
      role="img"
    >
      <div className="hero-field-grid" aria-hidden="true" />
      <CyberGlobe />
      <div className="hero-field-hud" aria-hidden="true">
        <span className="hud-corner hud-tl" />
        <span className="hud-corner hud-tr" />
        <span className="hud-corner hud-bl" />
        <span className="hud-corner hud-br" />
        <span className="hud-tag">3D · NEURAL CORE</span>
      </div>
      <div className="hero-field-copy">
        <span>Interaction layer</span>
        <strong>Drag or tap the sphere.</strong>
        <p>Pointer and touch responsive</p>
      </div>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [roleText, setRoleText] = useState("");
  const [visibleSections, setVisibleSections] = useState<Set<string>>(() => new Set(["stats", "projects"]));
  const [activeSection, setActiveSection] = useState("top");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [themeTransitioning, setThemeTransitioning] = useState(false);
  const [activeProjectFilter, setActiveProjectFilter] = useState<(typeof projectFilters)[number]["id"]>("all");
  const [contactForm, setContactForm] = useState<ContactFormPayload>({ name: "", email: "", topic: "freelance", message: "" });
  const [contactStarted, setContactStarted] = useState(false);
  const [contactStatus, setContactStatus] = useState("");
  const [copiedContact, setCopiedContact] = useState<"email" | "phone" | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [istTime, setIstTime] = useState("");
  const cursorGlowRef = useRef<HTMLDivElement | null>(null);
  const toastTimerRef = useRef<number | undefined>(undefined);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 2200);
  };

  const copyContactValue = async (field: "email" | "phone", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedContact(field);
      showToast(field === "email" ? "Copied email to clipboard" : "Copied phone number");
      window.setTimeout(() => setCopiedContact((current) => (current === field ? null : current)), 2000);
    } catch {
      setContactStatus(`Copy ${value} directly if clipboard access is blocked.`);
    }
  };

  useEffect(() => {
    const formatIST = () => {
      try {
        return new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }).format(new Date()).toUpperCase() + " IST";
      } catch {
        return "IST";
      }
    };
    setIstTime(formatIST());
    const id = window.setInterval(() => setIstTime(formatIST()), 15000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCmdOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(hover: none)").matches) return;
    const node = cursorGlowRef.current;
    if (!node) return;
    let frame = 0;
    let mx = -999;
    let my = -999;
    const paint = () => {
      frame = 0;
      node.style.setProperty("--cursor-x", `${mx}px`);
      node.style.setProperty("--cursor-y", `${my}px`);
      node.classList.add("is-active");
    };
    const onMove = (event: PointerEvent) => {
      mx = event.clientX;
      my = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(paint);
    };
    const onLeave = () => node.classList.remove("is-active");
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    const nextTheme = savedTheme === "light" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedMotion) {
      setThemeTransitioning(true);
      window.setTimeout(() => setThemeTransitioning(false), 700);
    }
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("portfolio-theme", nextTheme);
    showToast(`Switched to ${nextTheme} mode`);
  };

  useEffect(() => {
    let timer: number | undefined;
    const role = roles[roleIndex];
    let position = 0;
    setRoleText("");
    const type = () => {
      position += 1;
      setRoleText(role.slice(0, position));
      if (position < role.length) {
        timer = window.setTimeout(type, 38);
      } else {
        timer = window.setTimeout(() => setRoleIndex((index) => (index + 1) % roles.length), 2100);
      }
    };
    timer = window.setTimeout(type, 240);
    return () => {
      if (timer) window.clearTimeout(timer);
    };
  }, [roleIndex]);

  useEffect(() => {
    const revealElements = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const thresholdY = window.innerHeight + 120;
    const initiallyVisible = revealElements
      .filter((element) => element.getBoundingClientRect().top < thresholdY && element.id)
      .map((element) => element.id);
    if (initiallyVisible.length) {
      setVisibleSections((previous) => {
        const next = new Set(previous);
        initiallyVisible.forEach((id) => next.add(id));
        return next;
      });
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setVisibleSections((previous) => {
            const next = new Set(previous);
            next.add(entry.target.id);
            return next;
          });
        });
      },
      { rootMargin: "200px 0px 200px 0px", threshold: 0 },
    );
    revealElements.forEach((element) => revealObserver.observe(element));

    const navigationSections = new Set(["about", "process", "skills", "credentials", "projects", "faq", "resume", "contact"]);
    const navigationObserver = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting && navigationSections.has(entry.target.id));
        if (current) setActiveSection(current.target.id);
      },
      { rootMargin: "-28% 0px -58%", threshold: 0 },
    );
    navigationSections.forEach((id) => {
      const section = document.getElementById(id);
      if (section) navigationObserver.observe(section);
    });

    return () => {
      revealObserver.disconnect();
      navigationObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    let frame = 0;
    const updateScrollProgress = () => {
      frame = 0;
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollableHeight > 0 ? Math.min(window.scrollY / scrollableHeight, 1) : 0);
      setShowBackToTop(window.scrollY > 520);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScrollProgress);
    };
    updateScrollProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);
    const visiblePortfolioProjects = activeProjectFilter === "all"
    ? portfolioProjects
    : activeProjectFilter === "client"
      ? portfolioProjects.filter((project) => project.isClient)
      : portfolioProjects.filter((project) => project.category === activeProjectFilter);

  const trackContactStart = () => {
    if (contactStarted) return;
    setContactStarted(true);
    track("contact_form_started", { placement: "portfolio" });
  };

  const copyContactMessage = async () => {
    const topicLabels: Record<ContactFormPayload["topic"], string> = {
      freelance: "A freelance project",
      internship: "An internship opportunity",
      collaboration: "A collaboration",
      other: "Something else",
    };
    const text = [
      `Name: ${contactForm.name || "(not provided)"}`,
      `Email: ${contactForm.email || "(not provided)"}`,
      `Topic: ${topicLabels[contactForm.topic]}`,
      "",
      contactForm.message || "(no message entered)",
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setContactStatus("Copied your message to the clipboard — paste it into WhatsApp or email.");
      showToast("Copied message to clipboard");
    } catch {
      setContactStatus("Clipboard access was blocked. Copy the message text directly from the box.");
    }
  };

  const submitContactForm = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    track("contact_form_submitted", { placement: "portfolio", topic: contactForm.topic, handoff: "email_draft" });
    setContactStatus("Opening your email draft. Your message is not stored on this website.");
    window.location.href = buildContactEmailUrl(contactForm);
  };

  return (
    <div className={`site-shell ${themeTransitioning ? "theme-transitioning" : ""}`}>
      <div className="cursor-glow" ref={cursorGlowRef} aria-hidden="true" />
      <a className="skip-link" href="#top">Skip to main content</a>
      <Suspense fallback={null}><Analytics /></Suspense>
      <header className="site-nav">
        <div className="scroll-progress" aria-hidden="true"><span style={{ transform: `scaleX(${scrollProgress})` }} /></div>
        <div className="wrap nav-inner">
          <a className="brand" href="#top" onClick={closeMenu}>tushar<span className="brand-accent">.dev</span></a>
          <nav id="primary-navigation" className={`nav-links ${menuOpen ? "open" : ""}`} aria-label="Primary navigation">
            {[
              ["Build Log", "#projects"],
              ["About Me", "#about"],
              ["Process", "#process"],
              ["Toolkit", "#skills"],
              ["FAQ", "#faq"],
              ["Résumé", "#resume"],
              ["WhatsApp", "https://wa.me/916396015608?text=Hi%20Tushar%2C%20I%20found%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20project."],
            ].map(([label, href]) => {
              const isExternal = href.startsWith("http");
              const sectionId = isExternal ? "" : href.slice(1);
              return (
                <a
                  key={href}
                  className={!isExternal && activeSection === sectionId ? "active" : ""}
                  href={href}
                  onClick={() => {
                    closeMenu();
                    if (isExternal) track("contact_whatsapp", { location: "nav" });
                  }}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noreferrer" : undefined}
                  aria-current={!isExternal && activeSection === sectionId ? "location" : undefined}
                >{label}</a>
              );
            })}
          </nav>
          <div className="nav-actions">
            <button
              type="button"
              className="cmd-trigger"
              onClick={() => setCmdOpen(true)}
              aria-label="Open quick command palette"
              title="Quick search (Ctrl+K)"
            >
              <Search size={13} aria-hidden="true" />
              <span>Search</span>
              <kbd>Ctrl K</kbd>
            </button>
            <span className="availability"><span className="status-dot" />Available for freelance work</span>
            <button
              className={`theme-toggle ${themeTransitioning ? "is-transitioning" : ""}`}
              type="button"
              onClick={toggleTheme}
              aria-pressed={theme === "light"}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            >
              <Sun className="theme-icon theme-icon-sun" size={15} aria-hidden="true" />
              <span className="theme-track" aria-hidden="true"><span className="theme-thumb" /></span>
              <Moon className="theme-icon theme-icon-moon" size={14} aria-hidden="true" />
              <span className="sr-only">Current theme: {theme}. Toggle color theme.</span>
            </button>
            <button className="menu-button" type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-controls="primary-navigation" aria-label="Toggle navigation">
              {menuOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </header>

      <main id="top" tabIndex={-1}>
        <section className="hero">
          <div className="wrap hero-grid">
            <div className="reveal is-visible">
              <p className="eyebrow">Currently building · Khurja, UP, India</p>
              <h1>Tushar Solanki builds<br /><em>web products that work.</em></h1>
              <div className="rotating-line" aria-live="polite">{roleText}<span aria-hidden="true">_</span></div>
              <p className="hero-lede">Early-career Computer Science student and web developer building practical e-commerce, civic-tech, and SaaS products with <b>JavaScript, React, Node.js, Firebase, and responsive PWA patterns.</b></p>
              <div className="hero-actions">
                <a
                  className="btn btn-primary"
                  href="https://wa.me/916396015608?text=Hi%20Tushar%2C%20I%20found%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => track("contact_whatsapp", { location: "hero" })}
                >
                  Chat on WhatsApp <MessageCircle className="btn-icon" size={15} />
                </a>
                <a className="btn" href="#projects">View projects <ArrowUpRight className="btn-icon" size={15} /></a>
                <a className="btn" href="/Tushar_Solanki_Resume.pdf" download>Download résumé <Download className="btn-icon" size={15} /></a>
              </div>
              <p className="hero-cta-note">Usually replies within a day · Fixed quote after a short discovery call</p>
            </div>

            <div className="hero-visual reveal is-visible">
              <HeroField />
              <div
                className="profile-card"
                aria-label="Profile specification"
                onPointerMove={(event) => {
                  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
                  if (window.matchMedia("(hover: none)").matches) return;
                  const el = event.currentTarget;
                  const bounds = el.getBoundingClientRect();
                  const px = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
                  const py = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));
                  const nx = (px - 0.5) * 2;
                  const ny = (py - 0.5) * 2;
                  el.style.setProperty("--profile-rx", `${(-ny * 5.5).toFixed(2)}deg`);
                  el.style.setProperty("--profile-ry", `${(nx * 6.5).toFixed(2)}deg`);
                  el.style.setProperty("--spotlight-x", `${px * 100}%`);
                  el.style.setProperty("--spotlight-y", `${py * 100}%`);
                  el.classList.add("is-tilting");
                }}
                onPointerLeave={(event) => {
                  const el = event.currentTarget;
                  el.style.setProperty("--profile-rx", "0deg");
                  el.style.setProperty("--profile-ry", "0deg");
                  el.classList.remove("is-tilting");
                }}
              >
                <div className="window-bar">
                  <span className="window-bar-left"><span className="window-dot" /><span className="window-dot" /><span className="window-dot" /><span className="window-title">Profile.json</span></span>
                  <span className="window-clock" aria-label="Local time in Khurja, India"><span className="window-clock-dot" aria-hidden="true" />{istTime || "IST"}</span>
                </div>
                <div className="profile-header-band">
                  <div className="profile-monogram" aria-hidden="true">TS</div>
                  <div className="profile-id">
                    <strong>Tushar Solanki</strong>
                    <span>Full-Stack &amp; AI/ML Builder</span>
                  </div>
                </div>
                <div className="spec-list">
                  {[
                    ["Role", "Freelance Web Developer"],
                    ["Study", "B.Tech CSE — AI & ML"],
                    ["Institute", "IEC College (AKTU)"],
                    ["Grad Year", "2029"],
                    ["Based In", "Khurja, UP, India"],
                    ["Stack", "JS · React · Node · Firebase"],
                    ["Status", "Open To Work"],
                  ].map(([label, value]) => (
                    <div className="spec-row" key={label}>
                      <span className="spec-label">{label}</span>
                      <span className={`spec-value ${label === "Status" ? "highlight" : ""}`}>{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={`stats-strip reveal ${visibleSections.has("stats") ? "is-visible" : ""}`} id="stats" data-reveal>
          <div className="wrap stats-grid">
            {stats.map((stat) => <AnimatedStat key={stat.label} {...stat} />)}
          </div>
        </section>

        <div className="tech-marquee" aria-label="Core technologies and platforms">
          <div className="tech-marquee-track">
            {[
              "React 19", "TypeScript", "Node.js", "Next.js", "Supabase", "Firebase & Firestore",
              "PostgreSQL", "Tailwind CSS", "Cloudflare Workers", "Vercel", "Netlify", "tRPC",
              "PWA Offline", "Capacitor Android", "WhatsApp Flows", "AI Workflows",
              "React 19", "TypeScript", "Node.js", "Next.js", "Supabase", "Firebase & Firestore",
              "PostgreSQL", "Tailwind CSS", "Cloudflare Workers", "Vercel", "Netlify", "tRPC",
              "PWA Offline", "Capacitor Android", "WhatsApp Flows", "AI Workflows",
            ].map((item, i) => (
              <span className="tech-marquee-item" key={`${item}-${i}`} aria-hidden={i >= 16}>{item}</span>
            ))}
          </div>
        </div>

        <section className={`section reveal ${visibleSections.has("projects") ? "is-visible" : ""}`} id="projects" data-reveal>
          <div className="wrap">
            <div className="section-heading">
              <p className="eyebrow">Projects</p>
              <h2 className="section-title">Build log</h2>
              <p className="section-sub">A running log of what I've shipped — filter by Client builds to see paid work first.</p>
            </div>
            <div className="project-filter-bar" role="group" aria-label="Filter projects by category">
              <div className="project-filter-list">
                {projectFilters.map((filter) => <button key={filter.id} type="button" className={`project-filter ${activeProjectFilter === filter.id ? "is-active" : ""}`} onClick={() => setActiveProjectFilter(filter.id)} aria-pressed={activeProjectFilter === filter.id}>{filter.label}</button>)}
              </div>
              <p className="project-filter-count" aria-live="polite">{visiblePortfolioProjects.length} published projects</p>
            </div>
            <div className="project-list">
              {visiblePortfolioProjects.map((project, index) => (
                <article
                  className={`project-card project-card-enter ${activeProjectFilter === "all" && index >= 6 ? "is-compact" : ""}`}
                  key={`${activeProjectFilter}-${project.name}`}
                  style={{ animationDelay: `${index * 45}ms` }}
                  onPointerMove={(event) => {
                    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
                    if (window.matchMedia("(hover: none)").matches) return;
                    const el = event.currentTarget;
                    const bounds = el.getBoundingClientRect();
                    const px = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
                    const py = Math.min(1, Math.max(0, (event.clientY - bounds.top) / bounds.height));
                    const nx = (px - 0.5) * 2;
                    const ny = (py - 0.5) * 2;
                    const tiltX = (-ny * 4.8).toFixed(2);
                    const tiltY = (nx * 5.8).toFixed(2);
                    const shadowX = (nx * 16).toFixed(1);
                    const shadowY = (20 + ny * 10).toFixed(1);
                    el.style.setProperty("--spotlight-x", `${px * 100}%`);
                    el.style.setProperty("--spotlight-y", `${py * 100}%`);
                    el.style.setProperty("--tilt-x", `${tiltX}deg`);
                    el.style.setProperty("--tilt-y", `${tiltY}deg`);
                    el.style.setProperty("--tilt-scale", "1.01");
                    el.style.setProperty("--shadow-x", `${shadowX}px`);
                    el.style.setProperty("--shadow-y", `${shadowY}px`);
                    el.style.setProperty("--glare-x", `${px * 100}%`);
                    el.style.setProperty("--glare-y", `${py * 100}%`);
                    el.style.setProperty("--light-intensity", `${(0.36 + (1 - Math.hypot(nx, ny) * 0.25) * 0.34).toFixed(2)}`);
                    el.classList.add("is-tilting");
                  }}
                  onPointerLeave={(event) => {
                    const el = event.currentTarget;
                    el.style.removeProperty("--spotlight-x");
                    el.style.removeProperty("--spotlight-y");
                    el.style.setProperty("--tilt-x", "0deg");
                    el.style.setProperty("--tilt-y", "0deg");
                    el.style.setProperty("--tilt-scale", "1");
                    el.style.setProperty("--shadow-x", "0px");
                    el.style.setProperty("--shadow-y", "18px");
                    el.style.setProperty("--glare-x", "30%");
                    el.style.setProperty("--glare-y", "20%");
                    el.style.setProperty("--light-intensity", "0.4");
                    el.classList.remove("is-tilting");
                  }}
                >
                  <ProjectMockup
                    theme={project.theme}
                    name={project.name}
                    previewImage={project.previewImage}
                    slug={project.slug}
                    category={project.category}
                    status={project.status}
                    tagline={project.tagline}
                    stack={project.stack}
                    link={project.link}
                  />
                  <div className="project-info">
                    <div className="project-topline"><span className={`project-status ${project.status}`}><span className="status-dot" />{project.statusLabel}</span><span className="project-meta">{project.isClient && <span className="client-badge">Client build</span>}<span className="release-badge">release · {project.releaseDate}</span><span className="project-status">{project.theme}</span></span></div>
                    <h3 className="project-name">{project.name}</h3>
                    <p className="project-tagline">{project.tagline}</p>
                    <div className="project-speciality"><span>Speciality</span><p>{project.speciality}</p></div>
                    <p className="project-description">{project.description}</p>
                    <p className="project-contribution"><b>My contribution:</b> {project.contribution}</p>
                    {project.results && (
                      <section className="project-results" aria-label={`${project.name} project results`}>
                        <p className="project-results-label">Project results</p>
                        <div className="project-results-grid">
                          {project.results.map((result) => (
                            <div className="project-result" key={result.title}>
                              <h4>{result.title}</h4>
                              <p>{result.detail}</p>
                            </div>
                          ))}
                        </div>
                      </section>
                    )}
                    <div className="project-stack">{project.stack.map((item) => <span className="chip" key={item}>{item}</span>)}</div>
                    <div className="project-evidence-links">
                      <a className="project-link" href={`/projects/${project.slug}`}>view case study <ArrowUpRight size={14} /></a>
                      {project.link ? <a className="project-link project-link-primary" href={project.link} target="_blank" rel="noopener noreferrer">{project.linkLabel} <ArrowUpRight size={14} /></a> : <span className="project-link">{project.linkLabel}</span>}
                      {project.github && <a className="project-link project-github" href={project.github} target="_blank" rel="noopener noreferrer"><Github size={14} /> view source</a>}
                      <a className="project-link project-whatsapp" href={`https://wa.me/916396015608?text=${encodeURIComponent(`Hi Tushar, I saw ${project.name} on your portfolio and want something similar.`)}`} target="_blank" rel="noopener noreferrer" onClick={() => track("contact_whatsapp", { location: "project_card", project: project.slug })}><MessageCircle size={14} /> similar build</a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="more-grid">
              {moreProjects.map((project) => (
                <article className="more-card" key={project.name}>
                  <span className="more-status"><span className="status-dot" />{project.status}</span>
                  <h4>{project.name}</h4>
                  <p className="more-speciality">Speciality: {project.speciality}</p>
                  <p>{project.description}</p>
                  {project.link && (
                    <a className="project-link project-link-primary more-card-link" href={project.link} target="_blank" rel="noopener noreferrer">
                      {project.linkLabel || "view live site"} <ArrowUpRight size={14} />
                    </a>
                  )}
                </article>
              ))}
            </div>
            <section className="release-snapshot" aria-labelledby="release-snapshot-title">
              <div className="section-heading">
                <p className="eyebrow">Release snapshot · December 2026</p>
                <h3 className="section-title" id="release-snapshot-title">What is live, and what still needs a real-world check</h3>
                <p className="section-sub">This snapshot separates verified public releases from source-verified work and tasks that legitimately require owner data, a separate customer account, or a provider test session.</p>
              </div>
              <div className="more-grid">
                {releaseSnapshot.map((item) => (
                  <article className="more-card" key={item.title}>
                    <span className="more-status"><span className="status-dot" />{item.state}</span>
                    <h4>{item.title}</h4>
                    <p>{item.detail}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </section>

        <section className={`section section-alt reveal ${visibleSections.has("about") ? "is-visible" : ""}`} id="about" data-reveal>
          <div className="wrap">
            <div className="section-heading">
              <p className="eyebrow">About</p>
              <h2 className="section-title">From coursework to client deploys</h2>
              <p className="section-sub">The short version of how I got here, and what I actually spend my time on.</p>
            </div>
            <div className="about-grid">
              <div className="about-copy">
                <p>I'm a Computer Science student specializing in <b>AI & ML</b>, but most of my hands-on hours go into building and shipping <b>web products</b> — often for small, real businesses that just need something that works and doesn't cost them a monthly platform fee.</p>
                <p>That means I default to <b>lean, low-cost architectures</b>: vanilla HTML/CSS/JS, free-tier backends like Supabase, and hosting on Vercel or Netlify — with a deliberate upgrade path once a project actually needs one. I'd rather ship a fast, honest static site than an over-engineered one.</p>
                <p>Outside of client work, I run my own side projects — from a SaaS lead-gen tool for freelancers to a self-published developer ebook — as a way to practice product thinking, not just code.</p>
              </div>
              <div className="focus-list">
                {focusPoints.map((point, index) => (
                  <div className="focus-item" key={point.title}>
                    <span className="focus-index">0{index + 1}</span>
                    <div><h3 className="focus-title">{point.title}</h3><p className="focus-description">{point.description}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={`section reveal ${visibleSections.has("process") ? "is-visible" : ""}`} id="process" data-reveal>
          <div className="wrap">
            <div className="section-heading">
              <p className="eyebrow">Process</p>
              <h2 className="section-title">How I work with clients</h2>
              <p className="section-sub">A simple path from first conversation to launch — so you always know what happens next.</p>
            </div>
            <div className="process-grid">
              {howIWorkSteps.map((item) => (
                <article className="process-card" key={item.step}>
                  <span className="process-step">{item.step}</span>
                  <h3 className="process-title">{item.title}</h3>
                  <p className="process-detail">{item.detail}</p>
                </article>
              ))}
            </div>
            <div className="engagement-panel">
              <h3 className="engagement-title">What to expect on scope and timing</h3>
              <div className="engagement-grid">
                {engagementNotes.map((note) => (
                  <div className="engagement-item" key={note.label}>
                    <span className="engagement-label">{note.label}</span>
                    <p className="engagement-value">{note.value}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="pricing-panel">
              <h3 className="engagement-title">Pricing bands (India)</h3>
              <p className="pricing-lead">Indicative ranges so you can budget before the call. Final quote is fixed or milestone-based after a short discovery — no surprise fees.</p>
              <div className="pricing-grid">
                {pricingBands.map((band) => (
                  <article className="pricing-band" key={band.name}>
                    <span className="pricing-band-name">{band.name}</span>
                    <span className="pricing-band-range">{band.range}</span>
                    <span className="pricing-band-timeline">{band.timeline}</span>
                    <p className="pricing-band-desc">{band.detail}</p>
                  </article>
                ))}
              </div>
              <div className="pricing-cta-row">
                <a className="btn btn-primary" href="https://wa.me/916396015608?text=Hi%20Tushar%2C%20I%20found%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20project." target="_blank" rel="noreferrer" onClick={() => track("contact_whatsapp", { location: "pricing" })}>
                  Get a fixed quote on WhatsApp <MessageCircle className="btn-icon" size={15} />
                </a>
                <p className="hero-cta-note">Usually replies within a day</p>
              </div>
            </div>

            <div className="fit-panel">
              <div className="fit-col">
                <h3 className="engagement-title">A good fit if you are</h3>
                <ul className="fit-list fit-yes">
                  {fitFor.yes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="fit-col">
                <h3 className="engagement-title">Probably not a fit if you need</h3>
                <ul className="fit-list fit-no">
                  {fitFor.no.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>

            <article className="case-study-panel">
              <div className="case-study-header">
                <p className="eyebrow">Case study</p>
                <h3 className="case-study-title">{featuredCaseStudy.name}</h3>
                <p className="case-study-client">{featuredCaseStudy.client}</p>
              </div>
              <div className="case-study-grid">
                <div className="case-study-block">
                  <span className="engagement-label">Problem</span>
                  <p>{featuredCaseStudy.problem}</p>
                </div>
                <div className="case-study-block">
                  <span className="engagement-label">What I built</span>
                  <p>{featuredCaseStudy.built}</p>
                </div>
                <div className="case-study-block">
                  <span className="engagement-label">Result</span>
                  <p>{featuredCaseStudy.result}</p>
                </div>
              </div>
              <a className="btn btn-primary case-study-link" href={featuredCaseStudy.link} target="_blank" rel="noreferrer">
                View live site <ArrowUpRight className="btn-icon" size={15} />
              </a>
            </article>

            <div className="outcomes-panel">
              <h3 className="outcomes-title">Typical outcomes from client work</h3>
              <p className="pricing-lead">Representative results from shipped client builds — not third-party testimonials.</p>
              <div className="outcomes-grid">
                {clientOutcomes.map((item) => (
                  <blockquote className="outcome-card" key={item.context}>
                    <p className="outcome-quote">"{item.quote}"</p>
                    <footer className="outcome-context">{item.context}</footer>
                  </blockquote>
                ))}
              </div>
            </div>

            <div className="handoff-panel">
              <h3 className="engagement-title">What you get at handoff</h3>
              <ul className="fit-list fit-yes">
                {handoffChecklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="process-cta">
                <a
                  className="btn btn-primary"
                  href="https://wa.me/916396015608?text=Hi%20Tushar%2C%20I%20found%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => track("contact_whatsapp", { location: "process" })}
                >
                  Start on WhatsApp <MessageCircle className="btn-icon" size={15} />
                </a>
                <p className="hero-cta-note">15–20 min discovery · Usually replies within a day</p>
              </div>
            </div>
          </div>
        </section>

        <section className={`section section-alt reveal ${visibleSections.has("skills") ? "is-visible" : ""}`} id="skills" data-reveal>
          <div className="wrap">
            <div className="section-heading">
              <p className="eyebrow">Skills</p>
              <h2 className="section-title">What I actually build with</h2>
              <p className="section-sub">Tools I reach for by default, grouped by what they're for.</p>
            </div>
            <div className="skill-grid">
              {skillGroups.map((group) => (
                <article className="skill-card" key={group.name}>
                  <h3 className="skill-name">{group.name}</h3>
                  <div className="skill-chips">{group.items.map((item) => <span className="chip" key={item}>{item}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`section reveal ${visibleSections.has("integrations") ? "is-visible" : ""}`} id="integrations" data-reveal>
          <div className="wrap">
            <div className="section-heading">
              <p className="eyebrow">Integration experience</p>
              <h2 className="section-title">Practical data and service boundaries</h2>
              <p className="section-sub">I use public data and third-party services with visible source, privacy, and verification boundaries rather than treating every integration as an unqualified API claim.</p>
            </div>
            <div className="integration-grid">
              {integrationExperience.map((item) => <article className="integration-card" key={item.name}><h3>{item.name}</h3><p>{item.detail}</p></article>)}
            </div>
          </div>
        </section>

        <section className={`section section-alt reveal ${visibleSections.has("credentials") ? "is-visible" : ""}`} id="credentials" data-reveal>
          <div className="wrap">
            <div className="section-heading">
              <p className="eyebrow">Credentials</p>
              <h2 className="section-title">Applied learning, documented</h2>
              <p className="section-sub">Five completed virtual job simulations, presented with their issuer, completion period, and practical focus.</p>
            </div>
            <div className="more-grid">
              {credentials.map((credential) => (
                <article className="more-card" key={credential.title}>
                  <span className="more-status"><span className="status-dot" />{credential.completed}</span>
                  <h4>{credential.title}</h4>
                  <p className="more-speciality">Issued by {credential.issuer}</p>
                  <p>{credential.focus}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`section reveal ${visibleSections.has("resume") ? "is-visible" : ""}`} id="resume" data-reveal>
          <div className="wrap">
            <div className="resume-grid">
              <div>
                <div className="section-heading">
                  <p className="eyebrow">Résumé</p>
                  <h2 className="section-title">The one-page version</h2>
                  <p className="section-sub">For the full breakdown — education, project details, and simulations completed.</p>
                </div>
                <p className="resume-summary">B.Tech CSE (AI & ML) student, AKTU, expected 2029 — building and shipping client and personal web projects throughout.</p>
                <ul className="resume-highlights">
                  <li>17 projects built, from solo builds to client-facing e-commerce stores</li>
                  <li>Completed 5 professional simulations via Forage: EY, AIG, Tata, Mastercard, and Siemens</li>
                  <li>Comfortable owning a build end-to-end: frontend, backend, payments, and deployment</li>
                </ul>
                <a className="btn btn-primary" href="/Tushar_Solanki_Resume.pdf" download>Download résumé <FileText size={15} /></a>
              </div>
              <div className="resume-file">
                <div className="file-head"><span className="file-type"><FileText size={16} /> PDF</span><span className="file-size">24 KB</span></div>
                <h3 className="file-name">Tushar_Solanki_Resume.pdf</h3>
                <p className="file-meta">Updated Dec 2026</p>
                <a className="project-link" href="/Tushar_Solanki_Resume.pdf" target="_blank" rel="noopener noreferrer">Preview document <ArrowUpRight size={14} /></a>
              </div>
            </div>
          </div>
        </section>

        <section className={`section section-alt reveal ${visibleSections.has("faq") ? "is-visible" : ""}`} id="faq" data-reveal>
          <div className="wrap">
            <div className="section-heading">
              <p className="eyebrow">FAQ</p>
              <h2 className="section-title">What clients usually ask</h2>
              <p className="section-sub">Straight answers so you can decide whether we are a fit before the first call.</p>
            </div>
            <div className="faq-list">
              {faqs.map((item) => (
                <details className="faq-item" key={item.q}>
                  <summary className="faq-question">{item.q}</summary>
                  <p className="faq-answer">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className={`section reveal ${visibleSections.has("contact") ? "is-visible" : ""}`} id="contact" data-reveal>
          <div className="wrap">
            <div className="contact-panel">
              <div className="contact-intro">
                <p className="eyebrow">Contact</p>
                <h2 className="contact-title">Let's build something.</h2>
                <p className="contact-subtitle">Open to freelance projects, internships, and anything interesting in between.</p>
                <p className="contact-privacy">Use the form to prepare an email in your own mail app. This site does not store your contact details or message.</p>
              </div>
              <form className="contact-form" onSubmit={submitContactForm} onFocus={trackContactStart}>
                <div className="contact-form-grid">
                  <label>Your name<input required maxLength={80} autoComplete="name" value={contactForm.name} onChange={(event) => setContactForm((form) => ({ ...form, name: event.target.value }))} placeholder="Your name" /></label>
                  <label>Email address<input required type="email" maxLength={120} autoComplete="email" value={contactForm.email} onChange={(event) => setContactForm((form) => ({ ...form, email: event.target.value }))} placeholder="you@example.com" /></label>
                  <label className="contact-form-full">I'm reaching out about<select value={contactForm.topic} onChange={(event) => setContactForm((form) => ({ ...form, topic: event.target.value as ContactFormPayload["topic"] }))}><option value="freelance">A freelance project</option><option value="internship">An internship opportunity</option><option value="collaboration">A collaboration</option><option value="other">Something else</option></select></label>
                  <label className="contact-form-full">Message<textarea required maxLength={1000} rows={5} value={contactForm.message} onChange={(event) => setContactForm((form) => ({ ...form, message: event.target.value }))} placeholder="A few details about what you have in mind." /></label>
                </div>
                <div className="contact-form-footer">
                  <button className="btn btn-primary" type="submit">Create email draft <Send size={15} /></button>
                  <button className="btn" type="button" onClick={copyContactMessage}>Copy message <Copy size={14} /></button>
                  <p className="contact-status" aria-live="polite">{contactStatus}</p>
                </div>
              </form>
              <div className="contact-actions" aria-label="Other ways to contact Tushar">
                <div className="contact-action-row">
                  <a className="contact-action" href="mailto:tusharsolanki9845@gmail.com"><span><Mail size={14} /> &nbsp;tusharsolanki9845@gmail.com</span><span>↗</span></a>
                  <button
                    type="button"
                    className={`contact-copy-btn ${copiedContact === "email" ? "is-copied" : ""}`}
                    onClick={() => copyContactValue("email", "tusharsolanki9845@gmail.com")}
                    aria-label="Copy email address"
                  >
                    {copiedContact === "email" ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
                    {copiedContact === "email" ? "Copied" : "Copy"}
                  </button>
                </div>
                <a className="contact-action" href="https://wa.me/916396015608?text=Hi%20Tushar%2C%20I%20found%20your%20portfolio%20and%20I%27d%20like%20to%20talk%20about%20a%20project." target="_blank" rel="noopener noreferrer"><span><MessageCircle size={14} /> &nbsp;Chat on WhatsApp</span><span>usually replies within a day ↗</span></a>
                <div className="contact-action-row">
                  <a className="contact-action" href="tel:+916396015608"><span><Phone size={14} /> &nbsp;+91 63960 15608</span><span>↗</span></a>
                  <button
                    type="button"
                    className={`contact-copy-btn ${copiedContact === "phone" ? "is-copied" : ""}`}
                    onClick={() => copyContactValue("phone", "+916396015608")}
                    aria-label="Copy phone number"
                  >
                    {copiedContact === "phone" ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
                    {copiedContact === "phone" ? "Copied" : "Copy"}
                  </button>
                </div>
                <a className="contact-action" href="https://github.com/tusharsolanki9845-dev" target="_blank" rel="noopener noreferrer"><span><Github size={14} /> &nbsp;@tusharsolanki9845-dev</span><span>↗</span></a>
                <a className="contact-action" href="https://www.linkedin.com/in/tushar-solanki-915048370" target="_blank" rel="noopener noreferrer"><span><Linkedin size={14} /> &nbsp;/in/tushar-solanki-915048370</span><span>↗</span></a>
              </div>
            </div>
          </div>
        </section>
      </main>

        <footer className="footer">
          <div className="wrap footer-inner">
            <span>© 2026 Tushar Solanki</span>
            <span className="footer-tagline">Built with React, TypeScript & Vite.</span>
            <span>Available for freelance work · Khurja, UP</span>
          </div>
        </footer>
        <button
          type="button"
          className={`back-to-top ${showBackToTop ? "is-visible" : ""}`}
          onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp size={18} aria-hidden="true" />
        </button>
        <div className={`portfolio-toast ${toastMessage ? "is-visible" : ""}`} role="status" aria-live="polite">
          <Check size={14} aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
        <CommandPalette
          open={cmdOpen}
          onClose={() => setCmdOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          onCopy={copyContactValue}
          projects={portfolioProjects}
        />
    </div>
  );
}
