import styles from "./Search.module.css";

function SearchIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="11" cy="11" r="7" />
      <line x1="16.5" y1="16.5" x2="21" y2="21" />
    </svg>
  );
}

export default function Search({ placeholder }) {
  return (
    <div className={styles.wrapper}>
      <input className={styles.search} placeholder={placeholder} />
      <div className={styles.searchButton} aria-label="search">
        <SearchIcon />
      </div>
    </div>
  );
}
