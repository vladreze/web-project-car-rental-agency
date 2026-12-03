import styles from '../../styles/Loader.module.css'

export default function Loader({ label = 'Завантаження...' }) {
  return (
    <div className={styles.wrapper} role="status" aria-live="polite">
      <span className={styles.spinner} />
      <span>{label}</span>
    </div>
  )
}