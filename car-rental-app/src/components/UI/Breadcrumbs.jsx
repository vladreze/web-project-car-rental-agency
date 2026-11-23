import { Link, useLocation } from 'react-router-dom'
import styles from './Breadcrumbs.module.css'

const LABELS = {
  cars: 'Cars catalog',
  gallery: 'Photo gallery',
  contacts: 'Contacts',
}

export default function Breadcrumbs() {
  const { pathname } = useLocation()               
  const segments = pathname.split('/').filter(Boolean)  

  if (segments.length === 0) return null          

  const crumbs = segments.map((segment, index) => ({
    label: LABELS[segment] ?? segment,
    to: '/' + segments.slice(0, index + 1).join('/'),
  }))

  return (
    <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
      <Link to="/">Home</Link>
      {crumbs.map((crumb, index) => {
        const isLast = index === crumbs.length - 1
        return (
          <span key={crumb.to}>
            <span className={styles.separator}>/</span>
            {isLast ? (
              <span aria-current="page">{crumb.label}</span>
            ) : (
              <Link to={crumb.to}>{crumb.label}</Link>
            )}
          </span>
        )
      })}
    </nav>
  )
}