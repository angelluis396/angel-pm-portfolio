import styles from './Nav.module.css'

export default function Nav({ theme, onToggleTheme }) {
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>T.P.M.</div>
      <div className={styles.right}>
        <div className={styles.links}>
          <a href="#projects">Work</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
        <button className={styles.themeToggle} onClick={onToggleTheme}>
          <span>{theme === 'dark' ? '☀' : '☾'}</span>
          <span>{theme === 'dark' ? 'Light' : 'Dark'}</span>
        </button>
      </div>
    </nav>
  )
}
