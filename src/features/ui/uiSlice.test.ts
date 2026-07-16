import uiReducer, { toggleTheme, selectAlert, clearCrossFilter } from "./uiSlice";
import type { CrossFilter } from "./uiSlice";

describe("uiSlice", () => {
  it("returns the initial state with dark theme and no selection/filter", () => {
    expect(uiReducer(undefined, { type: "@@INIT" })).toEqual({
      theme: "dark",
      selectedAlertId: null,
      crossFilter: null,
    });
  });

  it("toggleTheme switches from dark to light", () => {
    const initial = { theme: "dark" as const, selectedAlertId: null, crossFilter: null };

    const state = uiReducer(initial, toggleTheme());

    expect(state.theme).toBe("light");
  });

  it("toggleTheme switches from light back to dark", () => {
    const initial = { theme: "light" as const, selectedAlertId: null, crossFilter: null };

    const state = uiReducer(initial, toggleTheme());

    expect(state.theme).toBe("dark");
  });

  it("selectAlert sets the selectedAlertId", () => {
    const initial = { theme: "dark" as const, selectedAlertId: null, crossFilter: null };

    const state = uiReducer(initial, selectAlert("alert-1"));

    expect(state.selectedAlertId).toBe("alert-1");
  });

  it("clearCrossFilter resets crossFilter to null", () => {
    const activeFilter: CrossFilter = { field: "sourceIp", value: "10.0.0.1" };
    const initial = { theme: "dark" as const, selectedAlertId: "alert-1", crossFilter: activeFilter };

    const state = uiReducer(initial, clearCrossFilter());

    expect(state.crossFilter).toBeNull();
  });
});
