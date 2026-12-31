import styles from "./Projects.module.css";
import { Outlet } from "react-router";

export default function Projects() {
  return (
    <div className={styles.container}>
      <Outlet />
    </div>
  );
}
