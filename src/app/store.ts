import { configureStore } from "@reduxjs/toolkit";
import alertsReducer from "../features/alerts/alertsSlice";
import metricsReducer from "../features/metrics/metricsSlice";
import uiReducer from "../features/ui/uiSlice";

export const store = configureStore({
  reducer: {
    alerts: alertsReducer,
    metrics: metricsReducer,
    ui: uiReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
