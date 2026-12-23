import { motion } from "framer-motion";
import styles from "./Categories.module.css";
import { WA_LINK_BASE } from "../constants";
import { trackWhatsAppConversion } from "../lib/trackConversion";

const categories = [
  { emoji: "👞", name: "Shoes", desc: "Oxfords · Loafers · Sneakers · Boots" },
  { emoji: "👕", name: "Polos & Shirts", desc: "Casual, smart, tailored fits" },
  { emoji: "👖", name: "Trousers", desc: "Chinos · Jeans · Dress pants" },
  {
    emoji: "👔",
    name: "Suits & Sets",
    desc: "Kaftans, blazers & matching sets",
  },
  { emoji: "👜", name: "Bags", desc: "Designer totes, clutches, backpacks" },
  { emoji: "🕶️", name: "Glasses", desc: "Sunglasses & prescription frames" },
  { emoji: "🧢", name: "Caps & Hats", desc: "Snapbacks, fedoras, bucket hats" },
  { emoji: "🩳", name: "Shorts", desc: "Casual & sport shorts" },
  {
    emoji: "🧦",
    name: "Socks & Singlets",
    desc: "Premium undergarments & socks",
  },
  { emoji: "🥋", name: "Boxers & Briefs", desc: "Comfort meets class" },
  { emoji: "🔗", name: "Belts", desc: "Leather & designer belts" },
  { emoji: "🧥", name: "Jackets", desc: "Bombers, denim, leather" },
];

const headingVariants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const gridVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.94 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const ctaVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 },
  },
};

export default function Categories() {
  return (
    <section id="collections" className={styles.section}>
      <div className={styles.inner}>
        <motion.div
          className={styles.heading}
          variants={headingVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
        >
          <span className={styles.eyebrow}>Our Collections</span>
          <h2>
            Everything a Man Needs. <em>All in One Place.</em>
          </h2>
          <p>
            From head to toe — we stock every category in every size and type.
            Can't find what you're looking for? Just ask on WhatsApp.
          </p>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {categories.map((cat) => (
            <motion.div
              key={cat.name}
              className={styles.card}
              variants={cardVariants}
              whileHover={{
                y: -8,
                scale: 1.03,
                boxShadow: "0 28px 50px -20px rgba(10, 10, 10, 0.35)",
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <motion.div
                className={styles.emoji}
                aria-hidden="true"
                initial={{ scale: 0.6, rotate: -15, opacity: 0 }}
                whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 14,
                  delay: 0.15,
                }}
              >
                {cat.emoji}
              </motion.div>
              <h3>{cat.name}</h3>
              <p>{cat.desc}</p>
            </motion.div>
          ))}
        </motion.div>
        <div className={styles.ctaWrap}>
          <a
            href={WA_LINK_BASE}
            target="_blank"
            onClick={trackWhatsAppConversion}
            rel="noopener noreferrer"
            className={styles.cta}
          >
            <span className={styles.waIconWrap} aria-hidden="true">
              <svg
                className={styles.waIcon}
                viewBox="0 0 32 32"
                width="20"
                height="20"
                fill="#25D366"
                focusable="false"
              >
                <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.26.6 4.46 1.72 6.4L3.2 28.8l6.6-1.7a12.75 12.75 0 0 0 6.2 1.6h.01c7.06 0 12.8-5.74 12.8-12.8 0-3.42-1.33-6.63-3.75-9.05A12.72 12.72 0 0 0 16.004 3.2zm0 23.4h-.01a10.6 10.6 0 0 1-5.4-1.48l-.39-.23-4 1.03 1.07-3.9-.25-.4a10.6 10.6 0 0 1-1.62-5.62c0-5.86 4.77-10.62 10.63-10.62 2.84 0 5.5 1.1 7.5 3.11a10.56 10.56 0 0 1 3.11 7.51c0 5.86-4.77 10.6-10.64 10.6zm5.83-7.95c-.32-.16-1.9-.94-2.19-1.04-.3-.11-.51-.16-.73.16-.22.32-.84 1.04-1.03 1.25-.19.22-.38.24-.7.08-.32-.16-1.36-.5-2.58-1.6-.95-.85-1.6-1.9-1.79-2.22-.19-.32-.02-.5.14-.66.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.22.05-.4-.03-.57-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.54-.73-.55l-.62-.01c-.22 0-.57.08-.87.4-.3.32-1.14 1.11-1.14 2.7 0 1.6 1.16 3.14 1.33 3.36.16.22 2.28 3.49 5.53 4.9.77.33 1.38.53 1.85.68.78.25 1.48.21 2.04.13.62-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.14-.3-.22-.62-.38z" />
              </svg>
            </span>
            Browse Prices on WhatsApp
          </a>
          <p className={styles.note}>
            We reply within minutes, 24/7 business hours.
          </p>
        </div>
      </div>
    </section>
  );
}
