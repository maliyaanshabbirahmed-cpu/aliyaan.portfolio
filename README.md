# Aliyaan Portfolio

A responsive, descriptive portfolio built with **React + TypeScript + Vite + CSS**.

## What is included

- Name-led hero section; no portrait or profile photo.
- Neon purple/blue visual direction inspired by the supplied reference.
- Clickable nested Skills Explorer: category → subcategory → topic descriptions.
- About section and Learning Journey.
- No projects gallery, fake reach statistics, popularity rankings, or skill-percentage claims.
- Mobile navigation and responsive layout.

## Run locally

Install Node.js (LTS), then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

To create a production build:

```bash
npm run build
```

The deployable static site is generated in `dist/`.

## Recommended deployment: Vercel

1. Upload this complete project folder to a GitHub repository.
2. Sign in to Vercel with GitHub and import the repository.
3. Keep the framework preset as **Vite** (or select Vite).
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

For Netlify, import the same GitHub repository, use build command `npm run build`, and publish directory `dist`.

## Can this React project be deployed directly on Streamlit Community Cloud?

No. Streamlit Community Cloud expects a Python Streamlit entry-point file (normally `app.py`). This project is a frontend application built by Vite and does not contain a Streamlit Python app. Do not select `src/App.tsx` as a Streamlit main file.

If Streamlit hosting is a strict requirement, the interface should be implemented as a Python Streamlit app (using Streamlit widgets and custom HTML/CSS where appropriate). That is a separate implementation, not a direct deployment of this React project. For this React build, use Vercel or Netlify instead.

## Content to review before publishing

- The skills and learning-stage labels are an editable starting point. Remove or change any topic that does not accurately describe your current knowledge.
- The Contact section is intentionally a placeholder. Add a professional email or contact link before publishing.
- The page currently uses a Google Fonts import; if you prefer no external font request, remove the `@import` line at the top of `src/styles.css`.

## Main files

- `src/App.tsx` — content and interactive skill hierarchy.
- `src/styles.css` — complete visual design and responsive styling.
- `index.html` — page title and metadata.
- `package.json` — dependencies and scripts.
