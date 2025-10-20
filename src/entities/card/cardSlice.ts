import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { Card } from "./model/types"; // поправь путь, если у тебя другой
import { api_client } from "@/shared/api/client";
import { API_ENDPOINTS } from "@/shared/config/api";

export const fetchCards = createAsyncThunk<Card[]>(
  "cards/fetchCards",
  async () => {
    return api_client.get<Card[]>(API_ENDPOINTS.cards.list);
  }
);

type CardsState = {
  items: Card[];
  loading: boolean;
  error: string | null;
};

const initialState: CardsState = {
  items: [],
  loading: false,
  error: null,
};

const cardsSlice = createSlice({
  name: "cards",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCards.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchCards.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(fetchCards.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Ошибка";
      });
  },
});

export default cardsSlice.reducer;
