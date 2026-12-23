import { Helmet } from 'react-helmet-async'
import { CONTACT } from '../data/services'
import styles from './Providers.module.css'

export default function Providers() {
  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you! Your listing request has been received. We will review and contact you shortly via WhatsApp.')
    e.target.reset()
  }

  return (
    <>
      <Helmet>
        <title>List Your Service | Abuja Service Hub – Reach People Actively Searching</title>
        <meta name="description" content="List your housing, solar, cleaning, logistics, education, healthcare or security service in Abuja. Appear in front of people searching where demand exceeds supply." />
      </Helmet>

      <section className={styles.hero}>
        <div className="container">
          <h1>List your service</h1>
          <p>Abuja has clear shortages in quality supply for several high-search categories. Get discovered by people who are already looking.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.grid}>
            <div className={styles.benefits}>
              <h2>Why list with us?</h2>
              <ul>
                <li>Appear in searches for high-demand services + specific districts</li>
                <li>Receive direct enquiries and quote requests</li>
                <li>Build reputation with real customer feedback</li>
                <li>Free basic listing to start</li>
                <li>Focus on categories where demand currently outruns supply</li>
              </ul>
              <div className={styles.contactNote}>
                <p>Prefer to talk first?</p>
                <a href={`https://wa.me/${CONTACT.whatsapp}`} className="btn btn-whatsapp" target="_blank" rel="noopener">WhatsApp us</a>
              </div>
            </div>

            <form className={styles.form} onSubmit={handleSubmit}>
              <h3>Provider registration</h3>
              <div className="form-group">
                <label>Business / Your name *</label>
                <input name="business" required />
              </div>
              <div className="form-group">
                <label>Primary service category *</label>
                <select name="category" required>
                  <option value="">Select category</option>
                  <option value="housing">Housing / Property</option>
                  <option value="solar">Solar & Energy</option>
                  <option value="cleaning">Professional Cleaning</option>
                  <option value="logistics">Logistics & Delivery</option>
                  <option value="education">Education & Training</option>
                  <option value="healthcare">Private Healthcare</option>
                  <option value="security">Security Services</option>
                </select>
              </div>
              <div className="form-group">
                <label>Areas you serve *</label>
                <input name="areas" required placeholder="Apo, Lugbe, Wuse, Kubwa..." />
              </div>
              <div className="form-group">
                <label>WhatsApp number *</label>
                <input name="phone" type="tel" required placeholder="+234..." />
              </div>
              <div className="form-group">
                <label>Short description of your service</label>
                <textarea name="desc" rows={4} placeholder="What makes you reliable? Years of experience, coverage, pricing approach..." />
              </div>
              <button type="submit" className="btn btn-primary btn-block btn-lg">Submit listing</button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
