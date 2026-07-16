import alertsReducer, { setInitialAlerts, addAlertsBatch } from "./alertsSlice";
import type { AlertEvent } from "../../types/events";

const makeAlert = (id: string): AlertEvent => ({
  id,
  timestamp: 1000,
  severity: "Critical",
  sourceIp: "10.0.0.1",
  attackType: "Port Scan",
});

describe("alertsSlice", () => {
  it("returns the initial state with an empty items array", () => {
    expect(alertsReducer(undefined, { type: "@@INIT" })).toEqual({ items: [] });
  });

  it("setInitialAlerts replaces items with the given snapshot", () => {
    const initial = { items: [makeAlert("existing")] };
    const snapshot = [makeAlert("a"), makeAlert("b")];

    const state = alertsReducer(initial, setInitialAlerts(snapshot));

    expect(state.items).toEqual(snapshot);
  });

  it("addAlertsBatch appends the batch after existing items without refiltering them", () => {
    const initial = { items: [makeAlert("a")] };
    const batch = [makeAlert("b"), makeAlert("c")];

    const state = alertsReducer(initial, addAlertsBatch(batch));

    expect(state.items).toEqual([makeAlert("a"), makeAlert("b"), makeAlert("c")]);
  });
});
