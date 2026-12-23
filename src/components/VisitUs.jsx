import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaWhatsapp,
  FaDirections,
  FaArrowRight,
  FaExternalLinkAlt,
} from "react-icons/fa";
import styles from "./VisitUs.module.css";
import {
  WA_LINK_BASE,
  PHONE_TEL,
  PHONE_DISPLAY,
  EMAIL,
  ADDRESS,
  MAP_LINK,
  HOURS_DISPLAY,
} from "../constants";
import { trackWhatsAppConversion } from "../lib/trackConversion";

function TiltCard({ children, className }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x, { stiffness: 200, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 200, damping: 20 });
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["6deg", "-6deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-6deg", "6deg"]);

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(px);
    y.set(py);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 1000,
      }}
      whileHover={{ scale: 1.015 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
    >
      {children}
    </motion.div>
  );
}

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
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 60, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

const rowVariants = {
  hidden: { opacity: 0, x: -20 },
  show: (i = 0) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.5,
      delay: 0.15 + i * 0.1,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function VisitUs() {
  return (
    <section
      id="visit"
      className={styles.section}
      itemScope
      itemType="https://schema.org/ClothingStore"
    >
      <div className={styles.orb1} aria-hidden="true" />
      <div className={styles.orb2} aria-hidden="true" />

      <div className={styles.inner}>
        <motion.div
          className={styles.heading}
          variants={headingVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
        >
          <span className={styles.eyebrow}>Visit the Store</span>
          <h2>
            Come Experience <em>Luxury</em> in Person.
          </h2>
          <p>
            Walk in, feel the quality, get styled by our team — or order from
            anywhere in Nigeria.{" "}
            <strong>
              We are open 24 hours, 7 days a week, Beside Beer Ban, Wuse 2,
              Abuja.
            </strong>
          </p>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={gridVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {/* ── INFO CARD ── */}
          <motion.div variants={cardVariants}>
            <TiltCard className={styles.infoCard}>
              {/* ADDRESS — now clickable, opens Google Maps storefront */}
              <motion.div
                className={styles.infoRow}
                variants={rowVariants}
                custom={0}
              >
                <div className={styles.infoIcon} aria-hidden="true">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <h4>Store Address</h4>
                  <a
                    href={MAP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.addressLink}
                    itemProp="address"
                    aria-label="Open Designers Definition location in Google Maps"
                  >
                    {ADDRESS}
                    <FaExternalLinkAlt
                      className={styles.externalIcon}
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </motion.div>

              <motion.div
                className={styles.infoRow}
                variants={rowVariants}
                custom={1}
              >
                <div className={styles.infoIcon} aria-hidden="true">
                  <FaPhoneAlt />
                </div>
                <div>
                  <h4>Call Us</h4>
                  <a
                    href={PHONE_TEL}
                    className={styles.link}
                    itemProp="telephone"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </motion.div>

              <motion.div
                className={styles.infoRow}
                variants={rowVariants}
                custom={2}
              >
                <div className={styles.infoIcon} aria-hidden="true">
                  <FaEnvelope />
                </div>
                <div>
                  <h4>Email</h4>
                  <a
                    href={`mailto:${EMAIL}`}
                    className={styles.link}
                    itemProp="email"
                  >
                    {EMAIL}
                  </a>
                </div>
              </motion.div>

              <motion.div
                className={styles.infoRow}
                variants={rowVariants}
                custom={3}
              >
                <div className={styles.infoIcon} aria-hidden="true">
                  <FaClock />
                </div>
                <div>
                  <h4>Opening Hours</h4>
                  <p>
                    <strong>{HOURS_DISPLAY}</strong>
                    <br />
                    <span className={styles.muted}>
                      Yes — even on Sundays and public holidays.
                    </span>
                  </p>
                </div>
              </motion.div>

              {/* MAP PREVIEW with "Open in Maps" overlay */}
              <motion.div
                className={styles.mapWrap}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <div className={styles.mapBox}>
                  <iframe
                    title="Designers Definition location on Google Maps"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3939.9!2d7.4765!3d9.0765!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2z70+Aminu+Kano+Crescent+Wuse+Abuja!5e0!3m2!1sen!2sng!4v1700000000000"
                    width="100%"
                    height="260"
                    style={{
                      border: 0,
                      borderRadius: "16px",
                      display: "block",
                    }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />

                  <a
                    href={MAP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.mapOverlay}
                    aria-label="Open Designers Definition in Google Maps"
                  >
                    <FaDirections aria-hidden="true" />
                    <span>Open in Maps</span>
                  </a>
                </div>
              </motion.div>
            </TiltCard>
          </motion.div>

          {/* ── CTA CARD ── */}
          <motion.div variants={cardVariants}>
            <TiltCard className={styles.ctaCard}>
              <div className={styles.liveBeacon}>
                <span className={styles.beaconDot} />
                <span className={styles.beaconRing} />
                <span className={styles.beaconText}>Open Now · 24/7</span>
              </div>

              <h3>
                Ready to <em>Order?</em>
              </h3>
              <p>
                Skip the trip — send us a WhatsApp message with what you need
                and we'll confirm availability, price and delivery in minutes.
                <strong> We reply 24/7.</strong>
              </p>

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
                <FaArrowRight className={styles.arrow} aria-hidden="true" />
              </motion.a>

              <motion.a
                href={PHONE_TEL}
                className={styles.ctaSecondary}
                whileHover={{ scale: 1.04, y: -3 }}
                onClick={trackWhatsAppConversion}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                <FaPhoneAlt aria-hidden="true" />
                Call {PHONE_DISPLAY}
              </motion.a>

              <motion.a
                href={MAP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.ctaMap}
                whileHover={{ scale: 1.04, y: -3 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                <FaDirections aria-hidden="true" />
                Get Directions on Google Maps
              </motion.a>
            </TiltCard>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
