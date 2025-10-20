import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Card } from "./types";

interface CardState {
  items: Card[];
  isLoading: boolean;
}

const initialState: CardState = {
  items: [],
  isLoading: false,
};

const cardSlice = createSlice({
  name: "cards",
  initialState,
  reducers: {
    setCards: (state, action: PayloadAction<Card[]>) => {
      state.items = action.payload;
    },
    clearCards: (state) => {
      state.items = [];
    },
  },
});

export const { setCards, clearCards } = cardSlice.actions;
export const cardReducer = cardSlice.reducer;
