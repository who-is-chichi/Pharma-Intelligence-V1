import { describe, it, expect } from "vitest";
import { mapSignal, type SignalApiRow } from "../types/signal";
import { mapAlertRule, type AlertRuleApiRow } from "../types/alert";

const baseRow: SignalApiRow = {
  id: "1",
  title: "Test Signal",
  summary: "A test",
  impact_metric: "Share",
  impact_delta: "+2pts",
  impact_value: "$50M",
  impact_trend: "up",
  severity: "success",
  confidence: 0.75,
  sources: JSON.stringify([{ domain: "FDA.gov", type: "document" }]),
  category: "regulatory",
  is_saved: 0,
  created_at: new Date().toISOString(),
};

describe("mapSignal", () => {
  it("maps all fields correctly", () => {
    const signal = mapSignal(baseRow);
    expect(signal.id).toBe("1");
    expect(signal.title).toBe("Test Signal");
    expect(signal.impact.metric).toBe("Share");
    expect(signal.impact.trend).toBe("up");
    expect(signal.impact.severity).toBe("success");
    expect(signal.confidence).toBe(0.75);
    expect(signal.category).toBe("regulatory");
    expect(signal.sources).toHaveLength(1);
    expect(signal.sources[0].domain).toBe("FDA.gov");
  });

  it("maps is_saved: 1 to isSaved: true", () => {
    const signal = mapSignal({ ...baseRow, is_saved: 1 });
    expect(signal.isSaved).toBe(true);
  });

  it("maps is_saved: 0 to isSaved: false", () => {
    const signal = mapSignal({ ...baseRow, is_saved: 0 });
    expect(signal.isSaved).toBe(false);
  });
});

describe("mapAlertRule", () => {
  it("parses JSON string arrays", () => {
    const row: AlertRuleApiRow = {
      id: "r1",
      name: "FDA Watch",
      keywords: JSON.stringify(["FDA", "CMS"]),
      severities: JSON.stringify(["danger"]),
      categories: JSON.stringify([]),
      last_evaluated: null,
      created_at: new Date().toISOString(),
    };
    const rule = mapAlertRule(row);
    expect(rule.keywords).toEqual(["FDA", "CMS"]);
    expect(rule.severities).toEqual(["danger"]);
    expect(rule.categories).toEqual([]);
    expect(rule.lastEvaluated).toBeNull();
  });
});
