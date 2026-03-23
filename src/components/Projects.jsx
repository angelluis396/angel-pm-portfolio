import { useState } from 'react'
import { recentProjects, olderProjects } from '../data/projects'
import ProjectModal from './ProjectModal'
import styles from './Projects.module.css'

function ImagePlaceholder() {
  return (
    <div className={styles.imgPh}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="1.4">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path d="M21 15l-5-5L5 21" />
      </svg>
      <span>Add screenshot</span>
    </div>
  )
}

function ProjectCard({ project, onOpen }) {
  return (
    <div className={styles.card} onClick={onOpen}>
      <div className={styles.image}>
        {project.images && project.images.length > 0
          ? <img src={project.images[0]} alt={project.title} />
          : <ImagePlaceholder />}
      </div>
      <div className={styles.top}>
        <div
          className={styles.dot}
          style={project.dotColor ? { background: project.dotColor } : {}}
        />
        <span className={styles.year}>{project.year}</span>
      </div>
      <div className={styles.title}>{project.title}</div>
      <div className={styles.desc}>{project.description}</div>

      <div className={styles.links}>
        <button
          className={styles.linkPill}
          onClick={e => { e.stopPropagation(); onOpen() }}
        >
          Case Study →
        </button>
        {/* {project.github
          ? <a href={project.github} target="_blank" rel="noreferrer" className={styles.linkPill} onClick={e => e.stopPropagation()}>GitHub ↗</a>
          : <span className={styles.linkPillEmpty}>GitHub</span>
        } */}
        {project.demo
          ? <a href={project.demo} target="_blank" rel="noreferrer" className={styles.linkPill} onClick={e => e.stopPropagation()}>Demo ↗</a>
          : <span className={styles.linkPillEmpty}>Demo</span>
        }
      </div>
    </div>
  )
}

export default function Projects() {
  const [active, setActive] = useState('recent')
  const [selectedProject, setSelectedProject] = useState(null)
  const projects = active === 'recent' ? recentProjects : olderProjects

  return (
    <div className="section" id="projects">
      <div className="section-header">
        <span className="section-label">Selected work</span>
        <div className="section-line" />
      </div>

      <div className={styles.tabs}>
        <button
          className={`${styles.tab} ${active === 'recent' ? styles.tabActive : ''}`}
          onClick={() => setActive('recent')}
        >
          Recent
        </button>
        <button
          className={`${styles.tab} ${active === 'older' ? styles.tabActive : ''}`}
          onClick={() => setActive('older')}
        >
          Earlier work
        </button>
      </div>

      <div className={styles.grid}>
        {projects.map(p => (
          <ProjectCard
            key={p.id}
            project={p}
            onOpen={() => setSelectedProject(p)}
          />
        ))}
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  )
}