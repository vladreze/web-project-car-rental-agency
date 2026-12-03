import styles from "../../styles/HeroSection.module.css";
import heroVideo from "../../assets/5309381-hd_1920_1080_25fps.mp4";
import heroPoster from "../../assets/hero.png";

export default function HeroSection({ onExploreCars }) {
  return (
    <section className={styles.hero}>
      <video
        className={styles.video}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster={heroPoster}
        aria-label="Premium cars driving in Monaco"
      >
        <source
          src={heroVideo}
          type="video/mp4"
        />
      </video>
      <div className={styles.overlay}>
        <p className={styles.eyebrow}>Premium car rental</p>
        <h1 className={styles.title}>Drive something extraordinary.</h1>
        <button type="button" onClick={onExploreCars} className={styles.button}>
          Explore our cars
        </button>
      </div>
    </section>
  );
}
