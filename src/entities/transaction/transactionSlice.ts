import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { Transaction } from "./model/types"; // поправь путь, если у тебя другой
import { api_client } from "@/shared/api/client";
import { API_ENDPOINTS } from "@/shared/config/api";

export const fetchTransactions = createAsyncThunk<Transaction[]>(
  "transactions/fetchTransactions",
  async () => {
    return api_client.get<Transaction[]>(API_ENDPOINTS.transactions.list);
  }
);

type TransactionsState = {
  items: Transaction[];
  loading: boolean;
  error: string | null;
};

const initialState: TransactionsState = {
  items: [],
  loading: false,
  error: null,
};

const transactionSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTransactions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loading = false;
      })
      .addCase(fetchTransactions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Ошибка";
      });
  },
});

export default transactionSlice.reducer;
