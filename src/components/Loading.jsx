import { motion } from "framer-motion";
import styles from "./Loading.module.css";

export default function Loading() {
  return (
    <motion.div
      className={styles.overlay}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      role="status"
      aria-live="polite"
      aria-label="Loading Designers Definition"
    >
      <div className={styles.center}>
        {/* Outer pulse ring */}
        <motion.span
          className={styles.pulseRing}
          aria-hidden="true"
          animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            ease: "easeOut",
          }}
        />
        <motion.span
          className={styles.pulseRing}
          aria-hidden="true"
          animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            ease: "easeOut",
            delay: 0.8,
          }}
        />

        {/* Spinning + pulsing logo */}
        <motion.div
          className={styles.logoWrap}
          animate={{
            rotate: 360,
            scale: [1, 1.06, 1],
          }}
          transition={{
            rotate: {
              duration: 2.4,
              repeat: Infinity,
              ease: "linear",
            },
            scale: {
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
        >
          <img
            src="/DD.PNG"
            alt="Designers Definition"
            className={styles.logoImg}
            width="96"
            height="96"
          />
        </motion.div>
      </div>

      <motion.p
        className={styles.brandText}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.6 }}
      >
        Designers <span>Definition</span>
      </motion.p>

      <motion.div className={styles.loadingBar} aria-hidden="true">
        <motion.span
          className={styles.loadingBarFill}
          animate={{ x: ["-100%", "100%"] }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>
    </motion.div>
  );
}
