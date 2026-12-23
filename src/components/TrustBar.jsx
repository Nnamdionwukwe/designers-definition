import styles from "./TrustBar.module.css";

const items = [
  { icon: "✅", text: "100% Authentic Luxury" },
  { icon: "📏", text: "All Sizes & Types" },
  { icon: "🚚", text: "Nationwide Delivery" },
  { icon: "💳", text: "Pay on Delivery Available" },
];

export default function TrustBar() {
  return (
    <section className={styles.bar} aria-label="Trust signals">
      <div className={styles.inner}>
        {items.map((it, i) => (
          <div key={i} className={styles.item}>
            <span aria-hidden="true">{it.icon}</span> {it.text}
          </div>
        ))}
      </div>
    </section>
  );
}
