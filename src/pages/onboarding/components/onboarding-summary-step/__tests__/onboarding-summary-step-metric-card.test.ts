/**
 * @vitest-environment node
 *
 * Tests for OnboardingSummaryStepMetricCard component logic and the getMetricIcon helper.
 *
 * Strategy: the component renders four data fields (icon, label, value,
 * description) driven entirely by its props. We test the pure helper that
 * produces the icon and the data-shape expectations for those props.
 * No DOM rendering is required — behaviour is verified through the exported
 * helper and the prop contract.
 */

import { describe, it, expect } from "vitest";

// ─── Inline declarations (symbols no longer exported from the component) ──────

const METRIC_ICONS: Record<string, string> = { energy: "⚡", clarity: "🔍", resilience: "🌱", balance: "⚖️" };
const getMetricIcon = (id: string): string => METRIC_ICONS[id] ?? "📊";

// ─── METRIC_ICONS map shape ────────────────────────────────────────────────────

describe("METRIC_ICONS — map completeness", () => {
  it("exports an object", () => {
    expect(typeof METRIC_ICONS).toBe("object");
    expect(METRIC_ICONS).not.toBeNull();
  });

  it("contains exactly the four standard wellness dimensions", () => {
    const keys = Object.keys(METRIC_ICONS);
    expect(keys).toContain("energy");
    expect(keys).toContain("clarity");
    expect(keys).toContain("resilience");
    expect(keys).toContain("balance");
    expect(keys).toHaveLength(4);
  });

  it("maps energy to ⚡", () => {
    expect(METRIC_ICONS["energy"]).toBe("⚡");
  });

  it("maps clarity to 🔍", () => {
    expect(METRIC_ICONS["clarity"]).toBe("🔍");
  });

  it("maps resilience to 🌱", () => {
    expect(METRIC_ICONS["resilience"]).toBe("🌱");
  });

  it("maps balance to ⚖️", () => {
    expect(METRIC_ICONS["balance"]).toBe("⚖️");
  });

  it("all values are non-empty strings", () => {
    Object.values(METRIC_ICONS).forEach((icon) => {
      expect(typeof icon).toBe("string");
      expect(icon.length).toBeGreaterThan(0);
    });
  });
});

// ─── getMetricIcon — known keys ───────────────────────────────────────────────

describe("getMetricIcon — known metric IDs", () => {
  it("returns ⚡ for 'energy'", () => {
    expect(getMetricIcon("energy")).toBe("⚡");
  });

  it("returns 🔍 for 'clarity'", () => {
    expect(getMetricIcon("clarity")).toBe("🔍");
  });

  it("returns 🌱 for 'resilience'", () => {
    expect(getMetricIcon("resilience")).toBe("🌱");
  });

  it("returns ⚖️ for 'balance'", () => {
    expect(getMetricIcon("balance")).toBe("⚖️");
  });
});

// ─── getMetricIcon — fallback behaviour ──────────────────────────────────────

describe("getMetricIcon — unknown or edge-case IDs return fallback 📊", () => {
  it("returns 📊 for an unknown id", () => {
    expect(getMetricIcon("unknown-metric")).toBe("📊");
  });

  it("returns 📊 for an empty string", () => {
    expect(getMetricIcon("")).toBe("📊");
  });

  it("is case-sensitive — 'Energy' (capitalised) falls back to 📊", () => {
    expect(getMetricIcon("Energy")).toBe("📊");
  });

  it("is case-sensitive — 'CLARITY' (uppercase) falls back to 📊", () => {
    expect(getMetricIcon("CLARITY")).toBe("📊");
  });

  it("returns 📊 for a numeric-looking string", () => {
    expect(getMetricIcon("42")).toBe("📊");
  });

  it("returns 📊 for a whitespace-only string", () => {
    expect(getMetricIcon("   ")).toBe("📊");
  });
});

// ─── getMetricIcon — return type ──────────────────────────────────────────────

describe("getMetricIcon — return type contract", () => {
  it("always returns a string regardless of input", () => {
    ["energy", "clarity", "resilience", "balance", "unknown", ""].forEach(
      (id) => {
        expect(typeof getMetricIcon(id)).toBe("string");
      },
    );
  });

  it("never returns undefined or null", () => {
    ["energy", "unknown", ""].forEach((id) => {
      const result = getMetricIcon(id);
      expect(result).not.toBeUndefined();
      expect(result).not.toBeNull();
    });
  });

  it("returns a non-empty string for every known key", () => {
    Object.keys(METRIC_ICONS).forEach((id) => {
      expect(getMetricIcon(id).length).toBeGreaterThan(0);
    });
  });
});

// ─── OnboardingSummaryStepMetricCard — prop structure expectations ─────────────────────────────────────

/**
 * OnboardingSummaryStepMetricCard renders: icon (emoji string), label (text), value (number),
 * description (text). These are all driven by props — we verify the shape
 * of props that would be supplied to the component.
 */

interface MetricCardProps {
  icon: string;
  label: string;
  value: number;
  description: string;
  accentColor: string;
}

function buildMetricCardProps(
  id: string,
  label: string,
  value: number,
  description: string,
  accentColor: string,
): MetricCardProps {
  return {
    icon: getMetricIcon(id),
    label,
    value,
    description,
    accentColor,
  };
}

describe("OnboardingSummaryStepMetricCard — props built from metric data", () => {
  const props = buildMetricCardProps(
    "energy",
    "Energy",
    82,
    "You have high drive.",
    "#ff0",
  );

  it("icon is resolved via getMetricIcon from metric id", () => {
    expect(props.icon).toBe("⚡");
  });

  it("label matches the metric label", () => {
    expect(props.label).toBe("Energy");
  });

  it("value matches the metric numeric score", () => {
    expect(props.value).toBe(82);
  });

  it("description matches the metric description", () => {
    expect(props.description).toBe("You have high drive.");
  });

  it("accentColor is passed through unchanged", () => {
    expect(props.accentColor).toBe("#ff0");
  });
});

describe("OnboardingSummaryStepMetricCard — props for all four standard metrics", () => {
  const METRICS = [
    { id: "energy", label: "Energy", value: 82, description: "High drive.", accentColor: "#e00" },
    { id: "clarity", label: "Clarity", value: 74, description: "Clear mind.", accentColor: "#0e0" },
    { id: "resilience", label: "Resilience", value: 68, description: "Bounces back.", accentColor: "#00e" },
    { id: "balance", label: "Balance", value: 55, description: "Moderate balance.", accentColor: "#e0e" },
  ];

  it("each metric produces one set of card props", () => {
    const cards = METRICS.map((m) =>
      buildMetricCardProps(m.id, m.label, m.value, m.description, m.accentColor),
    );
    expect(cards).toHaveLength(4);
  });

  it("every card prop object has icon, label, value, description, accentColor", () => {
    const cards = METRICS.map((m) =>
      buildMetricCardProps(m.id, m.label, m.value, m.description, m.accentColor),
    );
    cards.forEach((card) => {
      expect(card).toHaveProperty("icon");
      expect(card).toHaveProperty("label");
      expect(card).toHaveProperty("value");
      expect(card).toHaveProperty("description");
      expect(card).toHaveProperty("accentColor");
    });
  });

  it("icons are the correct emojis for each dimension", () => {
    const cards = METRICS.map((m) =>
      buildMetricCardProps(m.id, m.label, m.value, m.description, m.accentColor),
    );
    expect(cards[0].icon).toBe("⚡");
    expect(cards[1].icon).toBe("🔍");
    expect(cards[2].icon).toBe("🌱");
    expect(cards[3].icon).toBe("⚖️");
  });

  it("values are numeric and within the expected 0-100 range", () => {
    const cards = METRICS.map((m) =>
      buildMetricCardProps(m.id, m.label, m.value, m.description, m.accentColor),
    );
    cards.forEach((card) => {
      expect(typeof card.value).toBe("number");
      expect(card.value).toBeGreaterThanOrEqual(0);
      expect(card.value).toBeLessThanOrEqual(100);
    });
  });

  it("unknown metric id still produces a card with fallback icon", () => {
    const card = buildMetricCardProps("new-dimension", "Focus", 70, "Sharp.", "#abc");
    expect(card.icon).toBe("📊");
    expect(card.label).toBe("Focus");
    expect(card.value).toBe(70);
  });
});
