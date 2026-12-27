import {
  ArrowUpRight,
  Copy,
  Download,
  FolderGit2,
  Mail,
  MessageCircle,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

export type CommandItem = {
  id: string;
  group: "Actions" | "Sections" | "Projects";
  label: string;
  hint?: string;
  keywords?: string;
  icon: "nav" | "project" | "whatsapp" | "mail" | "copy" | "download" | "theme";
  onSelect: () => void;
};

export function CommandPalette({
  open,
  onClose,
  theme,
  onToggleTheme,
  onCopy,
  projects,
}: {
  open: boolean;
  onClose: () => void;
  theme: "dark" | "light";
  onToggleTheme: () => void;
  onCopy: (field: "email" | "phone", value: string) => void;
  projects: { slug: string; name: string; tagline: string; category: string; link: string | null; isClient?: boolean }[];
}) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  const items = useMemo<CommandItem[]>(() => {
    const actions: CommandItem[] = [
      {
        id: "action-whatsapp",
        group: "Actions",
        label: "Chat on WhatsApp",
        hint: "Fastest reply",
        keywords: "hire freelance project quote contact",
        icon: "whatsapp",
        onSelect: () => {
          window.open(
            "https://wa.me/916396015608?text=Hi%20Tushar%2C%20I%20found%20your%20portfolio%20and%20I%27d%20like%20to%20discuss%20a%20project.",
            "_blank",
            "noopener,noreferrer",
          );
          onClose();
        },
      },
      {
        id: "action-copy-email",
        group: "Actions",
        label: "Copy email address",
        hint: "tusharsolanki9845@gmail.com",
        keywords: "email gmail mail contact",
        icon: "copy",
        onSelect: () => {
          onCopy("email", "tusharsolanki9845@gmail.com");
          onClose();
        },
      },
      {
        id: "action-resume",
        group: "Actions",
        label: "Download résumé PDF",
        hint: "Updated Dec 2026",
        keywords: "resume cv pdf hire",
        icon: "download",
        onSelect: () => {
          const link = document.createElement("a");
          link.href = "/Tushar_Solanki_Resume.pdf";
          link.download = "Tushar_Solanki_Resume.pdf";
          link.click();
          onClose();
        },
      },
      {
        id: "action-theme",
        group: "Actions",
        label: `Switch to ${theme === "dark" ? "light" : "dark"} mode`,
        hint: "Theme",
        keywords: "dark light mode color appearance",
        icon: "theme",
        onSelect: () => {
          onToggleTheme();
          onClose();
        },
      },
    ];

    const sections: CommandItem[] = [
      ["projects", "Build Log", "All shipped work"],
      ["about", "About Me", "Background & focus"],
      ["process", "Process & Pricing", "From ₹2,999"],
      ["skills", "Toolkit & Skills", "Stack"],
      ["credentials", "Credentials", "5 Forage simulations"],
      ["resume", "Résumé", "One-page PDF"],
      ["faq", "FAQ", "Common questions"],
      ["contact", "Contact", "Send a brief"],
    ].map(([id, label, hint]) => ({
      id: `section-${id}`,
      group: "Sections",
      label,
      hint,
      keywords: id,
      icon: "nav",
      onSelect: () => {
        onClose();
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({
            behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
          });
        }
      },
    }));

    const projectItems: CommandItem[] = projects.map((project) => ({
      id: `project-${project.slug}`,
      group: "Projects",
      label: project.name,
      hint: project.isClient ? "Client build" : project.category,
      keywords: `${project.tagline} ${project.category} ${project.slug}`,
      icon: "project",
      onSelect: () => {
        onClose();
        if (project.link) {
          window.open(project.link, "_blank", "noopener,noreferrer");
        } else {
          window.location.href = `/projects/${project.slug}`;
        }
      },
    }));

    return [...actions, ...sections, ...projectItems];
  }, [onClose, onCopy, onToggleTheme, projects, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint?.toLowerCase().includes(q) ||
        item.keywords?.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((idx) => (filtered.length ? (idx + 1) % filtered.length : 0));
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((idx) => (filtered.length ? (idx - 1 + filtered.length) % filtered.length : 0));
      } else if (event.key === "Enter" && filtered[activeIndex]) {
        event.preventDefault();
        filtered[activeIndex].onSelect();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, filtered, onClose, open]);

  useEffect(() => {
    const activeEl = listRef.current?.querySelector<HTMLButtonElement>(`[data-cmd-index="${activeIndex}"]`);
    activeEl?.scrollIntoView({ block: "nearest" });
  }, [activeIndex]);

  if (!open) return null;

  const grouped = (["Actions", "Sections", "Projects"] as const)
    .map((group) => ({
      group,
      rows: filtered
        .map((item, globalIndex) => ({ item, globalIndex }))
        .filter(({ item }) => item.group === group),
    }))
    .filter(({ rows }) => rows.length > 0);

  const renderIcon = (icon: CommandItem["icon"]) => {
    switch (icon) {
      case "whatsapp":
        return <MessageCircle size={15} aria-hidden="true" />;
      case "mail":
        return <Mail size={15} aria-hidden="true" />;
      case "copy":
        return <Copy size={15} aria-hidden="true" />;
      case "download":
        return <Download size={15} aria-hidden="true" />;
      case "theme":
        return theme === "dark" ? <Sun size={15} aria-hidden="true" /> : <Moon size={15} aria-hidden="true" />;
      case "project":
        return <FolderGit2 size={15} aria-hidden="true" />;
      default:
        return <ArrowUpRight size={15} aria-hidden="true" />;
    }
  };

  return (
    <div
      className="cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Quick command palette"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="cmd-dialog">
        <div className="cmd-search">
          <Search size={16} className="cmd-search-icon" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Jump to a project, section, or action…"
            aria-label="Search commands and projects"
          />
          <button type="button" className="cmd-close" onClick={onClose} aria-label="Close command palette">
            <X size={15} aria-hidden="true" />
          </button>
        </div>
        <div className="cmd-list" ref={listRef}>
          {grouped.length === 0 ? (
            <p className="cmd-empty">No matching projects or actions for “{query}”.</p>
          ) : (
            grouped.map(({ group, rows }) => (
              <div key={group} className="cmd-group">
                <p className="cmd-group-label">{group}</p>
                {rows.map(({ item, globalIndex }) => (
                  <button
                    key={item.id}
                    type="button"
                    data-cmd-index={globalIndex}
                    className={`cmd-item ${globalIndex === activeIndex ? "is-active" : ""}`}
                    onMouseEnter={() => setActiveIndex(globalIndex)}
                    onClick={item.onSelect}
                  >
                    <span className="cmd-item-left">
                      <span className="cmd-item-icon">{renderIcon(item.icon)}</span>
                      <span className="cmd-item-label">{item.label}</span>
                    </span>
                    {item.hint && <span className="cmd-item-hint">{item.hint}</span>}
                  </button>
                ))}
              </div>
            ))
          )}
        </div>
        <div className="cmd-footer">
          <span><kbd>↑↓</kbd> Navigate</span>
          <span><kbd>↵</kbd> Select</span>
          <span><kbd>Esc</kbd> Close</span>
        </div>
      </div>
    </div>
  );
}
