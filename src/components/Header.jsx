import styles from "./Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>CYMBIDIUM</h1>
      <h2 className={styles.subtitle}>by Vienna</h2>
    </header>
  );
}
