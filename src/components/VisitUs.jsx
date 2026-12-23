import styles from "./VisitUs.module.css";
import {
  WA_LINK_BASE,
  PHONE_TEL,
  PHONE_DISPLAY,
  EMAIL,
  ADDRESS,
  MAP_LINK,
  HOURS_DISPLAY,
} from "../constants";

export default function VisitUs() {
  return (
    <section
      id="visit"
      className={styles.section}
      itemScope
      itemType="https://schema.org/ClothingStore"
    >
      <div className={styles.inner}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>Visit the Store</span>
          <h2>
            Come Experience <em>Luxury</em> in Person.
          </h2>
          <p>
            Walk in, feel the quality, get styled by our team — or order from
            anywhere in Nigeria.{" "}
            <strong>We are open 24 hours, 7 days a week.</strong>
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
                <p itemProp="address">{ADDRESS}</p>
              </div>
            </div>

            <div className={styles.infoRow}>
              <div className={styles.infoIcon} aria-hidden="true">
                📞
              </div>
              <div>
                <h4>Call Us</h4>
                <a
                  href={PHONE_TEL}
                  className={styles.link}
                  itemProp="telephone"
                >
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
                <a
                  href={`mailto:${EMAIL}`}
                  className={styles.link}
                  itemProp="email"
                >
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
                  <strong>{HOURS_DISPLAY}</strong>
                  <br />
                  <span className={styles.muted}>
                    Yes — even on Sundays and public holidays.
                  </span>
                </p>
              </div>
            </div>

            {/* Embedded Google Map — local SEO signal */}
            <iframe
              title="Designers Definition location on Google Maps"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3939.9!2d7.4765!3d9.0765!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z70+Aminu+Kano+Crescent+Wuse+Abuja!5e0!3m2!1sen!2sng!4v1700000000000"
              width="100%"
              height="260"
              style={{ border: 0, borderRadius: "16px", marginTop: "20px" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className={styles.ctaCard}>
            <h3>Ready to Order?</h3>
            <p>
              Skip the trip — send us a WhatsApp message with what you need and
              we'll confirm availability, price and delivery in minutes.
              <strong> We reply 24/7.</strong>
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
