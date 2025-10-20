import { api_client } from "@/shared/api/client";
import { API_ENDPOINTS } from "@/shared/config/api";
import { Transaction } from "../model/types";

export async function getTransactions(): Promise<Transaction[]> {
  return api_client.get<Transaction[]>(API_ENDPOINTS.transactions.list);
}
