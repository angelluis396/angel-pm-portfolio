# Portfolio — React + Vite

Dark-themed personal portfolio built with React and Vite. CSS Modules for scoped styles, no UI library dependencies.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:5173

## Build for production

```bash
npm run build    # outputs to /dist
npm run preview  # preview the production build locally
```

## Project structure

```
src/
├── main.jsx                  # Entry point
├── App.jsx                   # Root — assembles all sections
├── styles/
│   └── global.css            # CSS variables, body, layout, animations
├── hooks/
│   └── useTheme.js           # Dark / light toggle logic
├── data/
│   └── projects.js           # All project content — edit here
├── assets/                   # Add your photos and screenshots here
└── components/
    ├── Nav.jsx / .module.css
    ├── Hero.jsx / .module.css
    ├── Projects.jsx / .module.css
    ├── About.jsx / .module.css
    ├── Skills.jsx / .module.css
    └── Contact.jsx / .module.css
```

## Personalising

### Profile photo
1. Drop your photo into `src/assets/`
2. In `App.jsx`, uncomment the import and pass it to `<Hero>`:
```jsx
import myPhoto from './assets/your-photo.jpg'
// ...
<Hero photo={myPhoto} />
```

### Project screenshots
1. Drop screenshots into `src/assets/`
2. In `src/data/projects.js`, import and set the `image` field:
```js
import platformImg from '../assets/platform-migration.png'
// then in the project object:
image: platformImg,
```

### Project content
Edit `src/data/projects.js` — all 6 projects live there.

### About text
Edit the paragraphs directly in `src/components/About.jsx`.

### Skills
Edit the `skillGroups` array in `src/components/Skills.jsx`.

### Contact links
Update the `href` values and display text in `src/components/Contact.jsx`.

### Nav logo & hero title
- Logo: edit `T.P.M.` in `src/components/Nav.jsx`
- Title: edit the `<h1>` in `src/components/Hero.jsx`

### Colors / theme
All CSS variables are at the top of `src/styles/global.css`.

## Deploying

- **Netlify**: connect your GitHub repo — it auto-detects Vite. Build command: `npm run build`, publish directory: `dist`
- **Vercel**: connect repo at vercel.com — zero config needed for Vite
- **GitHub Pages**: run `npm run build` and push the `dist/` folder
