export enum AppRoutes {
  MAIN = "main",
  TRANSACTIONS = "transactions",
  ACCOUNT = "account",
  INVEST = "invest",
  SETTINGS = "settings",
  CREDIT_CARD = "credit_card",
  CREDITS = "credits",
  SERVICES = "services",
  PRIVILEGIES = "privilegies",
}

export const RoutePath: Record<AppRoutes, string> = {
  [AppRoutes.MAIN]: "/",
  [AppRoutes.TRANSACTIONS]: "/transactions",
  [AppRoutes.ACCOUNT]: "/account",
  [AppRoutes.INVEST]: "/invest",
  [AppRoutes.SETTINGS]: "/settings",
  [AppRoutes.CREDIT_CARD]: "/credit-card",
  [AppRoutes.CREDITS]: "/credits",
  [AppRoutes.SERVICES]: "/services",
  [AppRoutes.PRIVILEGIES]: "/privilegies",
};
