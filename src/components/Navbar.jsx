import { NavLink } from "react-router";
import styles from "./Navbar.module.css";

export default function Navbar() {
  return (
    <nav className={styles.navbar}>
      <ul className={styles.navList}>
        <li className={styles.navItem}>
          <NavLink to="/">Home</NavLink>
        </li>
        <li className={styles.navItem}>
          <NavLink to="/about">About</NavLink>
        </li>
        <li className={styles.navItem}>
          <NavLink to="/projects">Projects</NavLink>
        </li>
        <li className={styles.navItem}>
          <NavLink to="/contact">Contact</NavLink>
        </li>
      </ul>
    </nav>
  );
}
