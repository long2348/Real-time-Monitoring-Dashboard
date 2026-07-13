import { store } from "./store";

describe("store", () => {
  it("configures without error and starts with empty default state", () => {
    expect(store.getState()).toEqual({});
  });
});
