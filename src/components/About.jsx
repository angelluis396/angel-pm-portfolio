import { useState } from 'react'
import styles from './About.module.css'

export default function About() {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="section" id="about">
      <div className="section-header">
        <span className="section-label">About</span>
        <div className="section-line" />
      </div>

      <div className={styles.body}>
        <div className={styles.short}>
          <p>
            I'm a Product Manager with a technical foundation and a passion for creating products that actually move the needle. Building my foundation in code 
            before making my move into product has given me the rare ability to bridge the gap between engineering and business, translating complexity into 
            clarity and ideas into impact. 
          </p>
          <p>
            I thrive in collaborative environments where curiosity is valued, problems are worth solving, and the work speaks for itself.
          </p>
        </div>

        {expanded && (
          <div className={styles.full}>
            <p>
              I like to say my journey in tech started early, customizing Myspace layouts with HTML and CSS just to show a little more personality. 
              But in all seriousness, it really began in college after taking a computer science course where I built my first JavaScript application. 
              That class opened my mind to a world of possibilities, and I haven't looked back since.
            </p>
            <p>
              From there, I landed a part-time web developer role at my university, where I discovered a genuine passion for building web and app solutions 
              that solve real problems. That curiosity led me to an Engineering Apprenticeship, where I got hands-on exposure to the full software development 
              lifecycle. I partnered with senior engineers to scope, prioritize, and ship mobile-ready apps, owned user stories, and drove Agile ceremonies, 
              all while deepening the foundation I'd been building since that first CS class.
            </p>
            <p>
              When COVID brought the world to a halt, I used the time intentionally, taking on technical product consulting work to help small businesses 
              strengthen their web presence and continuing to sharpen my skills. When things opened back up, I entered a hackathon where I was grouped with 
              five tech professionals of varying experience levels. I stepped into the product manager and Agile lead role, quickly assessed our team's strengths, 
              and mapped out a roadmap to get us across the finish line. The results spoke for themselves, as more than half our team, myself included, received offers 
              to join an Emerging Technology Professionals program.
            </p>
            <p>
              That's where the journey really accelerated. Over the course of the program, I got hands-on with the entire SDLC, from planning and leading cross-functional 
              meetings to refining stories, testing features, and shaping rollout strategy. After graduating, I joined a financial tools team where I contributed to products 
              I'm genuinely proud of, including Spending Summary, Cashflows API, Wealth Plan, and an Audiences and Insights Platform.
            </p>
            <p>
              Although my roots are technical, working alongside Product Managers and Scrum Masters made it clear where I belonged. Leading sprint reviews, backlog refinements, 
              and daily standups gave me the opportunity to collaborate across teams, translate complexity for stakeholders, and influence product direction. Product management 
              is where my technical background, communication skills, and love of problem-solving all come together, and it's the space where I do my best work.
            </p>
            <p>
              Outside of tech, I'm a family man who stays grounded by staying active, whether that's at the gym, exploring the outdoors, or picking up my guitar. Those 
              outlets keep my creativity sharp and remind me why building things that matter is worth the effort.
            </p>
          </div>
        )}

        <button
          className={`${styles.readMore} ${expanded ? styles.open : ''}`}
          onClick={() => setExpanded(e => !e)}
        >
          <span className={styles.arrow}>›</span>
          <span>{expanded ? 'Show less' : 'Read my full journey'}</span>
        </button>
      </div>
    </div>
  )
}
