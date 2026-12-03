import styles from "../../styles/Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.logo}>what the c*r</span>
      <span className={styles.text}>
        Premium car rental in Monaco · © {new Date().getFullYear()} what the c*r
      </span>
    </footer>
  );
}
