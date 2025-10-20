import { useSelector } from "react-redux";
import {
  IconLogo,
  IconHeaderNotify,
  IconHeaderSetting,
} from "@shared/assets/icons/SvgIcons";
import { Profile } from "@/features/auth/profile/Profile";

import { Search } from "@/features/search/Search";
import styles from "./Header.module.css";

import { Link } from "react-router-dom";

export const Header = ({ pageTitle }: { pageTitle: string }) => {

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.headerMain}>
        <IconLogo className={styles.mainLogo} />
        <p>BankDash.</p>
      </Link>
      <div className={styles.pageTitle}>{pageTitle}</div>

      <nav className={styles.headerNav}>
        <Search />
        <button className={styles.headerIcon}>
          <IconHeaderSetting className={styles.logo} />
        </button>

        <button className={styles.headerIcon}>
          <IconHeaderNotify className={styles.logo} />
        </button>
        <div className={styles.headerProfile}>
          <span>Пользователь</span>
          <Profile className={styles.headerIcon} />
        </div>
      </nav>
    </header>
  );
};
