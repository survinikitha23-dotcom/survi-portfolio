# Survi Nikitha Portfolio

A responsive personal portfolio presenting Survi Nikitha's skills, projects, resume, and contact options.

## Features

- Responsive single-page layout with section navigation and smooth scrolling.
- Skills and project cards with links to the corresponding GitHub repositories.
- Resume download as `Survi_Nikitha_Resume.pdf`.
- Contact form with required-field and email validation. Submitting opens a prefilled email draft in the visitor's email application; the site does not send or store messages.
- Reduced-motion support and accessible labels for images and controls.

## Technologies

- React and React DOM
- Vite
- React Icons
- CSS
- Oxlint

## Local setup

Requirements: Node.js 20.19+ or 22.12+ and npm.

```sh
npm install
npm run dev
```

Vite prints the local development URL in the terminal. To create and preview a production build:

```sh
npm run build
npm run preview
```

Run the linter with:

```sh
npm run lint
```

## Project structure

```text
public/
  favicon.svg
  resume.pdf
  images/                 Portfolio artwork and project screenshots
src/
  App.jsx                 Portfolio content and interactions
  App.css                 Layout, visual styling, and responsive rules
  index.css               Global styles
  main.jsx                React entry point
scripts/
  clean-production-assets.js
index.html                Page metadata and app mount point
vite.config.js            Vite configuration
```

Original PNG artwork and other unused public backups are retained in `public/` but omitted from `dist/` by the build cleanup script. The active hero and About artwork are the optimized WebP versions.

## Contact form and deployment

The contact form uses `mailto:` and depends on the visitor having an email application configured. No deployment URL is configured; project Live Demo links are intentionally omitted until working deployments are available.
