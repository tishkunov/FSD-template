import { NavLink } from "react-router-dom";
import styles from "./SidebarRoute.module.css";
import type { SidebarItem } from "./Sidebar.types";

interface SidebarLinkProps {
  item: SidebarItem;
}

export const SidebarRoute = (props: SidebarLinkProps) => {
  const { item } = props;
  return (
    <li key={item.to}>
      <NavLink
        to={item.to}
        className={({ isActive }) =>
          `${styles.navLink} ${isActive ? styles.active : ""}`
        }
      >
        {item.icon}
        <span>{item.label}</span>
      </NavLink>
    </li>
  );
};
