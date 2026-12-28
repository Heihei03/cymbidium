import Header from "../components/Header";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <>
      <Header />
      <Navbar />
      <main className={styles.main}>
        <h1>Cymbidium</h1>
        <h3>by Adelene Cheung</h3>
      </main>
      <Footer />
    </>
  );
}
