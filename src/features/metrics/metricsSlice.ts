import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { MetricTickEvent } from "../../types/events";

export interface MetricsState {
  timeline: MetricTickEvent[];
  throughputPerSecond: number;
}

const initialState: MetricsState = {
  timeline: [],
  throughputPerSecond: 0,
};

const SLIDING_WINDOW_MS = 60_000;

const metricsSlice = createSlice({
  name: "metrics",
  initialState,
  reducers: {
    addMetricTicksBatch(state, action: PayloadAction<MetricTickEvent[]>) {
      state.timeline.push(...action.payload);

      const newestTimestamp = state.timeline.reduce(
        (max, tick) => Math.max(max, tick.timestamp),
        0
      );
      const cutoff = newestTimestamp - SLIDING_WINDOW_MS;
      state.timeline = state.timeline.filter((tick) => tick.timestamp >= cutoff);

      const totalCount = state.timeline.reduce((sum, tick) => sum + tick.count, 0);
      state.throughputPerSecond = totalCount / (SLIDING_WINDOW_MS / 1000);
    },
  },
});

export const { addMetricTicksBatch } = metricsSlice.actions;
export default metricsSlice.reducer;
