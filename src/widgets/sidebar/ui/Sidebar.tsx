import { SidebarRoute } from "@/shared/ui/layout/SidebarRoute/SidebarRoute";
import { getSidebarItems } from "../lib/getSidebarItems";
import styles from "./Sidebar.module.css";
import { ThemeToggle } from "@/shared/ui/ThemeToggle";

export const Sidebar = () => {
  const items = getSidebarItems();
  return (
    <aside className={styles.sidebar}>
      <nav>
        <ul>
          {items.map((item) => (
            <SidebarRoute key={item.to} item={item} />
          ))}
          <ThemeToggle />
        </ul>
      </nav>
    </aside>
  );
};
