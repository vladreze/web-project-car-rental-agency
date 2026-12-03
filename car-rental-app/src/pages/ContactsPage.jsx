import ContactMap from "../components/Map/ContactMap";
import styles from "../styles/CarsPage.module.css";
export default function ContactsPage() {
  return (
    <section id="contacts" className={styles.pageSection}>
      <p className={styles.eyebrow}>Visit us</p>
      <h1 className={styles.title}>Contact our salon</h1>
      <div className={styles.contactCard}>
        <ContactMap />
        <div className={styles.contactInfo}>
          <h2>"what the c*r" Monaco</h2>
          <p>
            Our team is happy to help with reservations and questions about our
            collection.
          </p>
          <dl>
            <dt>Address</dt>
            <dd>17 Avenue de la Costa, 98000 Monaco</dd>
            <dt>Phone</dt>
            <dd>+377 93 25 88 10</dd>
            <dt>Email</dt>
            <dd>hello@wtc.mc</dd>
            <dt>Opening hours</dt>
            <dd>Mon–Sat, 09:00–19:00</dd>
          </dl>
        </div>
      </div>
    </section>
  );
}
