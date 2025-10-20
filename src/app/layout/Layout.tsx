import { Outlet, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import styles from "@app/styles/index.module.css";
import { Header } from "@widgets/header/ui/Header";
import { Sidebar } from "@widgets/sidebar/ui/Sidebar";
import { AppRoutes, RoutePath } from "@shared/config/routePaths";

const Layout = ({ children }: { children?: React.ReactNode }) => {
  const location = useLocation();
  const { t } = useTranslation();

  const pageTitles: Record<string, string> = {
    [RoutePath[AppRoutes.MAIN]]: t("Главная"),
    [RoutePath[AppRoutes.TRANSACTIONS]]: t("Транзакции"),
    [RoutePath[AppRoutes.ACCOUNT]]: t("Аккаунт"),
    [RoutePath[AppRoutes.INVEST]]: t("Инвестиции"),
    [RoutePath[AppRoutes.SETTINGS]]: t("Настройки"),
    [RoutePath[AppRoutes.CREDIT_CARD]]: t("Кредитная карта"),
    [RoutePath[AppRoutes.CREDITS]]: t("Кредиты"),
    [RoutePath[AppRoutes.SERVICES]]: t("Сервисы"),
    [RoutePath[AppRoutes.PRIVILEGIES]]: t("Мои привилегии"),
  };
  const pageTitle = pageTitles[location.pathname] || t("Главная");

  return (
    <div className={styles.appLayout}>
      <Header pageTitle={pageTitle} />
      <div className={styles.mainContent}>
        <Sidebar />
        <main className={styles.pageContent}>{children || <Outlet />}</main>
      </div>
    </div>
  );
};

export default Layout;
