import { useEffect, useState } from 'react'
import styles from './ProjectModal.module.css'

function ImageGallery({ images, title }) {
  const [current, setCurrent] = useState(0)
  const [touchStart, setTouchStart] = useState(null)

  const prev = () => setCurrent(i => (i - 1 + images.length) % images.length)
  const next = () => setCurrent(i => (i + 1) % images.length)

  const onTouchStart = e => setTouchStart(e.touches[0].clientX)
  const onTouchEnd = e => {
    if (touchStart === null) return
    const diff = touchStart - e.changedTouches[0].clientX
    if (Math.abs(diff) > 40) diff > 0 ? next() : prev()
    setTouchStart(null)
  }

  if (images.length === 0) {
    return (
      <div className={styles.galleryPh}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.2">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="M21 15l-5-5L5 21" />
        </svg>
        <span>Add screenshots to <code>projects.js</code> → images: []</span>
      </div>
    )
  }

  return (
    <div className={styles.gallery}>
      <div
        className={styles.galleryTrack}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        <img
          src={images[current]}
          alt={`${title} screenshot ${current + 1}`}
          className={styles.screenshot}
        />
      </div>

      {images.length > 1 && (
        <div className={styles.galleryControls}>
          <button className={styles.galleryBtn} onClick={prev}>←</button>
          <div className={styles.galleryDots}>
            {images.map((_, i) => (
              <button
                key={i}
                className={`${styles.dot2} ${i === current ? styles.dotActive : ''}`}
                onClick={() => setCurrent(i)}
              />
            ))}
          </div>
          <button className={styles.galleryBtn} onClick={next}>→</button>
        </div>
      )}
    </div>
  )
}

export default function ProjectModal({ project, onClose }) {

  useEffect(() => {
    const handler = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose])

  const cs = project.caseStudy

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={e => e.stopPropagation()}>

        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <div
              className={styles.dot}
              style={project.dotColor ? { background: project.dotColor } : {}}
            />
            <div>
              <div className={styles.title}>{project.title}</div>
              <div className={styles.year}>{project.year}</div>
            </div>
          </div>
          <button className={styles.close} onClick={onClose} aria-label="Close">✕</button>
        </div>

        {/* Scrollable body */}
        <div className={styles.body}>

          <ImageGallery images={project.images || []} title={project.title} />

          {cs && (
            <div className={styles.caseStudy}>
              {cs.problem && (
                <div className={styles.section}>
                  <div className={styles.sectionLabel}>Problem</div>
                  <p className={styles.sectionText}>{cs.problem}</p>
                </div>
              )}
              {cs.users && (
                <div className={styles.section}>
                  <div className={styles.sectionLabel}>Target users</div>
                  <p className={styles.sectionText}>{cs.users}</p>
                </div>
              )}
              {cs.approach && (
                <div className={styles.section}>
                  <div className={styles.sectionLabel}>Approach</div>
                  <p className={styles.sectionText}>{cs.approach}</p>
                </div>
              )}
              {cs.outcome && (
                <div className={styles.section}>
                  <div className={styles.sectionLabel}>Outcome</div>
                  <p className={styles.sectionText}>{cs.outcome}</p>
                </div>
              )}
            </div>
          )}

          <div className={styles.divider} />

          <div className={styles.footerLinks}>
            {project.fullCaseStudy && (
              <a href={project.fullCaseStudy} target="_blank" rel="noreferrer" className={styles.linkPillPrimary}>
                Full Case Study ↗
              </a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noreferrer" className={styles.linkPill}>GitHub ↗</a>
            )}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer" className={styles.linkPill}>Demo ↗</a>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}