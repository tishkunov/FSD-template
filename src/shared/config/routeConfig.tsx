import { RouteObject } from "react-router-dom";
import Layout from "@app/layout/Layout";
import MainPage from "@pages/MainPage/MainPage";
import TransactionsPage from "@pages/TransactionsPage/TransactionsPage";
import AccountPage from "@pages/AccountPage/AccountPage";
import InvestPage from "@pages/InvestPage/InvestPage";
import CreditCardPage from "@pages/CreditCardPage/CreditCardPage";
import { CreditsPage } from "@pages/CreditsPage/CreditsPage";
import PrivilegiesPage from "@pages/PrivilegiesPage/PrivilegiesPage";
import { ServicesPage } from "@pages/ServicesPage/ServicesPage";
import { SettingsPage } from "@pages/SettingsPage/SettingsPage";
import { AppRoutes, RoutePath } from "./routePaths";

export const routeConfig: RouteObject[] = [
  {
    path: RoutePath[AppRoutes.MAIN],
    element: <Layout />,
    children: [
      { index: true, element: <MainPage /> },
      {
        path: RoutePath[AppRoutes.TRANSACTIONS],
        element: <TransactionsPage />,
      },
      { path: RoutePath[AppRoutes.ACCOUNT], element: <AccountPage /> },
      { path: RoutePath[AppRoutes.INVEST], element: <InvestPage /> },
      { path: RoutePath[AppRoutes.CREDIT_CARD], element: <CreditCardPage /> },
      { path: RoutePath[AppRoutes.CREDITS], element: <CreditsPage /> },
      { path: RoutePath[AppRoutes.SERVICES], element: <ServicesPage /> },
      { path: RoutePath[AppRoutes.PRIVILEGIES], element: <PrivilegiesPage /> },
      { path: RoutePath[AppRoutes.SETTINGS], element: <SettingsPage /> },
    ],
  },
];
