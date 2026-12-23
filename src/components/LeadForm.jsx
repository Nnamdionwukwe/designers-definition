import { useState } from 'react'
import { CONTACT } from '../data/services'
import styles from './LeadForm.module.css'

export default function LeadForm({ serviceId = '', serviceTitle = 'a service', compact = false }) {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    // Simulate submission – replace with real endpoint later
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 900)
  }

  if (submitted) {
    return (
      <div className={styles.success}>
        <div className={styles.successIcon}>✓</div>
        <h3>Request received!</h3>
        <p>We’ll contact you shortly via WhatsApp or call. You can also reach us directly:</p>
        <div className={styles.successActions}>
          <a href={`https://wa.me/${CONTACT.whatsapp}`} className="btn btn-whatsapp" target="_blank" rel="noopener">
            WhatsApp us now
          </a>
          <a href={`tel:${CONTACT.phone}`} className="btn btn-call">
            Call {CONTACT.phoneDisplay}
          </a>
        </div>
      </div>
    )
  }

  return (
    <form className={`${styles.form} ${compact ? styles.compact : ''}`} onSubmit={handleSubmit}>
      <h3 className={styles.formTitle}>
        {compact ? 'Quick request' : `Get help with ${serviceTitle}`}
      </h3>
      <p className={styles.formSub}>We’ll match you with relevant providers or respond directly.</p>

      <div className={styles.row}>
        <div className="form-group">
          <label htmlFor="name">Your name *</label>
          <input id="name" name="name" required placeholder="Full name" />
        </div>
        <div className="form-group">
          <label htmlFor="phone">WhatsApp / Phone *</label>
          <input id="phone" name="phone" type="tel" required placeholder="+234..." />
        </div>
      </div>

      {!compact && (
        <div className="form-group">
          <label htmlFor="area">Preferred area in Abuja</label>
          <input id="area" name="area" placeholder="e.g. Apo, Lugbe, Wuse 2, Kubwa" />
        </div>
      )}

      <div className="form-group">
        <label htmlFor="details">What do you need? *</label>
        <textarea 
          id="details" 
          name="details" 
          required 
          rows={compact ? 3 : 4}
          placeholder="Budget, timeline, specific requirements..."
        />
      </div>

      <input type="hidden" name="service" value={serviceId} />

      <button type="submit" className="btn btn-primary btn-block btn-lg" disabled={loading}>
        {loading ? 'Sending...' : 'Submit request'}
      </button>

      <p className={styles.privacy}>
        By submitting you agree to be contacted about this request. We respect your privacy.
      </p>
    </form>
  )
}
