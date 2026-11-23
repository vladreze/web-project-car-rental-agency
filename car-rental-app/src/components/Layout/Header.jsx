import { NavLink } from 'react-router-dom'
import styles from './Header.module.css'

const NAV_ITEMS = [
  { to: '/cars', label: 'Cars' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contacts', label: 'Contacts' },
]

export default function Header(){
     return (
    <header className={styles.header}>
      <NavLink to="/" className={styles.logo}>VELORE</NavLink>
      <nav>
        <ul className={styles.menu}>
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) => (isActive ? styles.active : styles.link)}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}