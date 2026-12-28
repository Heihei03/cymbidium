import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <p className={styles.footerText}>
        © {new Date().getFullYear()} Adelene Cheung. All rights reserved.
      </p>
    </footer>
  );
}
