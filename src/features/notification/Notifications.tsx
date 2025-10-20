import styles from "./Notifications.module.css";

import logo from "@shared/assets/icons/header-notify-icon.svg";

export const Notifications = () => {
  return (
    <button className={styles.notifyBtn}>
      <img src={logo} alt="Уведомления" />
    </button>
  );
};
