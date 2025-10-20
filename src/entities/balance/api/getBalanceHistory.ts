// src/entities/balance/api/getBalanceHistory.ts
import type { BalancePoint } from "../model/types";
import { api_client } from "@/shared/api/client";
import { API_ENDPOINTS } from "@/shared/config/api";

export async function getBalanceHistory(): Promise<BalancePoint[]> {
  return api_client.get<BalancePoint[]>(API_ENDPOINTS.balance.history);
}
