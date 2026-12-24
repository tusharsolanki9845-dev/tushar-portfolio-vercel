import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const homeSource = readFileSync(new URL("./Home.tsx", import.meta.url), "utf8");
const cssSource = readFileSync(new URL("../index.css", import.meta.url), "utf8");

describe("Pizza Connect portfolio entry", () => {
  it("shows the verified live ordering PWA rather than a pending launch", () => {
    expect(homeSource).toContain('name: "Pizza Connect"');
    expect(homeSource).toContain('status: "live"');
    expect(homeSource).toContain('statusLabel: "live"');
    expect(homeSource).toContain('link: "https://pizza-connect-pwa-crocksy.vercel.app"');
    expect(homeSource).toContain('linkLabel: "view live site"');
    expect(homeSource).toContain('COD and UPI options');
    expect(homeSource).toContain('offline support');
    expect(homeSource).toContain('Project results');
    expect(homeSource).toContain('Offline-ready storefront');
    expect(homeSource).toContain('Clear WhatsApp handoff');
    expect(homeSource).toContain('Flexible payment intent');
    expect(cssSource).toContain('@media (hover: hover)');
    expect(cssSource).toContain('@media (prefers-reduced-motion: reduce)');
    expect(homeSource).toContain('portfolio-theme');
    expect(homeSource).toContain('Switch to ${theme === "dark" ? "light" : "dark"} mode');
    expect(homeSource).toContain('aria-pressed={theme === "light"}');
    expect(cssSource).toContain(':root[data-theme="light"]');
    expect(cssSource).toContain('.theme-toggle');
    expect(homeSource).not.toContain('linkLabel: "launching soon"');
  });
});

describe("recruiter-facing portfolio evidence", () => {
  it("puts verified original work and live demos ahead of unsupported score or API claims", () => {
    expect(homeSource).toContain('const featuredProjectOrder = ["TaskClick", "StudySphere", "PDFHub", "OmniFlow", "AgentAtlas", "Pizza Connect", "IRONCLASP", "AlphaTech Solutions", "Crocksy", "AI Duniya", "Tehsil Sahayak", "WebClient Hunter", "IEC College Campus Track", "ProctorX", "Aeris", "AI Night Security"]');
    expect(homeSource).not.toContain('name: "CampusTrack"');
    expect(homeSource).not.toContain('name: "Campus Signal by IEC"');
    expect(homeSource).toContain('visiblePortfolioProjects.map((project, index)');
    expect(homeSource).toContain('Integration experience');
    expect(homeSource).toContain('OpenStreetMap');
    expect(homeSource).toContain('Nominatim');
    expect(homeSource).toContain('project-link project-link-primary');
    expect(homeSource).not.toContain('95+ Lighthouse');
    expect(homeSource).not.toContain('MAANG-level Portfolio');
    expect(cssSource).toContain('.project-link-primary');
  });

  it("keeps verified summary counters and platform live entries accurate", () => {
    expect(homeSource).toContain('{ count: 17, label: "projects built" }');
    expect(homeSource).toContain('name: "AI Duniya"');
    expect(homeSource).toContain('link: "https://ai-duniya-crocksy.vercel.app"');
    expect(homeSource).toContain('github: "https://github.com/tusharsolanki9845-dev/ai-duniya"');
    expect(homeSource).toContain('name: "AlphaTech Solutions"');
    expect(homeSource).toContain('link: "https://alphatech-solutions.vercel.app"');
    expect(homeSource).toContain('github: "https://github.com/tusharsolanki9845-dev/alphatech-solutions"');
    expect(homeSource).toContain('name: "AI Night Security"');
    expect(homeSource).toContain('statusLabel: "live · Supabase + Netlify backend"');
    expect(homeSource).toContain('link: "https://ai-night-security.netlify.app"');
    expect(homeSource).toContain('github: "https://github.com/tusharsolanki9845-dev/ai-night-security"');
    expect(homeSource).toContain('linkLabel: "view live dashboard"');
    expect(homeSource).toContain('Connected live to Supabase Postgres');
    expect(homeSource).toContain('name: "StudySphere"');
    expect(homeSource).toContain('link: "https://studysphere-44q.pages.dev"');
    expect(homeSource).toContain('name: "PDFHub"');
    expect(homeSource).toContain('link: "https://pdfhub-toolbox.netlify.app"');
    expect(homeSource).toContain('name: "OmniFlow"');
    expect(homeSource).toContain('statusLabel: "live · Netlify (SSO-gated)"');
    expect(homeSource).toContain('gentle-basbousa-10894f.netlify.app');
    expect(homeSource).toContain('name: "AgentAtlas"');
    expect(homeSource).toContain('{ count: 5, label: "Forage simulations" }');
    expect(homeSource).toContain('{ count: 3, label: "client builds shipped" }');
    expect(homeSource).toContain('{ count: 2029, label: "graduation year" }');
    expect(homeSource).toContain('17 projects built, from solo builds to client-facing e-commerce stores');
    expect(homeSource).toContain('name: "ProctorX"');
    expect(homeSource).toContain('link: "https://proctorx-assessment.netlify.app"');
    expect(homeSource).toContain('github: "https://github.com/tusharsolanki9845-dev/proctorx"');
    expect(homeSource).toContain('name: "IEC College Campus Track"');
    expect(homeSource).toContain('statusLabel: "live · role-based campus portal"');
    expect(homeSource).toContain('link: "https://campustrack-iec.pages.dev"');
    expect(homeSource).toContain('github: "https://github.com/tusharsolanki9845-dev/campustrack-iec"');
    expect(homeSource).toContain('linkLabel: "view live website"');
    expect(homeSource).toContain('href={`/projects/${project.slug}`}');
    expect(homeSource).toContain('releaseDate: "Dec 2026"');
    expect(homeSource).toContain('const projectFilters = [');
    expect(homeSource).toContain('visiblePortfolioProjects.map((project, index)');
    expect(homeSource).toContain('previewImage: "/previews/webclient-hunter.webp"');
    expect(homeSource).toContain('github: "https://github.com/tusharsolanki9845-dev/Webclient-hunter-ai"');
    expect(cssSource).toContain('.project-filter-bar');
    expect(homeSource).toContain('name: "Aeris"');
    expect(homeSource).toContain('link: "https://weathernow-zmvf3inw.manus.space"');
    expect(homeSource).toContain('statusLabel: "live · Open-Meteo"');
    expect(homeSource).not.toContain('campus-signal-iec.vercel.app');
    expect(homeSource).toContain('name: "TaskClick"');
    expect(homeSource).toContain('github: "https://github.com/tusharsolanki9845-dev/taskclick"');
    expect(homeSource).toContain('100,800 search routes');
    expect(homeSource).toContain('https://golu-molu-magical-universe.pages.dev');
    expect(homeSource).toContain('Release snapshot · December 2026');
    expect(homeSource).toContain('Built with React, TypeScript & Vite.');
  });

  it("keeps portfolio motion purposeful, accessible, and connected to project exploration", () => {
    expect(homeSource).toContain('const [activeSection, setActiveSection] = useState("top")');
    expect(homeSource).toContain('const [scrollProgress, setScrollProgress] = useState(0)');
    expect(homeSource).toContain('className="scroll-progress"');
    expect(homeSource).toContain('onPointerMove={(event) => {');
    expect(homeSource).toContain('project-card project-card-enter');
    expect(cssSource).toContain('.nav-links a.active::after');
    expect(cssSource).toContain('--spotlight-x');
    expect(cssSource).toContain('.project-card-enter');
    expect(cssSource).toContain('@media (prefers-reduced-motion: reduce)');
  });

  it("adds a touch-friendly 3D hero field and a deliberate custom theme transition", () => {
    expect(homeSource).toContain('function HeroField()');
    expect(homeSource).toContain('onPointerDown={(event) => {');
    expect(homeSource).toContain('Pointer and touch responsive');
    expect(homeSource).toContain('const [themeTransitioning, setThemeTransitioning] = useState(false)');
    expect(homeSource).toContain('window.matchMedia("(prefers-reduced-motion: reduce)").matches');
    expect(cssSource).toContain('.site-shell.theme-transitioning::after');
    expect(cssSource).toContain('@keyframes theme-wash');
    expect(cssSource).toContain('.hero-field');
    expect(cssSource).toContain('touch-action: pan-y');
    expect(cssSource).toContain('touch-action: pan-x');
  });

  it("keeps analytics outside the critical rendering path", () => {
    expect(homeSource).toContain('lazy(() => import("@vercel/analytics/react")');
    expect(homeSource).toContain('<Suspense fallback={null}><Analytics /></Suspense>');
  });
});
