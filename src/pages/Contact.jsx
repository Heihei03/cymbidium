import styles from "./Contact.module.css";
import IconButton from "@mui/material/IconButton";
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
      <IconButton
        component="a"
        href="https://www.instagram.com/adelly._collective/"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.iconButton}
      >
        <InstagramIcon />
      </IconButton>
      <IconButton
        component="a"
        href="https://www.linkedin.com/in/adelenevc/"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.iconButton}
      >
        <LinkedInIcon />
      </IconButton>
    </>
  );
}
