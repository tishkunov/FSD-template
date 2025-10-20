import { RootState } from "@/shared/types";

export const selectTransactions = (state: RootState) => state.transactions.items;
export const selectIsTransactionsLoading = (state: RootState) => state.transactions.isLoading;
