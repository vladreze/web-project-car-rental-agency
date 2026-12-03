import CarCard from './CarCard'
import styles from '../../styles/CarGrid.module.css'

export default function CarGrid({ cars }) {
  if (cars.length === 0) {
    return <p className={styles.empty}>Нічого не знайдено. Спробуйте змінити фільтри.</p>
  }

  return (
    <div className={styles.grid}>
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
  )
}