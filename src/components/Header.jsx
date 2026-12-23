import { motion } from "framer-motion";
import styles from "./Header.module.css";
import { WA_LINK_BASE } from "../constants";
import { trackWhatsAppConversion } from "../lib/trackConversion";

export default function Header() {
  return (
    <motion.header
      className={styles.header}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={styles.inner}>
        <motion.a
          href="#top"
          className={styles.logo}
          aria-label="Designers Definition Home"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: "spring", stiffness: 400, damping: 18 }}
        >
          <motion.img
            src="/DD.PNG"
            alt="Designers Definition logo"
            className={styles.logoImg}
            width="56"
            height="56"
            whileHover={{ rotate: 8, scale: 1.08 }}
            transition={{ type: "spring", stiffness: 300, damping: 15 }}
          />
          <span className={styles.logoText}>Designers Definition</span>
        </motion.a>
        <nav className={styles.nav} aria-label="Primary">
          <a href="#collections">Collections</a>
          <a href="#visit">Visit Store</a>
          <motion.a
            href={WA_LINK_BASE}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.navCta}
            onClick={trackWhatsAppConversion}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            <motion.span
              className={styles.waIconWrap}
              aria-hidden="true"
              animate={{ scale: [1, 1.12, 1] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <svg
                className={styles.waIcon}
                viewBox="0 0 32 32"
                width="18"
                height="18"
                fill="#25D366"
                focusable="false"
              >
                <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.6 4.46 1.72 6.4L3.2 28.8l6.6-1.7a12.75 12.75 0 0 0 6.2 1.6h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.63-3.75-9.05A12.72 12.72 0 0 0 16.004 3.2zm0 23.4h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-4 1.03 1.07-3.9-.25-.4a10.6 10.6 0 0 1-1.62-5.62c0-5.86 4.77-10.62 10.63-10.62 2.84 0 5.5 1.1 7.5 3.11a10.56 10.56 0 0 1 3.11 7.51c0 5.86-4.77 10.6-10.64 10.6zm5.83-7.95c-.32-.16-1.9-.94-2.19-1.04-.3-.11-.51-.16-.73.16-.22.32-.84 1.04-1.03 1.25-.19.22-.38.24-.7.08-.32-.16-1.36-.5-2.58-1.6-.95-.85-1.6-1.9-1.79-2.22-.19-.32-.02-.5.14-.66.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.22.05-.4-.03-.57-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.54-.73-.55l-.62-.01c-.22 0-.57.08-.87.4-.3.32-1.14 1.11-1.14 2.7 0 1.6 1.16 3.14 1.33 3.36.16.22 2.28 3.49 5.53 4.9.77.33 1.38.53 1.85.68.78.25 1.48.21 2.04.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.14-.3-.22-.62-.38z" />
              </svg>
            </motion.span>
            Order on Now
          </motion.a>
        </nav>
      </div>
    </motion.header>
  );
}
