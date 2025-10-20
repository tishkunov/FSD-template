// src/shared/config/api.ts
export const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

export const API_ENDPOINTS = {
  user: {
    single: "/user",
    all: "/users",
  },
  transactions: {
    list: "/transactions",
    single: (id: string) => `/transactions/${id}`,
  },
  cards: {
    list: "/cards",
  },
  contacts: {
    list: "/contacts",
  },
  expenses: {
    statistics: "/expense/statistics",
  },
  money: {
    send: "/send-money",
  },
  balance: {
    history: "/balance/history",
  },
};
