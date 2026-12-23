import styles from "./StickyCTA.module.css";
import { WA_LINK_BASE, PHONE_TEL, MAP_LINK } from "../constants";

export default function StickyCTA() {
  return (
    <div className={styles.wrapper} role="region" aria-label="Quick actions">
      <span className={styles.openChip} aria-hidden="true">
        🟢 Open 24/7
      </span>
      <a
        href={WA_LINK_BASE}
        target="_blank"
        rel="noopener noreferrer"
        className={`${styles.btn} ${styles.wa}`}
      >
        <span className={styles.icon} aria-hidden="true">
          💬
        </span>
        <span className={styles.label}>WhatsApp Order</span>
      </a>
      <a href={PHONE_TEL} className={`${styles.btn} ${styles.call}`}>
        <span className={styles.icon} aria-hidden="true">
          📞
        </span>
        <span className={styles.label}>Call Now</span>
      </a>
      <a
        href={MAP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className={`${styles.btn} ${styles.map}`}
      >
        <span className={styles.icon} aria-hidden="true">
          🗺️
        </span>
        <span className={styles.label}>Directions</span>
      </a>
    </div>
  );
}
