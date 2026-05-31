# Ximian Meng Portfolio

A modern personal portfolio website built with Next.js and Tailwind CSS.

## Features

- Responsive single-page layout
- Class-based dark mode toggle
- Static export for GitHub Pages
- GitHub Actions deployment workflow

## Local development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Build for production

```bash
npm run build
```

The static site will be generated in `out/`.

## GitHub Pages deployment

1. Push this project to a GitHub repository.
2. In GitHub, open `Settings` -> `Pages`.
3. Set the source to `GitHub Actions`.
4. Push to `main` or run the `Deploy Portfolio` workflow manually.

The `next.config.mjs` file automatically uses the repository name as the base path for project Pages sites. If your repository is named `username.github.io`, it keeps the site at the root path instead.

## Personalization

Update the content in `src/app/page.jsx`, especially the contact links, before publishing.
