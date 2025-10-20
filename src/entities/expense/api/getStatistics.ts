import type { ExpenseSlice } from "../model/types";
import { api_client } from "@/shared/api/client";  // <— единый клиент
import { API_ENDPOINTS } from "@/shared/config/api";

export async function getExpenseStatistics(): Promise<ExpenseSlice[]> {
  return api_client.get<ExpenseSlice[]>(API_ENDPOINTS.expenses.statistics);
}
