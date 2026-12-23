import styles from "./Hero.module.css";
import { WA_LINK_BASE, PHONE_TEL, PHONE_DISPLAY } from "../constants";

export default function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.bgGlow} aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.content}>
          <span className={styles.tagline}>Abuja · Wuse · Luxury Menswear</span>
          <h1>
            Dress Like a <em>Gentleman.</em> <br />
            Defined by <span>Excellence.</span>
          </h1>
          <p>
            Premium shoes, tailored outfits, trousers, bags, glasses, belts,
            caps, polos, boxers, singlets & socks —{" "}
            <strong>everything a modern man needs</strong>, in every size and
            type. Curated in the heart of Abuja.
          </p>

          <div className={styles.ctaRow}>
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
          </div>

          <div className={styles.badges}>
            <div>
              <span aria-hidden="true">⭐</span> 4.9 / 5 · Trusted by 2,000+
              gentlemen
            </div>
            <div>
              <span aria-hidden="true">🚚</span> Nationwide Delivery
            </div>
            <div>
              <span aria-hidden="true">🕒</span> Open 24/7 · Call or WhatsApp
              anytime
            </div>

            <div>
              <span aria-hidden="true">💎</span> 100% Authentic Luxury
            </div>
          </div>
        </div>

        <div className={styles.visual} aria-hidden="true">
          <div className={styles.card}>
            <div className={styles.cardRow}>
              <div className={styles.cardIcon}>👞</div>
              <div>
                <h4>Italian Leather Shoes</h4>
                <p>Oxfords · Loafers · Boots</p>
              </div>
            </div>
            <div className={styles.cardRow}>
              <div className={styles.cardIcon}>👔</div>
              <div>
                <h4>Tailored Shirts & Polos</h4>
                <p>Sizes S – 5XL available</p>
              </div>
            </div>
            <div className={styles.cardRow}>
              <div className={styles.cardIcon}>👜</div>
              <div>
                <h4>Designer Bags & Belts</h4>
                <p>Authentic luxury brands</p>
              </div>
            </div>
            <div className={styles.cardRow}>
              <div className={styles.cardIcon}>🕶️</div>
              <div>
                <h4>Eyewear & Caps</h4>
                <p>Statement pieces for every look</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
