import img1 from "../../assets/images/of red and white/1.png";
import img2 from "../../assets/images/of red and white/2.jpg";
import img3 from "../../assets/images/of red and white/3.jpg";
import img4 from "../../assets/images/of red and white/4.jpg";
import img5 from "../../assets/images/of red and white/5.jpg";
import img6 from "../../assets/images/of red and white/6.png";
import img7 from "../../assets/images/of red and white/7.png";
import img8 from "../../assets/images/of red and white/8.png";

import styles from "./OfRedAndWhite.module.css";

export default function OfRedAndWhite() {
  return (
    <>
      <h1 className={styles.title}>Of Red and White</h1>
      <div className={styles.imageContainer}>
        <img src={img1} alt="Of Red and White" />
        <img src={img2} alt="Of Red and White" />
        <img src={img3} alt="Of Red and White" />
        <img src={img4} alt="Of Red and White" />
        <img src={img5} alt="Of Red and White" />
        <img src={img6} alt="Of Red and White" />
        <img src={img7} alt="Of Red and White" />
        <img src={img8} alt="Of Red and White" />
      </div>
    </>
  );
}
