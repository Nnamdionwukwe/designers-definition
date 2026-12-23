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

export default function Faq() {
  return (
    <section
      id="faq"
      className={styles.section}
      itemScope
      itemType="https://schema.org/FAQPage"
    >
      <div className={styles.inner}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>Frequently Asked Questions</span>
          <h2>
            Everything You Need to <em>Know.</em>
          </h2>
          <p className={styles.sub}>
            We are <strong>open 24 hours, 7 days a week</strong> — call or
            WhatsApp any time.
          </p>
        </div>
        <div className={styles.list}>
          {faqs.map((f, i) => (
            <details
              key={i}
              className={styles.item}
              itemScope
              itemProp="mainEntity"
              itemType="https://schema.org/Question"
              open={i === 0}
            >
              <summary className={styles.q} itemProp="name">
                {f.q}
              </summary>
              <div
                className={styles.a}
                itemScope
                itemProp="acceptedAnswer"
                itemType="https://schema.org/Answer"
              >
                <p itemProp="text">{f.a}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
