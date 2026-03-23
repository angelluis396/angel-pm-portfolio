// ─────────────────────────────────────────────────────────────
// HOW TO ADD CONTENT
//
// images: array of imported image paths, shown as a swipeable
//         gallery inside the modal.
//         e.g. import img1 from '../assets/pm-gym-1.png'
//              images: [img1, img2]
//
// caseStudy: structured object with four sections.
//   problem   — what situation/pain point triggered this work
//   users     — who the target users were
//   approach  — what you did and how you made decisions
//   outcome   — measurable results and impact
//   Set any section to null to hide it in the modal.
//
// fullCaseStudy: URL to a full write-up, doc, or Notion page.
// github / demo: external URLs, open in new tab from the modal.
// ─────────────────────────────────────────────────────────────

import PMGym1 from '../assets/pmgym/PMGym1.png'
import PMGym2 from '../assets/pmgym/PMGym2.png'
import PMGym3 from '../assets/pmgym/PMGym3.png'
import PMGym4 from '../assets/pmgym/PMGym4.png'
import PMGym5 from '../assets/pmgym/PMGym5.png'
import PMGym6 from '../assets/pmgym/PMGym6.png'
import PMGym7 from '../assets/pmgym/PMGym7.png'
import PMGym8 from '../assets/pmgym/PMGym8.png'
import PMGym9 from '../assets/pmgym/PMGym9.png'
import PMGym10 from '../assets/pmgym/PMGym10.png'
import PMGym11 from '../assets/pmgym/PMGym11.png'
import PMGym12 from '../assets/pmgym/PMGym12.png'
import PMGym13 from '../assets/pmgym/PMGym13.png'

import Brewly1 from '../assets/brewly/Brewly1.png'
import Brewly2 from '../assets/brewly/Brewly2.png'
import Brewly3 from '../assets/brewly/Brewly3.png'
import Brewly4 from '../assets/brewly/Brewly4.png'
import Brewly5 from '../assets/brewly/Brewly5.png'

import Quizyai1 from '../assets/quizyai/Quizyai1.png'
import Quizyai2 from '../assets/quizyai/Quizyai2.png'
import Quizyai3 from '../assets/quizyai/Quizyai3.png'
import Quizyai4 from '../assets/quizyai/Quizyai4.png'
import Quizyai5 from '../assets/quizyai/Quizyai5.png'

import Divideanddine from '../assets/divideanddine/Divideanddine.png'
import Spensy from '../assets/spensy/Spensy.png'


export const recentProjects = [
  {
    id: 1,
    title: 'PM Gym',
    year: '2026',
    description:
      'Conceptualized and launched an AI-powered product management training platform, giving aspiring PMs a structured way to sharpen interview skills, reinforce core concepts, and receive real-time AI feedback — bridging the gap between theory and hands-on practice.',
    dotColor: null,
    images: [PMGym1, PMGym2, PMGym3, PMGym4, PMGym5, PMGym6, PMGym7, PMGym8, PMGym9, PMGym10, PMGym11, PMGym12, PMGym13],
    fullCaseStudy: null,
    caseStudy: {
      problem:
        'Aspiring PMs had no structured, interactive way to practice PM skills. Resources like blog posts and YouTube videos were passive with no feedback loop. There was no equivalent of Replit for product managers, a place to actually practice, get graded, and track progress over time.',
      users:
        'Aspiring and early-career product managers preparing for interviews, career switchers entering the PM field, and junior PMs looking to sharpen fundamentals across roadmapping, product strategy, estimation, and behavioral questions.',
      approach:
        'I designed a full-stack web and mobile platform with eight distinct practice modes: Full PM Plan generation with AI grading, Focused Practice across six exercise types, Scenario Runs in eight categories, Interview Prep with FAANG and startup contexts, a Glossary Quiz, a PM Glossary, a Performance Summary, and a daily Practice Streak. I built the backend in Node.js/Express, the frontend in React + Vite, used Supabase for auth and data with Row Level Security, and integrated the Anthropic Claude API for all AI grading and feedback.',
      outcome:
        'Shipped a live full-stack product deployed on Vercel and Render. The platform covers the full PM skill surface in one place, from writing a product vision to practicing behavioral interviews with structured AI feedback and session history that users can track over time.',
    },
    // github: 'https://github.com/angelluis396/PM-Gym',
    demo: 'https://pm-gym-lyart.vercel.app',
  },
  {
    id: 2,
    title: 'Brewly',
    year: '2026',
    description:
      'Identified a gap in accessible, structured coffee guidance and built a full-stack mobile-first app covering 13 espresso drink recipes, 7 brew method guides, user favorites, dark/light mode, and unit toggling, all backed by Supabase auth and synced across devices.',
    dotColor: null,
    images: [Brewly1, Brewly2, Brewly3, Brewly4, Brewly5],
    fullCaseStudy: null,
    caseStudy: {
      problem:
        'Home baristas had no single, structured resource for espresso and brewing guidance. Information was fragmented across Reddit, YouTube, and online blogs. There was nothing that combined recipes, brew methods, and personalization in one clean, mobile experience.',
      users:
        'Home espresso enthusiasts from beginners setting up their first machine to intermediate baristas dialing in their technique, who want a fast reference they can pull up while brewing.',
      approach:
        'I built Brewly as a React + Vite app with Supabase handling authentication and user preferences. I included 13 espresso drink recipes with grouped variants, 7 brew method guides with step-by-step directions, recipe filtering by strength, method filtering by brew type, a favorites system synced across devices, a units toggle between ml and oz, and a dark/light mode. The entire experience was designed mobile-first with a sticky bottom nav bar.',
      outcome:
        'Shipped a live web app with a complete content library, personalization, and cross-device sync. Users get a polished, back-pocket barista reference that gives them the right recipe or method in seconds.',
    },
    // github: 'https://github.com/angelluis396/brewly',
    demo: 'https://brewly-gamma.vercel.app',
  },
  {
    id: 3,
    title: 'Quizy AI',
    year: '2025',
    description:
      'Defined and shipped an AI-driven quiz generator built on Next.js and the Claude API, with Google sign-in, a Prisma/PostgreSQL backend, and support for both multiple choice and open-ended questions on any topic.',
    dotColor: null,
    images: [Quizyai1, Quizyai2, Quizyai3, Quizyai4, Quizyai5],
    fullCaseStudy: null,
    caseStudy: {
      problem:
        'Creating quizzes manually is time-consuming and repetitive. Educators, students, and self-learners spend more time formatting questions than learning. Existing AI tools required heavy setup or subscriptions before generating anything useful — there was no zero-friction, sign-in-and-go solution.',
      users:
        'Students studying for exams, educators building quick assessments, and self-learners who want to immediately test their understanding of any topic without setting up accounts on bloated platforms.',
      approach:
        'I built Quizy AI on Next.js with TypeScript, using the ChatGPT API to generate questions on demand. I added Google OAuth sign-in so users have a persistent account without password friction, a Prisma ORM layer backed by PostgreSQL to store quiz history, and a clean UI with choice between multiple choice and open-ended formats. The core design principle was time-to-value: enter a topic, get a quiz, no configuration required.',
      outcome:
        'Shipped a live, authenticated quiz generator supporting any topic in both question formats. Users go from landing on the page to having a working quiz in under 10 seconds — and their history persists across sessions for review.',
    },
    // github: 'https://github.com/angelluis396/quizy-ai',
    demo: 'https://quizy-ai.vercel.app/',
  },
]

export const olderProjects = [
  {
    id: 4,
    title: 'Divide and Dine',
    year: '2025',
    description:
      'Scoped and delivered a lightweight bill-splitting utility that removes the mental math from settling restaurant tabs — allowing users to configure tip percentage and party size for instant, stress-free splitting.',
    dotColor: '#3E8A72',
    images: [Divideanddine],
    fullCaseStudy: null,
    caseStudy: {
      problem:
        'Splitting a restaurant bill is universally awkward. Mental math is error-prone, general-purpose calculators require too many steps, and most existing apps are bloated with features nobody needs at the table. There was a clear gap for a single-purpose, one-screen solution.',
      users:
        'Anyone dining out in a group — friends splitting dinner, colleagues at a work lunch, or families settling a shared tab — who needs a fast, reliable answer without downloading an app or signing up for anything.',
      approach:
        'I kept scope intentionally minimal: three inputs (bill total, tip percentage, number of guests), one output (per-person total). I built it in Next.js with a retro diner-themed UI that makes the experience feel fun rather than transactional. The entire interaction is single-screen with no navigation, no account, and no unnecessary steps. I also documented the development process in a published case study.',
      outcome:
        'Shipped a live, mobile-friendly bill splitter that works instantly with no setup. Friends and family praised its speed and ease. The project also produced a published case study linked directly from the GitHub README.',
    },
    // github: 'https://github.com/angelluis396/divide-and-dine',
    demo: 'https://divide-and-dine.netlify.app/',
  },
  {
    id: 5,
    title: 'Spensy Expense Tracker',
    year: '2022',
    description:
      'Built a shared daily expense tracker in Next.js designed for couples and partners to log, categorize, and keep track of spending together — without the complexity of full budgeting software.',
    dotColor: '#3E8A72',
    images: [Spensy],
    fullCaseStudy: null,
    caseStudy: {
      problem:
        'Couples and partners who want to track shared spending had no lightweight, purpose-built option. Full budgeting apps like Mint or YNAB require bank syncing and category setup, far too heavy for someone who just wants to log what they spent and on what.',
      users:
        'Couples and partners who want to stay on the same page about day-to-day spending without the overhead of a full personal finance platform — users who want to log fast and see a clear picture of where money went.',
      approach:
        'I built Spensy in Next.js focused on the core job-to-be-done: add an expense quickly, categorize it, and see a running total. I designed the data entry flow to require the fewest possible taps and kept the summary view simple — categories and totals, nothing more. The product was designed with a shared household context in mind from the start.',
      outcome:
        'Delivered a live expense tracker where users can log transactions, assign categories, and view spending breakdowns. The app gets out of the way and lets users focus on the habit of logging rather than configuring a system.',
    },
    // github: 'https://github.com/angelluis396/expense-tracker-nextjs',
    demo: 'https://spensy-expense-tracker.netlify.app/',
  },
  // {
  //   id: 6,
  //   title: 'Metallica Matching Game',
  //   year: '2021',
  //   description:
  //     'Designed and deployed a memory card matching game themed around Metallica, built on AWS infrastructure using CodePipeline and S3 — combining a fun user experience with a hands-on cloud deployment workflow.',
  //   dotColor: '#2A5C4A',
  //   images: [],
  //   fullCaseStudy: null,
  //   caseStudy: {
  //     problem:
  //       'This project served a dual purpose: build something fun and shareable while gaining real hands-on experience with AWS cloud infrastructure and CI/CD pipelines — skills that are hard to develop without a real deployment target.',
  //     users:
  //       'Metallica fans looking for a quick, entertaining game — and a personal project to demonstrate end-to-end cloud deployment skills.',
  //     approach:
  //       'I designed a classic memory card matching game with a Metallica theme, then used it as the vehicle to set up a full AWS deployment pipeline using CodePipeline for CI/CD and S3 for static hosting. The focus was as much on the infrastructure as the game itself.',
  //     outcome:
  //       'Successfully deployed a fully functional matching game via AWS CodePipeline to S3. The project demonstrated end-to-end cloud deployment skills and produced a shareable, working product in the process.',
  //   },
  //   github: 'https://github.com/angelluis396/codepipeline-s3-metallica-game',
  //   demo: 'https://github.com/angelluis396/codepipeline-s3-metallica-game',
  // },
]