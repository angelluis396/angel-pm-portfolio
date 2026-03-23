import styles from './Hero.module.css'

// To use your photo, import it and pass as the `photo` prop:
// import myPhoto from '../assets/your-photo.jpg'
// <Hero photo={myPhoto} />

export default function Hero({ photo }) {
  return (
    <div className={`${styles.hero} fade-up`}>
      <div className={styles.left}>
        <h1 className={styles.name}>
          Technical<br /><em>Product</em><br />Manager
        </h1>
        <div className={styles.role}>Bridging engineering &amp; product</div>
        <p className={styles.bio}>
          I bring a technical foundation to every product decision while keeping the user front and center. 
          I speak both engineer and stakeholder fluently.
        </p>
      </div>

      <div className={styles.avatar}>
        {photo ? (
          <img src={photo} alt="Profile photo" />
        ) : (
          <div className={styles.avatarPh}>
            <svg width="46" height="46" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.1">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
            </svg>
            <span>Your photo</span>
          </div>
        )}
      </div>
    </div>
  )
}
