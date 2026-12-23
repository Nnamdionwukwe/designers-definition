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

export default function Testimonials() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>What Our Customers Say</span>
          <h2>
            Trusted by <em>Thousands</em> of Gentlemen.
          </h2>
        </div>
        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.stars} aria-label="5 star rating">
                ★★★★★
              </div>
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
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
