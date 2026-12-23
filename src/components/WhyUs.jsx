import styles from "./WhyUs.module.css";

const reasons = [
  {
    icon: "🎯",
    title: "Curated for the Modern Man",
    text: "Every piece is hand-selected for quality, fit, and timeless style. We only stock what we would wear ourselves.",
  },
  {
    icon: "📐",
    title: "Every Size. Every Type.",
    text: "From slim to plus-size, casual to formal — we stock all sizes and all types so you never leave empty-handed.",
  },
  {
    icon: "⚡",
    title: "Fast WhatsApp Ordering",
    text: "Send one message and we handle the rest — sizing, availability, pricing, and delivery to your door.",
  },
  {
    icon: "🛡️",
    title: "100% Authentic Guarantee",
    text: "Every item is verified authentic. Shop with complete confidence — we stand behind every sale.",
  },
];

export default function WhyUs() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>Why Designers Definition</span>
          <h2>
            The Difference is in the <em>Details.</em>
          </h2>
        </div>
        <div className={styles.grid}>
          {reasons.map((r, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.icon} aria-hidden="true">
                {r.icon}
              </div>
              <h3>{r.title}</h3>
              <p>{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
