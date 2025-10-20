// entities/card/lib/normalizeCard.ts
import { Card, RawCard } from "../model/types";

export function normalizeCard(raw: RawCard): Card {
  return {
    id: Number(raw.id),
    number: raw.number,
    holder: raw.holder || raw.name || "Unknown",
    balance: raw.balance,
    type: raw.type === "visa" || raw.type === "mastercard" ? raw.type : "visa",
    date:
      raw.date instanceof Date
        ? raw.date.toISOString().split("T")[0]
        : undefined,
  };
}
