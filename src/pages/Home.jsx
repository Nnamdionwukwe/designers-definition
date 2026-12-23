import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { services, CONTACT } from "../data/services";
import LeadForm from "../components/LeadForm";
import styles from "./Home.module.css";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.45, ease: "easeOut" },
  }),
};

export default function Home() {
  return (
    <>
      <Helmet>
        <title>
          Abuja Service Hub | High-Demand Services – Housing, Solar, Cleaning,
          Logistics & More
        </title>
        <meta
          name="description"
          content="Find trusted providers for Abuja’s highest-demand services: affordable housing (Apo, Lugbe, Lokogoma), solar installation, professional cleaning, logistics, private education, healthcare and security. Real market data, direct matching."
        />
        <meta
          name="keywords"
          content="Abuja services, housing Abuja, solar installation Abuja, cleaning services Abuja, logistics Abuja, private schools Abuja"
        />
        <link rel="canonical" href="https://abujaservicehub.ng/" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "Abuja Service Hub",
            url: "https://abujaservicehub.ng/",
            description:
              "Directory and matching platform for high-demand services in Abuja, Nigeria where search traffic exceeds supply.",
            potentialAction: {
              "@type": "SearchAction",
              target:
                "https://abujaservicehub.ng/services/{search_term_string}",
              "query-input": "required name=search_term_string",
            },
          })}
        </script>
      </Helmet>

      {/* Hero */}
      <section className={styles.hero}>
        <div className="container">
          <motion.div
            className={styles.heroContent}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            <p className={styles.eyebrow}>Abuja · Demand exceeds supply</p>
            <h1>The services Abuja is actively searching for</h1>
            <p className={styles.lead}>
              Housing, solar, cleaning, logistics, education, healthcare and
              security currently show more search demand than quality supply in
              key districts. We help people find trusted providers — and help
              good providers get discovered.
            </p>
            <div className={styles.heroCtas}>
              <Link to="/contact" className="btn btn-primary btn-lg">
                Request a provider
              </Link>
              <a
                href={`https://wa.me/${CONTACT.whatsapp}`}
                className="btn btn-whatsapp btn-lg"
                target="_blank"
                rel="noopener"
              >
                WhatsApp us
              </a>
            </div>
            <div className={styles.stats}>
              <div>
                <strong>1.7M+</strong>
                <span>Housing unit deficit</span>
              </div>
              <div>
                <strong>~30+</strong>
                <span>Searches per listing in Apo</span>
              </div>
              <div>
                <strong>7</strong>
                <span>High-demand categories</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="section" id="services">
        <div className="container">
          <div className={styles.sectionHead}>
            <h2>High-demand services right now</h2>
            <p>
              Each category has dedicated pages with market context, hotspots
              and a direct request form.
            </p>
          </div>

          <div className={styles.grid}>
            {services.map((s, i) => (
              <motion.div
                key={s.id}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-40px" }}
                variants={fadeUp}
              >
                <Link to={`/services/${s.slug}`} className={styles.card}>
                  <div
                    className={styles.cardIcon}
                    style={{ background: s.gradient }}
                  >
                    {s.icon}
                  </div>
                  <div className={styles.cardBody}>
                    <span className={styles.demand}>{s.demandLevel}</span>
                    <h3>{s.shortTitle}</h3>
                    <p>{s.tagline}</p>
                    <span className={styles.explore}>Explore →</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hotspots */}
      <section className="section section-alt">
        <div className="container">
          <div className={styles.sectionHead}>
            <h2>Where demand is strongest</h2>
            <p>Based on recent property search data and market reports.</p>
          </div>
          <div className={styles.hotspots}>
            <div className={styles.hotspot}>
              <h3>Apo</h3>
              <p className={styles.ratio}>~30.6 searches / listing</p>
              <p>Tightest rental market. Strong need for 1–2 bedrooms.</p>
            </div>
            <div className={styles.hotspot}>
              <h3>Lugbe District</h3>
              <p className={styles.ratio}>~23.3 searches / listing</p>
              <p>Fast-growing airport corridor. Young households.</p>
            </div>
            <div className={styles.hotspot}>
              <h3>Lokogoma</h3>
              <p className={styles.ratio}>~21 searches / listing</p>
              <p>High enquiry volume relative to available stock.</p>
            </div>
            <div className={styles.hotspot}>
              <h3>Satellite towns</h3>
              <p className={styles.ratio}>Kubwa · Karu · Nyanya</p>
              <p>Affordable housing pressure + logistics gaps.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA + Form */}
      <section className="section">
        <div className="container">
          <div className={styles.ctaGrid}>
            <div>
              <h2>Need a provider today?</h2>
              <p>
                Tell us what you need and where. We’ll respond quickly via
                WhatsApp or call — or match you with relevant providers.
              </p>
              <div className={styles.directContact}>
                <a href={`tel:${CONTACT.phone}`} className="btn btn-call">
                  📞 {CONTACT.phoneDisplay}
                </a>
                <a
                  href={`https://wa.me/${CONTACT.whatsapp}`}
                  className="btn btn-whatsapp"
                  target="_blank"
                  rel="noopener"
                >
                  💬 WhatsApp
                </a>
              </div>
            </div>
            <LeadForm serviceTitle="a service in Abuja" />
          </div>
        </div>
      </section>
    </>
  );
}
