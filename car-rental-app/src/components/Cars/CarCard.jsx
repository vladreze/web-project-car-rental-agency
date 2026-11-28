import { memo } from 'react'
import { Link } from 'react-router-dom'
import styles from './CarCard.module.css'

function CarCard({ car }) {
  return (
    <article className={styles.card}>
      <img
        className={styles.image}
        src={car.image}
        alt={car.name}
        loading="lazy"
      />
      <div className={styles.body}>
        <span className={styles.category}>{car.category}</span>
        <h3 className={styles.name}>{car.name}</h3>
        <div className={styles.footer}>
          <p className={styles.price}>
            <strong>${car.pricePerDay}</strong> / day
          </p>
          <Link to={`/cars/${car.id}`} className={styles.button}>
            Book
          </Link>
        </div>
      </div>
    </article>
  )
}

export default memo(CarCard)