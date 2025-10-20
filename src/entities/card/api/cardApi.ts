import { API_ENDPOINTS } from "@/shared/config/api";
import { Card, RawCard } from "../model/types";
import { api_client } from "../../../shared/api/client";
import { normalizeCard } from "../lib/normalizeCard";

export async function getCards(): Promise<Card[]> {
  const rawCards = await api_client.get<RawCard[]>(API_ENDPOINTS.cards.list);
  return rawCards.map(normalizeCard);
}
