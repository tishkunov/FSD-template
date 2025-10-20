import { API_ENDPOINTS } from "@/shared/config/api";
import { api_client } from "@/shared/api/client";

export async function sendMoneyRequest(to: number, amount: number) {
  return api_client.post(API_ENDPOINTS.money.send, { to, amount });
}
