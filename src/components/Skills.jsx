import styles from './Skills.module.css'

const skillGroups = [
  {
    title: 'Product',
    items: [
      'Product Roadmapping',
      'Technical Scoping',
      'Feature Prioritization',
      'User Research',
      'Stakeholder Alignment',
      'Cross-functional Collaboration',
    ],
  },
  {
    title: 'Technical',
    items: [
      'SQL & Data Analysis',
      'REST APIs',
      'AWS',
      'Agile / Scrum',
    ],
  },
  {
    title: 'Tools',
    items: [
      'Jira & Confluence',
      'Figma',
      'Postman',
    ],
  },
  {
    title: 'Leadership',
    items: [
      'Executive Storytelling',
      'Team Leadership',
      'Analytical Problem Solving',
    ],
  },
]

export default function Skills() {
  return (
    <div className="section" id="skills">
      <div className="section-header">
        <span className="section-label">Skills</span>
        <div className="section-line" />
      </div>

      <div className={styles.grid}>
        {skillGroups.map(group => (
          <div key={group.title} className={styles.group}>
            <div className={styles.groupTitle}>{group.title}</div>
            <div className={styles.list}>
              {group.items.map(item => (
                <div key={item} className={styles.item}>{item}</div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}