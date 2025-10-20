import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Transaction } from "./types";

interface TransactionState {
  items: Transaction[];
  isLoading: boolean;
}

const initialState: TransactionState = {
  items: [],
  isLoading: false,
};

const transactionSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    setTransactions: (state, action: PayloadAction<Transaction[]>) => {
      state.items = action.payload;
    },
    clearTransactions: (state) => {
      state.items = [];
    },
  },
});

export const { setTransactions, clearTransactions } = transactionSlice.actions;
export const transactionReducer = transactionSlice.reducer;
