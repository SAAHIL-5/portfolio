# Sahil Kumar · Full-stack developer

[Visit my portfolio](https://sahil-kumar-dev.vercel.app/) · [View my résumé](https://sahil-kumar-dev.vercel.app/Sahil_Kumar_Resume.pdf) · [LinkedIn](https://www.linkedin.com/in/sahil-kumar-1a1a5332b/)

I built this site to share my work across React interfaces, Node.js APIs and databases. Each project includes a short technical walkthrough, a live demo and a link to the code.

## Projects

| Project | What I built | Source |
| --- | --- | --- |
| [Team Task Manager](https://team-task-manager-nine-lyart.vercel.app/) | A shared workspace for assigning tasks, setting priorities and discussing work. I modeled workspace roles in PostgreSQL and used Redux Toolkit to keep task changes in sync across views. | [GitHub](https://github.com/SAAHIL-5/Team-Task-Manager) |
| [CraftIQ](https://craft-iq-delta.vercel.app/) | Six tools for writing, image editing and résumé reviews. The Express API tracks usage in PostgreSQL and checks subscription access through Clerk. | [GitHub](https://github.com/SAAHIL-5/AI-SAAS-APP) |
| [Konnect](https://konnect-silk.vercel.app/) | A social app with stories, posts and real-time messaging. I used MongoDB for social data and ImageKit for media delivery. | [GitHub](https://github.com/SAAHIL-5/Social-Media-App) |

## How the portfolio works

Next.js 16 exports the site as static files. React 19 and TypeScript handle the project views, theme switcher and zoomable résumé preview. Tailwind CSS and custom CSS adapt the layout to different screen sizes. Motion and GSAP ScrollTrigger handle transitions and respect reduced-motion preferences.

## Run locally

Use Node.js 22 or 24 and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The portfolio runs without API keys, a database or an environment file.

## Build and deploy

```sh
npm run typecheck
npm run build
```

The production build writes the static site to `out/`. The live site is hosted on Vercel. Use the Next.js preset with the repository root as the project directory.

## Update content

- Edit project details, skills and social links in [app/data.ts](app/data.ts).
- Update the introduction, experience and education in [app/page.tsx](app/page.tsx).
- Change the layout in [app/globals.css](app/globals.css) and the project illustrations in [app/art.css](app/art.css).
- Replace [the résumé PDF](public/Sahil_Kumar_Resume.pdf) and regenerate its one-page preview with Poppler before committing both files together.

```sh
pdftoppm -singlefile -scale-to 2100 -png public/Sahil_Kumar_Resume.pdf public/resume-preview
```
