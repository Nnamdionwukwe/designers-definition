import { motion } from "framer-motion";
import {
  FaWhatsapp,
  FaPhoneAlt,
  FaStar,
  FaTruck,
  FaClock,
  FaGem,
  FaShoePrints,
  FaCrown,
  FaSocks,
} from "react-icons/fa";
import { GiClothes, GiBriefcase, GiSunglasses, GiHoodie } from "react-icons/gi";
import styles from "./Hero.module.css";
import { WA_LINK_BASE, PHONE_TEL, PHONE_DISPLAY } from "../constants";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const cardRow = {
  hidden: { opacity: 0, x: 30 },
  show: (i = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      delay: 0.3 + i * 0.12,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

import { FaRulerCombined } from "react-icons/fa";
import {
  trackCallConversion,
  trackWhatsAppConversion,
} from "../lib/trackConversion";

const badges = [
  { icon: <FaStar />, text: "4.9 / 5 · Trusted by 2,000+ gentlemen" },
  { icon: <FaRulerCombined />, text: "All Sizes & Types" },
  { icon: <FaTruck />, text: "Nationwide Delivery" },
  { icon: <FaClock />, text: "Open 24/7 · Call or WhatsApp anytime" },
  { icon: <FaGem />, text: "100% Authentic Luxury" },
  { icon: <FaCrown />, text: "Corporate · Sport · Celebrity Wears" },
];

const cardItems = [
  {
    icon: <FaShoePrints />,
    title: "Italian Leather Shoes",
    desc: "Oxfords · Loafers · Boots · All sizes",
  },
  {
    icon: <GiClothes />,
    title: "Shirts, Polos & Suits",
    desc: "Corporate, sport & celebrity wears",
  },
  {
    icon: <FaCrown />,
    title: "Gold & Silver Necklaces",
    desc: "Original luxury jewelry & pendants",
  },
  {
    icon: <GiBriefcase />,
    title: "Bags, Belts & Sunglasses",
    desc: "Designer bags, belts & eyewear",
  },
  {
    icon: <GiHoodie />,
    title: "Hoodies, Shorts & Socks",
    desc: "Premium comfort wear & underwear",
  },
];

export default function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <motion.div
        className={styles.bgGlow}
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
      />

      <div className={styles.inner}>
        {/* ── LEFT CONTENT ── */}
        <div className={styles.content}>
          <motion.span
            className={styles.tagline}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
          >
            Beside Beer Ban, Wuse 2 · Abuja · Luxury Menswear
          </motion.span>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
          >
            Dress Like a <em className={styles.accent}>Gentleman.</em>
            <br />
            Defined by <span className={styles.accent}>Excellence.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
          >
            Premium shoes, suits, corporate & sport wears, celebrity outfits,
            trousers, hoodies, shorts, socks, glasses, bags, belts, caps, polos,
            boxers, singlets, and original gold & silver necklaces —{" "}
            <strong>everything a modern man needs</strong>, in every size and
            type. Curated in the heart of Abuja. Located at Wuse 2, beside Beer
            Ban
          </motion.p>

          <motion.div
            className={styles.ctaRow}
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
          >
            <motion.a
              href={WA_LINK_BASE}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaPrimary}
              onClick={trackWhatsAppConversion}
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              <FaWhatsapp className={styles.waIcon} aria-hidden="true" />
              Order on WhatsApp
            </motion.a>

            <motion.a
              href={PHONE_TEL}
              className={styles.ctaSecondary}
              onClick={trackCallConversion}
              whileHover={{ scale: 1.04, y: -3 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
            >
              <FaPhoneAlt aria-hidden="true" />
              Call {PHONE_DISPLAY}
            </motion.a>
          </motion.div>

          <div className={styles.badges}>
            {badges.map((b, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                animate="show"
                custom={4 + i}
              >
                <span className={styles.badgeIcon} aria-hidden="true">
                  {b.icon}
                </span>
                {b.text}
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── RIGHT VISUAL CARD ── */}
        <motion.div
          className={styles.visual}
          aria-hidden="true"
          variants={scaleIn}
          initial="hidden"
          animate="show"
        >
          <motion.div
            className={styles.card}
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            {cardItems.map((item, i) => (
              <motion.div
                key={i}
                className={styles.cardRow}
                variants={cardRow}
                initial="hidden"
                animate="show"
                custom={i}
              >
                <motion.div
                  className={styles.cardIcon}
                  whileHover={{ scale: 1.15, rotate: 8 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                >
                  {item.icon}
                </motion.div>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
