# Aayush Portfolio

A single-page, responsive portfolio for Aayush Phadke, a Computer Engineering diploma student. It presents four supplied projects, current areas of interest, and editable profile data without an API or database.

## Stack

- React 18 and JavaScript
- Vite 6
- CSS
- Lucide React icons

## Run locally

Use Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

Vite prints a local URL. To create and inspect a production build:

```sh
npm run build
npm run preview
```

## Update the content

Edit `src/data/profile.js`, `src/data/projects.js`, and `src/data/skills.js`. Add real project images under `public/images` when supplied, then update each project’s preview component or image reference with accurate alt text. Only add project technology, links, or achievements after confirming them.

## Structure

```text
src/
  components/  Navbar, Footer, SectionHeading, Button
  data/        Editable profile, project, and skill content
  sections/    Hero, About, Skills, Projects, Education, Achievements, Contact
  styles/      Theme variables and responsive global styles
  App.jsx
  main.jsx
vite.config.js
public/favicon.svg
```

## Deploy

Push the project to a GitHub repository, import it in Vercel, and use the default Vite settings: build command `npm run build`, output directory `dist`. Add a public domain only after reviewing the completed content and approving publication.
