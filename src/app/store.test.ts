import { store } from "./store";

describe("store", () => {
  it("configures without error and starts with the default state of registered slices", () => {
    expect(store.getState()).toEqual({
      alerts: { items: [] },
      metrics: { timeline: [], throughputPerSecond: 0 },
      ui: { theme: "dark", selectedAlertId: null, crossFilter: null },
    });
  });
});
