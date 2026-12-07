# Portfolio project guidance

## App structure

- This is a React + Vite portfolio using React Router.
- Keep the main pages as separate routes: `/`, `/about`, `/projects`, and `/contact`.
- Shared navigation, footer, pages, and Tailwind utility classes live in `src/App.jsx`.
- Tailwind CSS v4 is configured through the Vite plugin. Keep shared design tokens and global base styles in `src/index.css`; use Tailwind utilities in JSX instead of adding component CSS files.
- The mobile navigation uses an accessible SVG menu toggle and collapsible links.
- Keep project and skills content in `src/data/portfolio.json`. This is a static site: edit the JSON and redeploy to publish content updates; do not add a database.
- Preserve the clean editorial, monochrome visual style and responsive layouts.

## Maintaining project context

- Treat this file as durable project memory for future implementation work, owner corrections, and agreed design decisions.
- Update it when project structure, implementation conventions, or confirmed portfolio details change. Keep the current state accurate, remove superseded guidance, and do not record speculative tasks.

## Owner and public profile

- Name: Toe Thiha Kyaw
- Role: Full Stack Developer
- Email: toeethihakyaw@gmail.com
- Phone: 09777910521
- GitHub: https://github.com/t-web-ai

These contact details are intentionally displayed on the public portfolio. Confirm with the owner before changing them.

## Portfolio projects

- **Social Media Web App:** A social platform for posts, likes, and comments. The frontend uses React and TypeScript; the backend uses Node.js, Express, Prisma, and MySQL. The frontend and backend repositories and deployed frontend are linked from the Projects page.
- **Mobi Mart:** Internship project for searching and buying phones. The owner identifies Laravel as part of the project. Related public resources include the Laravel repository, storefront repository and demo, and admin dashboard demo; keep their labels distinct.
- **GMP POS System:** Frontend-focused work integrating APIs with React. No public project URL has been confirmed.
- **MVS Local:** Maintained and improved the UI of a local visa-service website, including updates such as MAI airline support. No public project URL has been confirmed.
- **Mail System:** Primarily built the mail dashboard frontend with Next.js and contributed to some backend APIs. Technologies provided by the owner: Next.js, Node.js, BullMQ, IMAPFlow, Redis, and Mongoose. No public project URL has been confirmed.

Do not invent additional project links, employment history, dates, metrics, or technologies. Only add public links after verifying that they belong to the owner and match the project.

## Checks

- Run `npm run lint` for linting.
- Run `npm run build` to verify the production build.
