import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus } from "react-icons/fa";
import styles from "./Faq.module.css";

const faqs = [
  {
    q: "Where is Designers Definition located?",
    a: 'We are at 70 Aminu Kano Crescent, Wuse, Abuja 900288, Federal Capital Territory, Nigeria. Tap "Get Directions" on this page to open Google Maps.',
  },
  {
    q: "How do I place an order?",
    a: "The fastest way is WhatsApp: send your item, size, and delivery address to 0812 130 6987. We confirm price and delivery within minutes — 24 hours a day.",
  },
  {
    q: "What are your opening hours?",
    a: "Designers Definition is open 24 hours a day, 7 days a week — including Sundays and public holidays. You can call, WhatsApp, or walk in at any time.",
  },
  {
    q: "Do you deliver outside Abuja?",
    a: "Yes. We deliver nationwide across Nigeria. Same-day delivery in Abuja, 2–4 business days to other states.",
  },
  {
    q: "What sizes do you stock?",
    a: "Every size and every type — including plus sizes up to 5XL and extended shoe sizes. If you don\u2019t see your size, message us on WhatsApp and we\u2019ll confirm availability.",
  },
  {
    q: "Are your products authentic?",
    a: "100%. Every item is verified authentic. We stand behind every sale — that\u2019s why 2,000+ gentlemen trust us.",
  },
  {
    q: "Can I pay on delivery?",
    a: "Yes, within Abuja. For other states, payment is confirmed via bank transfer or POS before dispatch.",
  },
  {
    q: "What is your phone number and email?",
    a: "Phone: 0812 130 6987 · Email: designersdefinitionabj@gmail.com",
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

const listVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, x: -10 },
  show: {
    opacity: 1,
    y: 0,
    x: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? -1 : i);
  };

  return (
    <section
      id="faq"
      className={styles.section}
      itemScope
      itemType="https://schema.org/FAQPage"
    >
      <div className={styles.inner}>
        <motion.div
          className={styles.heading}
          variants={headingVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
        >
          <span className={styles.eyebrow}>Frequently Asked Questions</span>
          <h2>
            Everything You Need to <em>Know.</em>
          </h2>
          <p className={styles.sub}>
            We are <strong>open 24 hours, 7 days a week</strong> — call or
            WhatsApp any time.
          </p>
        </motion.div>

        <motion.div
          className={styles.list}
          variants={listVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {faqs.map((f, i) => {
            const isOpen = openIndex === i;
            return (
              <motion.div
                key={i}
                className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}
                variants={itemVariants}
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
                whileHover={{ scale: 1.01 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
              >
                {/* Left gold accent bar — grows when open */}
                <motion.span
                  className={styles.accentBar}
                  aria-hidden="true"
                  animate={{
                    scaleY: isOpen ? 1 : 0,
                    opacity: isOpen ? 1 : 0,
                  }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />

                <button
                  type="button"
                  className={styles.q}
                  itemProp="name"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${i}`}
                >
                  <span className={styles.qText}>
                    <span className={styles.qNumber}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {f.q}
                  </span>

                  <motion.span
                    className={styles.iconWrap}
                    animate={{
                      rotate: isOpen ? 135 : 0,
                      backgroundColor: isOpen
                        ? "rgba(198, 161, 91, 0.18)"
                        : "rgba(198, 161, 91, 0.08)",
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 18 }}
                  >
                    <FaPlus className={styles.icon} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-answer-${i}`}
                      className={styles.a}
                      itemScope
                      itemProp="acceptedAnswer"
                      itemType="https://schema.org/Answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{
                        height: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                        opacity: { duration: 0.3 },
                      }}
                      style={{ overflow: "hidden" }}
                    >
                      <p itemProp="text">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
