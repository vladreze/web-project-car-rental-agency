import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import styles from './Header.module.css'

const NAV_ITEMS = [
  { to: '/cars', label: 'Cars' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contacts', label: 'Contacts' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  return (
    <header className={styles.header}>
      <NavLink to="/" className={styles.logo} onClick={closeMenu}>
        VELORE
      </NavLink>

      <nav
        id="main-nav"
        className={`${styles.nav} ${isOpen ? styles.open : ''}`}
        aria-label="Main"
      >
        <ul className={styles.menu}>
          {NAV_ITEMS.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                onClick={closeMenu}
                className={({ isActive }) =>
                  isActive ? styles.active : styles.link
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.actions}>
        {/* Заглушка під авторизацію (Етап 7) */}
        <button className={styles.userButton} aria-label="Account" type="button">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
          </svg>
        </button>

        <button
          className={styles.burger}
          type="button"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          aria-controls="main-nav"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          ☰
        </button>
      </div>
    </header>
  )
}