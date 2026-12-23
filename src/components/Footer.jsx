import styles from "./Footer.module.css";
import {
  WHATSAPP_NUMBER,
  PHONE_TEL,
  PHONE_DISPLAY,
  EMAIL,
  ADDRESS,
  MAP_LINK,
  SOCIALS,
  HOURS_DISPLAY,
} from "../constants";

export default function Footer() {
  return (
    <footer
      className={styles.footer}
      itemScope
      itemType="https://schema.org/ClothingStore"
    >
      <meta itemProp="name" content="Designers Definition" />
      <meta itemProp="url" content="https://designersdefinition.vercel.app/" />
      <meta itemProp="telephone" content="+2348121306987" />
      <meta itemProp="priceRange" content="₦₦" />
      <div
        itemProp="address"
        itemScope
        itemType="https://schema.org/PostalAddress"
      >
        <meta itemProp="streetAddress" content="70 Aminu Kano Crescent" />
        <meta itemProp="addressLocality" content="Wuse" />
        <meta itemProp="addressRegion" content="Federal Capital Territory" />
        <meta itemProp="postalCode" content="900288" />
        <meta itemProp="addressCountry" content="NG" />
      </div>

      <div className={styles.inner}>
        <div className={styles.top}>
          {/* Brand */}
          <div className={styles.brandCol}>
            <div className={styles.logo}>
              <span className={styles.logoMark}>DD</span>
              <span className={styles.logoText}>
                Designers <em>Definition</em>
              </span>
            </div>
            <p className={styles.brandDesc}>
              Abuja's premier luxury male boutique. Every category, every size,
              every type — curated for the modern gentleman.{" "}
              <strong>Open 24 hours, 7 days a week.</strong>
            </p>
            <div className={styles.socials}>
              <a
                href={SOCIALS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className={styles.socialBtn}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.2.06 1.8.25 2.2.42.6.22 1 .48 1.5.94.45.45.7.87.93 1.47.17.42.36 1.02.42 2.2.07 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.06 1.2-.25 1.8-.42 2.2-.22.6-.48 1-.93 1.5-.46.45-.88.7-1.48.93-.42.17-1.02.36-2.2.42-1.3.07-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.06-1.8-.25-2.2-.42-.6-.22-1-.48-1.5-.93-.45-.46-.7-.88-.93-1.48-.17-.42-.36-1.02-.42-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.06-1.2.25-1.8.42-2.2.22-.6.48-1 .93-1.5.46-.45.88-.7 1.48-.93.42-.17 1.02-.36 2.2-.42C8.4 2.2 8.8 2.2 12 2.2zm0 1.8c-3.15 0-3.52 0-4.76.07-.96.04-1.48.2-1.83.34-.46.18-.79.4-1.13.74-.35.34-.56.67-.74 1.13-.14.35-.3.87-.34 1.83C3.13 8.48 3.13 8.85 3.13 12s0 3.52.07 4.76c.04.96.2 1.48.34 1.83.18.46.4.79.74 1.13.34.35.67.56 1.13.74.35.14.87.3 1.83.34 1.24.07 1.6.07 4.76.07s3.52 0 4.76-.07c.96-.04 1.48-.2 1.83-.34.46-.18.79-.4 1.13-.74.35-.34.56-.67.74-1.13.14-.35.3-.87.34-1.83.07-1.24.07-1.6.07-4.76s0-3.52-.07-4.76c-.04-.96-.2-1.48-.34-1.83a3 3 0 0 0-.74-1.13 3 3 0 0 0-1.13-.74c-.35-.14-.87-.3-1.83-.34C15.52 4 15.15 4 12 4zm0 3.06A4.94 4.94 0 1 1 7.06 12 4.94 4.94 0 0 1 12 7.06zm0 1.8a3.14 3.14 0 1 0 0 6.28 3.14 3.14 0 0 0 0-6.28zm5.22-2.09a1.16 1.16 0 1 1-1.16-1.16 1.16 1.16 0 0 1 1.16 1.16z" />
                </svg>
                <span>Instagram</span>
              </a>
              <a
                href={SOCIALS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className={styles.socialBtn}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M22 12a10 10 0 1 0-11.56 9.88v-7H7.9V12h2.54V9.8c0-2.5 1.5-3.9 3.78-3.9 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.88h-2.33v7A10 10 0 0 0 22 12z" />
                </svg>
                <span>Facebook</span>
              </a>
              <a
                href={SOCIALS.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className={styles.socialBtn}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.34 4.34 0 0 1-3.24-1.48z" />
                </svg>
                <span>TikTok</span>
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className={styles.col}>
            <h4>Shop</h4>
            <ul>
              <li>
                <a href="#collections">All Collections</a>
              </li>
              <li>
                <a href="#collections">Shoes</a>
              </li>
              <li>
                <a href="#collections">Clothing</a>
              </li>
              <li>
                <a href="#collections">Accessories</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className={styles.col}>
            <h4>Contact</h4>
            <ul>
              <li>
                <a href={PHONE_TEL}>📞 {PHONE_DISPLAY}</a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`}>✉️ {EMAIL}</a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  💬 WhatsApp Us
                </a>
              </li>
              <li>
                <a href={MAP_LINK} target="_blank" rel="noopener noreferrer">
                  🗺️ Get Directions
                </a>
              </li>
            </ul>
          </div>

          {/* Visit */}
          <div className={styles.col}>
            <h4>Visit Us</h4>
            <address className={styles.address}>{ADDRESS}</address>
            <p className={styles.hours}>
              <strong>{HOURS_DISPLAY}</strong>
            </p>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            © {new Date().getFullYear()} Designers Definition. All rights
            reserved.
          </p>
          <p className={styles.builtWith}>
            Luxury Menswear · Open 24/7 · Abuja, Nigeria
          </p>
        </div>
      </div>
    </footer>
  );
}
