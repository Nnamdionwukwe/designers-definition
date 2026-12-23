import { Helmet } from 'react-helmet-async'
import { CONTACT } from '../data/services'
import LeadForm from '../components/LeadForm'
import styles from './Contact.module.css'

export default function Contact() {
  return (
    <>
      <Helmet>
        <title>Contact Abuja Service Hub | Request a Provider or Ask a Question</title>
        <meta name="description" content="Contact Abuja Service Hub for housing, solar, cleaning, logistics, education, healthcare or security needs in Abuja. Call, WhatsApp or fill the form." />
      </Helmet>

      <section className={styles.hero}>
        <div className="container">
          <h1>Contact us</h1>
          <p>We’re here to help match you with the right providers or answer questions about high-demand services in Abuja.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.grid}>
            <div>
              <h2>Direct channels</h2>
              <div className={styles.channels}>
                <a href={`tel:${CONTACT.phone}`} className={styles.channel}>
                  <span className={styles.chIcon}>📞</span>
                  <div>
                    <strong>Call</strong>
                    <span>{CONTACT.phoneDisplay}</span>
                  </div>
                </a>
                <a href={`https://wa.me/${CONTACT.whatsapp}`} className={styles.channel} target="_blank" rel="noopener">
                  <span className={styles.chIcon}>💬</span>
                  <div>
                    <strong>WhatsApp</strong>
                    <span>Fastest response</span>
                  </div>
                </a>
                <a href={`mailto:${CONTACT.email}`} className={styles.channel}>
                  <span className={styles.chIcon}>✉️</span>
                  <div>
                    <strong>Email</strong>
                    <span>{CONTACT.email}</span>
                  </div>
                </a>
              </div>
            </div>
            <LeadForm serviceTitle="your request" />
          </div>
        </div>
      </section>
    </>
  )
}
