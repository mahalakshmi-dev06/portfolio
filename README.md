# Mahalakshmi D — Portfolio

Personal portfolio built with React 19 + Vite, Tailwind CSS, and Framer Motion.

## Run locally

npm install
npm run dev

## Before deploying

1. Add your photo at `src/assets/images/profile.jpg`
2. Add your resume PDF at `src/assets/resume/Mahalakshmi_Resume.pdf`
3. Edit content in `src/data/portfolioData.js`

## Deploy to GitHub Pages

npm install -D gh-pages
Add to package.json scripts: "deploy": "gh-pages -d dist"
npm run build
npm run deploy
