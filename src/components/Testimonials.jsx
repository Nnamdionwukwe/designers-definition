import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import styles from "./Testimonials.module.css";

const testimonials = [
  {
    quote:
      "Ordered a full outfit on WhatsApp — shoes, shirt, trousers, belt. Delivered to my office in Wuse the same day. The quality is unreal.",
    name: "Chidi O.",
    role: "Business Owner · Abuja",
  },
  {
    quote:
      "I have a size 48 shoe and finding luxury shoes used to be impossible. Designers Definition had three options in stock. Customer for life.",
    name: "Ahmed M.",
    role: "Engineer · Maitama",
  },
  {
    quote:
      "Their glasses and bags are next level. The WhatsApp ordering is so easy — just send a message and they handle everything.",
    name: "Tunde A.",
    role: "Banker · Garki",
  },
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
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.94 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

const starVariants = {
  hidden: { opacity: 0, scale: 0.4, rotate: -45 },
  show: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 15,
      delay: 0.2,
    },
  },
};

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <motion.div
          className={styles.heading}
          variants={headingVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
        >
          <span className={styles.eyebrow}>What Our Customers Say</span>
          <h2>
            Trusted by <em>Thousands</em> of Gentlemen.
          </h2>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              className={styles.card}
              variants={cardVariants}
              whileHover={{
                y: -6,
                scale: 1.02,
                boxShadow: "0 24px 40px -20px rgba(10, 10, 10, 0.28)",
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <motion.div
                className={styles.stars}
                aria-label="5 star rating"
                variants={starVariants}
              >
                {[...Array(5)].map((_, idx) => (
                  <motion.span
                    key={idx}
                    whileHover={{ scale: 1.25, rotate: 12 }}
                    transition={{ type: "spring", stiffness: 400, damping: 12 }}
                    style={{ display: "inline-flex" }}
                  >
                    <FaStar />
                  </motion.span>
                ))}
              </motion.div>

              <p className={styles.quote}>“{t.quote}”</p>

              <div className={styles.author}>
                <div className={styles.avatar} aria-hidden="true">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.role}>{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
