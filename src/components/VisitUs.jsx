import styles from "./VisitUs.module.css";
import {
  WA_LINK_BASE,
  PHONE_TEL,
  PHONE_DISPLAY,
  EMAIL,
  ADDRESS,
  MAP_LINK,
} from "../constants";

export default function VisitUs() {
  return (
    <section id="visit" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>Visit the Store</span>
          <h2>
            Come Experience <em>Luxury</em> in Person.
          </h2>
          <p>
            Walk in, feel the quality, get styled by our team — or order from
            anywhere in Nigeria.
          </p>
        </div>

        <div className={styles.grid}>
          <div className={styles.infoCard}>
            <div className={styles.infoRow}>
              <div className={styles.infoIcon} aria-hidden="true">
                📍
              </div>
              <div>
                <h4>Store Address</h4>
                <p>{ADDRESS}</p>
              </div>
            </div>

            <div className={styles.infoRow}>
              <div className={styles.infoIcon} aria-hidden="true">
                📞
              </div>
              <div>
                <h4>Call Us</h4>
                <a href={PHONE_TEL} className={styles.link}>
                  {PHONE_DISPLAY}
                </a>
              </div>
            </div>

            <div className={styles.infoRow}>
              <div className={styles.infoIcon} aria-hidden="true">
                ✉️
              </div>
              <div>
                <h4>Email</h4>
                <a href={`mailto:${EMAIL}`} className={styles.link}>
                  {EMAIL}
                </a>
              </div>
            </div>

            <div className={styles.infoRow}>
              <div className={styles.infoIcon} aria-hidden="true">
                🕒
              </div>
              <div>
                <h4>Opening Hours</h4>
                <p>
                  Mon – Sat: 9:00 AM – 8:00 PM
                  <br />
                  Sunday: Closed
                </p>
              </div>
            </div>
          </div>

          <div className={styles.ctaCard}>
            <h3>Ready to Order?</h3>
            <p>
              Skip the trip — send us a WhatsApp message with what you need and
              we'll confirm availability, price and delivery in minutes.
            </p>

            <a
              href={WA_LINK_BASE}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaPrimary}
            >
              <span aria-hidden="true">💬</span> Order on WhatsApp
            </a>

            <a href={PHONE_TEL} className={styles.ctaSecondary}>
              <span aria-hidden="true">📞</span> Call {PHONE_DISPLAY}
            </a>

            <a
              href={MAP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaMap}
            >
              <span aria-hidden="true">🗺️</span> Get Directions on Google Maps
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
