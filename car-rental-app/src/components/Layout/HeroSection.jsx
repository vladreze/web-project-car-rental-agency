import { Link } from 'react-router-dom'
import heroImage from '../../assets/hero.png'
import styles from './HeroSection.module.css'

export default function HeroSection() {
  return (
    <section
      className={styles.hero}
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className={styles.overlay}>
        <p className={styles.eyebrow}>Premium car rental</p>
        <h1 className={styles.title}>Drive something extraordinary.</h1>
        <Link to="/cars" className={styles.button}>
          Explore our cars
        </Link>
      </div>
    </section>
  )
}