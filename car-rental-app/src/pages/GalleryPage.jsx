import cars from '../data/cars.json'
import styles from '../styles/CarsPage.module.css'
export default function GalleryPage() {
  return <section id="gallery" className={styles.pageSection}><p className={styles.eyebrow}>On the road</p><h1 className={styles.title}>Photo gallery</h1><div className={styles.gallery}>{cars.slice(0, 12).map(car => <img key={car.id} src={car.image} alt={car.name} loading="lazy" />)}</div></section>
}
