import { http, HttpResponse } from "msw";
import { mockCards } from "@/entities/card/mockCards";
import { mockTransactions } from "@/entities/transaction/mockTransactions";
import { mockContacts } from "@/entities/user/mockContacts";
import { mockExpenseStatistics } from "@/entities/expense/mockExpenseStatistics";
import { mockBalanceHistory } from "@/entities/balance/mockBalanceHistory";

export const handlers = [
  http.get("/api/cards", () => {
    return HttpResponse.json(mockCards);
  }),
  http.get("/api/transactions", () => {
    return HttpResponse.json(mockTransactions);
  }),
  http.get("/api/contacts", () => {
    return HttpResponse.json(mockContacts);
  }),
  http.post("/api/send-money", async ({ request }) => {
    const { to, amount } = (await request.json()) as {
      to: string;
      amount: number;
    };
    return HttpResponse.json({ success: true, to, amount });
  }),
  http.get("/api/expense/statistics", () => {
    return HttpResponse.json(mockExpenseStatistics);
  }),
  http.get("/api/balance/history", () => {
  return HttpResponse.json(mockBalanceHistory);
  }),
];
