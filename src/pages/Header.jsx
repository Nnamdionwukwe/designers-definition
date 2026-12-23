import styles from "./Header.module.css";
import { WA_LINK_BASE } from "../constants";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <a
          href="#top"
          className={styles.logo}
          aria-label="Designers Definition Home"
        >
          <span className={styles.logoMark}>DD</span>
          <span className={styles.logoText}>
            Designers <em>Definition</em>
          </span>
        </a>
        <nav className={styles.nav} aria-label="Primary">
          <a href="#collections">Collections</a>
          <a href="#visit">Visit Store</a>
          <a
            href={WA_LINK_BASE}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.navCta}
          >
            <span className="wa-icon" aria-hidden="true">
              💬
            </span>{" "}
            Order on WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
