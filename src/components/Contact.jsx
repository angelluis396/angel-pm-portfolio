import styles from './Contact.module.css'
// Email obfuscation — split and reversed in the DOM, flipped back with CSS.
// Crawlers see reversed gibberish. Users see the real address.
// Replace with your real email parts (no @ or . needed).
const EMAIL_USER = 'angeldevski'
const EMAIL_DOMAIN = 'gmail'
const EMAIL_TLD = 'com'

function handleEmail(e) {
  e.preventDefault()
  window.location.href = `mailto:${EMAIL_USER}@${EMAIL_DOMAIN}.${EMAIL_TLD}`
}

export default function Contact() {
  const reversed = `${EMAIL_TLD}.${EMAIL_DOMAIN}@${EMAIL_USER}`.split('').reverse().join('')

  return (
    <div className="section" id="contact">
      <div className="section-header">
        <span className="section-label">Contact</span>
        <div className="section-line" />
      </div>

      <div className={styles.inner}>
        <div className={styles.left}>
          <h3>Let's build something meaningful!</h3>
          {/* <p>Open to full-time roles and select advisory work.</p> */}
        </div>
        <div className={styles.links}>
          <a href="#contact" onClick={handleEmail} className={styles.link}>
            <span>Reach out</span>/angelsEmail
          </a>
          <a href="https://linkedin.com/in/angel-alicea-iii" className={styles.link} target="_blank" rel="noreferrer">
            <span>LinkedIn</span>/angelsLinkedin
          </a>
          <a href="https://github.com/angelluis396" className={styles.link} target="_blank" rel="noreferrer">
            <span>GitHub</span>/angelsGithub
          </a>
        </div>
      </div>
    </div>
  )
}