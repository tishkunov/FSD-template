import styles from "./Search.module.css";

export const Search = () => {
  return (
    <div className={styles.searchBox}>
      <input className={styles.searchInput} type="text" placeholder="Поиск" />
    </div>
  );
};
