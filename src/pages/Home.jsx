import styles from "./Home.module.css";
import banner from "../assets/images/portfolio_banner.jpg";

export default function Home() {
  return (
    <>
      <main className={styles.main}>
        <section className={styles.banner}>
          <h1 className={styles.title}>Cymbidium</h1>
          <h3 className={styles.subtitle}>by Adelene Cheung</h3>
        </section>
      </main>
    </>
  );
}
