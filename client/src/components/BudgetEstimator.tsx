import { Check, Copy, MessageCircle } from "lucide-react";
import { track } from "@vercel/analytics";
import { useMemo, useState } from "react";

type BuildTypeId = "brochure" | "ordering" | "admin";
type SpeedId = "standard" | "priority";

const BUILD_TYPES: {
  id: BuildTypeId;
  label: string;
  hint: string;
  min: number;
  max: number;
  days: [number, number];
}[] = [
  {
    id: "brochure",
    label: "Business site",
    hint: "Pages, contact, mobile-first",
    min: 2999,
    max: 7999,
    days: [3, 7],
  },
  {
    id: "ordering",
    label: "Ordering / WhatsApp",
    hint: "Menu, cart, COD/UPI handoff",
    min: 7999,
    max: 17999,
    days: [7, 21],
  },
  {
    id: "admin",
    label: "Admin + payments",
    hint: "Dashboard, orders, auth",
    min: 15999,
    max: 34999,
    days: [14, 35],
  },
];

const ADDONS: { id: string; label: string; min: number; max: number }[] = [
  { id: "domain-seo", label: "Domain & SEO setup", min: 500, max: 1500 },
  { id: "whatsapp-alerts", label: "WhatsApp / email alerts", min: 1000, max: 2500 },
  { id: "pwa", label: "Installable PWA / offline", min: 1500, max: 3500 },
  { id: "admin-lite", label: "Menu / inventory editor", min: 2500, max: 5000 },
];

function formatInr(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}

function roundNice(n: number) {
  if (n < 10000) return Math.round(n / 100) * 100 - 1;
  return Math.round(n / 500) * 500 - 1;
}

export function BudgetEstimator({ onNotify }: { onNotify?: (message: string) => void }) {
  const [buildId, setBuildId] = useState<BuildTypeId>("brochure");
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [speed, setSpeed] = useState<SpeedId>("standard");
  const [copied, setCopied] = useState(false);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const estimate = useMemo(() => {
    const base = BUILD_TYPES.find((item) => item.id === buildId) ?? BUILD_TYPES[0];
    const addons = ADDONS.filter((item) => selectedAddons.includes(item.id));
    let min = base.min + addons.reduce((sum, a) => sum + a.min, 0);
    let max = base.max + addons.reduce((sum, a) => sum + a.max, 0);
    let [dMin, dMax] = base.days;

    if (speed === "priority") {
      min = roundNice(min * 1.2);
      max = roundNice(max * 1.25);
      dMin = Math.max(2, Math.round(dMin * 0.65));
      dMax = Math.max(dMin + 2, Math.round(dMax * 0.65));
    }

    const timeline =
      dMax <= 10
        ? `${dMin}–${dMax} days`
        : `${Math.max(1, Math.round(dMin / 7))}–${Math.max(2, Math.round(dMax / 7))} weeks`;

    const addonNames = addons.map((a) => a.label);
    const summary = [
      `Hi Tushar, I used your portfolio estimator:`,
      `- Build: ${base.label}`,
      addonNames.length ? `- Add-ons: ${addonNames.join(", ")}` : `- Add-ons: None yet`,
      `- Timeline: ${speed === "priority" ? "Priority" : "Standard"} (${timeline})`,
      `- Indicative budget: ${formatInr(min)} – ${formatInr(max)}`,
      `Can we do a quick discovery call for a fixed quote?`,
    ].join("\n");

    return { base, addons, min, max, timeline, summary };
  }, [buildId, selectedAddons, speed]);

  const whatsappUrl = `https://wa.me/916396015608?text=${encodeURIComponent(estimate.summary)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(estimate.summary);
      setCopied(true);
      onNotify?.("Copied estimate summary");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      onNotify?.("Clipboard blocked — use WhatsApp button");
    }
  };

  return (
    <div className="estimator-panel" aria-label="Interactive project budget estimator">
      <div className="estimator-head">
        <div>
          <span className="estimator-kicker">Quick estimator</span>
          <h4 className="estimator-title">Get an instant ballpark in 3 taps</h4>
        </div>
        <div className="estimator-output" aria-live="polite">
          <span className="estimator-output-label">Indicative range</span>
          <strong className="estimator-output-range">
            {formatInr(estimate.min)} – {formatInr(estimate.max)}
          </strong>
          <span className="estimator-output-time">Est. delivery: {estimate.timeline}</span>
        </div>
      </div>

      <div className="estimator-steps">
        <div className="estimator-step">
          <span className="estimator-step-label">1. Build type</span>
          <div className="estimator-pills" role="group" aria-label="Select build type">
            {BUILD_TYPES.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`estimator-pill ${buildId === item.id ? "is-active" : ""}`}
                aria-pressed={buildId === item.id}
                onClick={() => setBuildId(item.id)}
              >
                <strong>{item.label}</strong>
                <span>{item.hint}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="estimator-step">
          <span className="estimator-step-label">2. Optional add-ons</span>
          <div className="estimator-chips" role="group" aria-label="Select optional add-ons">
            {ADDONS.map((item) => {
              const active = selectedAddons.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`estimator-chip ${active ? "is-active" : ""}`}
                  aria-pressed={active}
                  onClick={() => toggleAddon(item.id)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="estimator-step">
          <span className="estimator-step-label">3. Delivery speed</span>
          <div className="estimator-chips" role="group" aria-label="Select delivery speed">
            <button
              type="button"
              className={`estimator-chip ${speed === "standard" ? "is-active" : ""}`}
              aria-pressed={speed === "standard"}
              onClick={() => setSpeed("standard")}
            >
              Standard pace
            </button>
            <button
              type="button"
              className={`estimator-chip ${speed === "priority" ? "is-active" : ""}`}
              aria-pressed={speed === "priority"}
              onClick={() => setSpeed("priority")}
            >
              Priority (+20–25%)
            </button>
          </div>
        </div>
      </div>

      <div className="estimator-actions">
        <a
          className="btn btn-primary"
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          onClick={() => track("contact_whatsapp", { location: "estimator", build: buildId, speed })}
        >
          Send estimate on WhatsApp <MessageCircle className="btn-icon" size={15} />
        </a>
        <button type="button" className="btn" onClick={handleCopy}>
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? "Copied" : "Copy brief"}
        </button>
      </div>
    </div>
  );
}
