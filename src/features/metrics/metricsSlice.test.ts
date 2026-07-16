import metricsReducer, { addMetricTicksBatch } from "./metricsSlice";
import type { MetricTickEvent } from "../../types/events";

const makeTick = (timestamp: number, count = 10): MetricTickEvent => ({
  timestamp,
  protocol: "TCP",
  port: 80,
  count,
});

describe("metricsSlice", () => {
  it("returns the initial state with an empty timeline and zero throughput", () => {
    expect(metricsReducer(undefined, { type: "@@INIT" })).toEqual({
      timeline: [],
      throughputPerSecond: 0,
    });
  });

  it("addMetricTicksBatch appends the batch to the timeline", () => {
    const initial = { timeline: [makeTick(1_000)], throughputPerSecond: 0 };
    const batch = [makeTick(2_000), makeTick(3_000)];

    const state = metricsReducer(initial, addMetricTicksBatch(batch));

    expect(state.timeline).toEqual([
      makeTick(1_000),
      makeTick(2_000),
      makeTick(3_000),
    ]);
  });

  it("drops timeline entries older than the 60s sliding window relative to the newest tick", () => {
    const initial = {
      timeline: [makeTick(0), makeTick(10_000)],
      throughputPerSecond: 0,
    };
    const batch = [makeTick(65_000)];

    const state = metricsReducer(initial, addMetricTicksBatch(batch));

    expect(state.timeline).toEqual([makeTick(10_000), makeTick(65_000)]);
  });

  it("keeps a tick that is exactly at the 60s boundary", () => {
    const initial = { timeline: [], throughputPerSecond: 0 };
    const batch = [makeTick(0), makeTick(60_000)];

    const state = metricsReducer(initial, addMetricTicksBatch(batch));

    expect(state.timeline).toEqual([makeTick(0), makeTick(60_000)]);
  });

  it("drops a tick that is just past the 60s boundary", () => {
    const initial = { timeline: [], throughputPerSecond: 0 };
    const batch = [makeTick(0), makeTick(60_001)];

    const state = metricsReducer(initial, addMetricTicksBatch(batch));

    expect(state.timeline).toEqual([makeTick(60_001)]);
  });

  it("recomputes throughputPerSecond from the total event count within the window", () => {
    const initial = { timeline: [], throughputPerSecond: 0 };
    const batch = [makeTick(1_000, 30), makeTick(2_000, 30)];

    const state = metricsReducer(initial, addMetricTicksBatch(batch));

    expect(state.throughputPerSecond).toBe(1); // (30 + 30) / 60s
  });

  it("excludes trimmed entries from the throughputPerSecond calculation", () => {
    const initial = { timeline: [makeTick(0, 600)], throughputPerSecond: 10 };
    const batch = [makeTick(65_000, 60)];

    const state = metricsReducer(initial, addMetricTicksBatch(batch));

    expect(state.throughputPerSecond).toBe(1); // only the surviving 60-count tick / 60s
  });
});
