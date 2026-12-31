import { NavLink } from "react-router";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <NavLink to="/" className={styles.navLink}>
        Home
      </NavLink>
      <NavLink to="/about" className={styles.navLink}>
        About
      </NavLink>
      <NavLink to="/projects" className={styles.navLink}>
        Projects
      </NavLink>
      <NavLink to="/contact" className={styles.navLink}>
        Contact
      </NavLink>
    </nav>
  );
}
