import {
  IconAccounts,
  IconCredit,
  IconCreditCard,
  IconInvestment,
  IconMain,
  IconPrivilege,
  IconService,
  IconSettings,
  IconTransactions,
} from "@shared/assets/icons/SvgIcons";
import { RoutePath } from "@shared/config/routePaths";
import { SidebarItem } from "@/shared/ui/layout/SidebarRoute/Sidebar.types";

export const getSidebarItems = (): SidebarItem[] => [
  {
    to: RoutePath.main,
    label: "Главная",
    icon: <IconMain />,
  },
  {
    to: RoutePath.transactions,
    label: "Транзакции",
    icon: <IconTransactions />,
  },
  {
    to: RoutePath.account,
    label: "Аккаунт",
    icon: <IconAccounts />,
  },
  {
    to: RoutePath.invest,
    label: "Инвестиции",
    icon: <IconInvestment />,
  },
  {
    to: RoutePath.credit_card,
    label: "Кредитная карта",
    icon: <IconCreditCard />,
  },
  {
    to: RoutePath.credits,
    label: "Кредиты",
    icon: <IconCredit />,
  },
  {
    to: RoutePath.services,
    label: "Сервисы",
    icon: <IconService />,
  },
  {
    to: RoutePath.privilegies,
    label: "Мои привилегии",
    icon: <IconPrivilege />,
  },
  {
    to: RoutePath.settings,
    label: "Настройки",
    icon: <IconSettings />,
  },
];
