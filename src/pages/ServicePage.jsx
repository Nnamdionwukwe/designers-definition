import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { getServiceBySlug, CONTACT, services } from '../data/services'
import LeadForm from '../components/LeadForm'
import styles from './ServicePage.module.css'

export default function ServicePage() {
  const { slug } = useParams()
  const service = getServiceBySlug(slug)

  if (!service) {
    return (
      <div className="container section">
        <h1>Service not found</h1>
        <Link to="/">← Back to home</Link>
      </div>
    )
  }

  const otherServices = services.filter(s => s.id !== service.id).slice(0, 3)

  return (
    <>
      <Helmet>
        <title>{service.metaTitle}</title>
        <meta name="description" content={service.metaDescription} />
        <meta name="keywords" content={service.keywords} />
        <link rel="canonical" href={`https://abujaservicehub.ng/services/${service.slug}`} />
        <meta property="og:title" content={service.metaTitle} />
        <meta property="og:description" content={service.metaDescription} />
        <script type="application/ld+json">{JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          "name": service.title,
          "description": service.metaDescription,
          "provider": {
            "@type": "Organization",
            "name": "Abuja Service Hub",
            "url": "https://abujaservicehub.ng"
          },
          "areaServed": {
            "@type": "City",
            "name": "Abuja"
          },
          "url": `https://abujaservicehub.ng/services/${service.slug}`
        })}</script>
      </Helmet>

      {/* Hero */}
      <section className={styles.hero} style={{ background: service.gradient }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
          >
            <Link to="/" className={styles.back}>← All services</Link>
            <div className={styles.heroIcon}>{service.icon}</div>
            <h1>{service.title}</h1>
            <p className={styles.tagline}>{service.tagline}</p>
            <div className={styles.heroActions}>
              <a href={`tel:${CONTACT.phone}`} className="btn btn-call">📞 Call now</a>
              <a 
                href={`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(`Hi, I need help with ${service.shortTitle} in Abuja`)}`} 
                className="btn btn-whatsapp"
                target="_blank"
                rel="noopener"
              >
                💬 WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.layout}>
            {/* Main content */}
            <div className={styles.content}>
              <div className={styles.statsRow}>
                {service.stats.map((stat, i) => (
                  <div key={i} className={styles.statBox}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>

              <h2>Market overview</h2>
              <p className={styles.desc}>{service.description}</p>

              <h2>Why demand is high</h2>
              <ul className={styles.list}>
                {service.whyDemand.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>

              <h2>What we help with</h2>
              <ul className={styles.list}>
                {service.whatWeHelpWith.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>

              <h2>Key areas</h2>
              <div className={styles.tags}>
                {service.hotspots.map(area => (
                  <span key={area} className={styles.tag}>{area}</span>
                ))}
              </div>

              <div className={styles.directBox}>
                <h3>Prefer to talk directly?</h3>
                <p>Call or WhatsApp us now for faster matching.</p>
                <div className={styles.directBtns}>
                  <a href={`tel:${CONTACT.phone}`} className="btn btn-call">📞 {CONTACT.phoneDisplay}</a>
                  <a href={`https://wa.me/${CONTACT.whatsapp}`} className="btn btn-whatsapp" target="_blank" rel="noopener">💬 WhatsApp</a>
                </div>
              </div>
            </div>

            {/* Sidebar form */}
            <aside className={styles.sidebar}>
              <div className={styles.sticky}>
                <LeadForm 
                  serviceId={service.id} 
                  serviceTitle={service.shortTitle.toLowerCase()} 
                />
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Other services */}
      <section className="section section-alt">
        <div className="container">
          <h2 className={styles.relatedTitle}>Other high-demand services</h2>
          <div className={styles.relatedGrid}>
            {otherServices.map(s => (
              <Link key={s.id} to={`/services/${s.slug}`} className={styles.relatedCard}>
                <span className={styles.relatedIcon}>{s.icon}</span>
                <div>
                  <h3>{s.shortTitle}</h3>
                  <p>{s.tagline}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
