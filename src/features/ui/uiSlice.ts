import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface CrossFilter {
  field: "sourceIp" | "attackType" | "severity" | "protocol";
  value: string;
}

export interface UiState {
  theme: "dark" | "light";
  selectedAlertId: string | null;
  crossFilter: CrossFilter | null;
}

const initialState: UiState = {
  theme: "dark",
  selectedAlertId: null,
  crossFilter: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleTheme(state) {
      state.theme = state.theme === "dark" ? "light" : "dark";
    },
    selectAlert(state, action: PayloadAction<string>) {
      state.selectedAlertId = action.payload;
    },
    clearCrossFilter(state) {
      state.crossFilter = null;
    },
  },
});

export const { toggleTheme, selectAlert, clearCrossFilter } = uiSlice.actions;
export default uiSlice.reducer;
