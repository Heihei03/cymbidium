import { useState } from "react";
import emailjs from "@emailjs/browser";

import styles from "./Contact.module.css";
import EmailIcon from "@mui/icons-material/Email";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Handle form submission here
    setSending(true);
    setStatus("");

    try {
      await emailjs.send(serviceID, templateID, formData, {
        publicKey: publicKey,
      });

      setStatus("Email sent successfully!");
      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      console.error("Email failed:", error);

      setStatus("Failed to send email. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <form className={styles.contactForm} onSubmit={handleSubmit}>
        <div className={styles.formRow}>
          <input
            required
            type="text"
            placeholder="Name"
            className={styles.input}
            name="name"
            onChange={handleChange}
          />
          <input
            required
            type="email"
            placeholder="Email"
            className={styles.input}
            name="email"
            onChange={handleChange}
          />
        </div>
        <input
          type="tel"
          placeholder="Phone"
          className={styles.input}
          name="phone"
          onChange={handleChange}
        />
        <textarea
          required
          placeholder="Message"
          className={styles.input + " " + styles.textarea}
          name="message"
          onChange={handleChange}
        ></textarea>
        <button
          type="submit"
          className={styles.submitButton}
          disabled={sending}
        >
          {sending ? "Sending..." : "Send"}
        </button>

        {status && <p className={styles.status}>{status}</p>}
      </form>
      <div className={styles.links}>
        <a href="mailto:ac.vienna06@gmail.com" className={styles.iconButton}>
          <EmailIcon />
          <span className={styles.iconLabel}>ac.vienna06@gmail.com</span>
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
