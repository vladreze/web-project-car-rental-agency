import styles from './Sidebar.module.css'

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <h2 className={styles.title}>Menu</h2>
      <p>Тут буде багаторівневе меню (Етап 6).</p>
    </aside>
  )
}