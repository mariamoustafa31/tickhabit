import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type TimeOfDay = "any" | "morning" | "afternoon" | "evening";

interface UIState {
  timeFilter: TimeOfDay;
}

const initialState: UIState = {
  timeFilter: "any",
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setTimeFilter: (state, action: PayloadAction<TimeOfDay>) => {
      state.timeFilter = action.payload;
    },
  },
});

export const { setTimeFilter } = uiSlice.actions;

export default uiSlice.reducer;
