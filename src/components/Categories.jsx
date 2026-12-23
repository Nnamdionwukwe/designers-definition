import styles from "./Categories.module.css";
import { WA_LINK_BASE } from "../constants";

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

export default function Categories() {
  return (
    <section id="collections" className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>Our Collections</span>
          <h2>
            Everything a Man Needs. <em>All in One Place.</em>
          </h2>
          <p>
            From head to toe — we stock every category in every size and type.
            Can't find what you're looking for? Just ask on WhatsApp.
          </p>
        </div>

        <div className={styles.grid}>
          {categories.map((cat) => (
            <div key={cat.name} className={styles.card}>
              <div className={styles.emoji} aria-hidden="true">
                {cat.emoji}
              </div>
              <h3>{cat.name}</h3>
              <p>{cat.desc}</p>
            </div>
          ))}
        </div>

        <div className={styles.ctaWrap}>
          <a
            href={WA_LINK_BASE}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.cta}
          >
            <span aria-hidden="true">💬</span> Browse Prices on WhatsApp
          </a>
          <p className={styles.note}>
            We reply within minutes during business hours (9am – 8pm).
          </p>
        </div>
      </div>
    </section>
  );
}
