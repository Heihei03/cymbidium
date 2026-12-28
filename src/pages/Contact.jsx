import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <>
      <form className={styles.contactForm}>
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <textarea placeholder="Your Message"></textarea>
        <button type="submit">Send</button>
      </form>
    </>
  );
}
