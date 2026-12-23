import { motion } from "framer-motion";
import {
  FaBullseye,
  FaRulerCombined,
  FaBolt,
  FaShieldAlt,
} from "react-icons/fa";
import styles from "./WhyUs.module.css";

const reasons = [
  {
    icon: <FaBullseye />,
    title: "Curated for the Modern Man",
    text: "Every piece is hand-selected for quality, fit, and timeless style. We only stock what we would wear ourselves.",
  },
  {
    icon: <FaRulerCombined />,
    title: "Every Size. Every Type.",
    text: "From slim to plus-size, casual to formal — we stock all sizes and all types so you never leave empty-handed.",
  },
  {
    icon: <FaBolt />,
    title: "Fast WhatsApp Ordering",
    text: "Send one message and we handle the rest — sizing, availability, pricing, and delivery to your door.",
  },
  {
    icon: <FaShieldAlt />,
    title: "100% Authentic Guarantee",
    text: "Every item is verified authentic. Shop with complete confidence — we stand behind every sale.",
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

const iconVariants = {
  hidden: { opacity: 0, scale: 0.5, rotate: -30 },
  show: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 260,
      damping: 14,
      delay: 0.15,
    },
  },
};

export default function WhyUs() {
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
          <span className={styles.eyebrow}>Why Designers Definition</span>
          <h2>
            The Difference is in the <em>Details.</em>
          </h2>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {reasons.map((r, i) => (
            <motion.div
              key={i}
              className={styles.card}
              variants={cardVariants}
              whileHover={{
                y: -8,
                scale: 1.03,
                borderColor: "rgba(198, 161, 91, 0.55)",
                boxShadow: "0 28px 50px -20px rgba(0, 0, 0, 0.6)",
              }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <motion.div
                className={styles.icon}
                aria-hidden="true"
                variants={iconVariants}
              >
                {r.icon}
              </motion.div>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
