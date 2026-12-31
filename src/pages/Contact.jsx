import styles from "./Contact.module.css";
import EmailIcon from "@mui/icons-material/Email";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

export default function Contact() {
  return (
    <>
      <form className={styles.contactForm}>
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <textarea placeholder="Your Message"></textarea>
        <button type="submit">Send</button>
      </form>
      <div className={styles.links}>
        <a href="mailto:ac.veinna06@gmail.com" className={styles.iconButton}>
          <EmailIcon />
          <span className={styles.iconLabel}>ac.veinna06@gmail.com</span>
        </a>
        <a
          href="https://www.instagram.com/adelly._collective/"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.iconButton}
        >
          <InstagramIcon />
          <span className={styles.iconLabel}>@adelly._collective</span>
        </a>
        <a
          href="https://www.linkedin.com/in/adelenevc/"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.iconButton}
        >
          <LinkedInIcon />
          <span className={styles.iconLabel}>linkedin/adelenevc</span>
        </a>
      </div>
    </>
  );
}
