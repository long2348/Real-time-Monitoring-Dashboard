import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { AlertEvent } from "../../types/events";

export interface AlertsState {
  items: AlertEvent[];
}

const initialState: AlertsState = {
  items: [],
};

const alertsSlice = createSlice({
  name: "alerts",
  initialState,
  reducers: {
    setInitialAlerts(state, action: PayloadAction<AlertEvent[]>) {
      state.items = action.payload;
    },
    addAlertsBatch(state, action: PayloadAction<AlertEvent[]>) {
      state.items.push(...action.payload);
    },
  },
});

export const { setInitialAlerts, addAlertsBatch } = alertsSlice.actions;
export default alertsSlice.reducer;
