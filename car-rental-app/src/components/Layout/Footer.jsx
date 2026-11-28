import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <span className={styles.logo}>VELORE</span>
      <span className={styles.text}>
        Premium car rental in Monaco · © {new Date().getFullYear()} Velore
      </span>
    </footer>
  )
}