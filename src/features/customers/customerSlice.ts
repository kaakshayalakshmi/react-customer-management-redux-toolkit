import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface CustomerState {
  selectedId: number | null;
  lastChange: { id: number; action: "added" | "updated" | "removed" } | null;
}

// TanStack Query already stores the records. Redux only needs IDs and UI state.
const initialState: CustomerState = {
  selectedId: null,
  lastChange: null,
};

const customerSlice = createSlice({
  name: "customers",
  initialState,
  reducers: {
    selectCustomer(state, action: PayloadAction<number | null>) {
      state.selectedId = action.payload;
    },
    addCustomer(state, action: PayloadAction<number>) {
      state.selectedId = action.payload;
      state.lastChange = { id: action.payload, action: "added" };
    },
    updateCustomer(state, action: PayloadAction<number>) {
      state.selectedId = action.payload;
      state.lastChange = { id: action.payload, action: "updated" };
    },
    removeCustomer(state, action: PayloadAction<number>) {
      if (state.selectedId === action.payload) {
        state.selectedId = null;
      }
      state.lastChange = { id: action.payload, action: "removed" };
    },
  },
});

export const { selectCustomer, addCustomer, updateCustomer, removeCustomer } =
  customerSlice.actions;

export default customerSlice.reducer;
