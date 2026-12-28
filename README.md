# Kondapalle Akshaya — Portfolio

Modern dark-first obsidian-glass portfolio with geometric display typography (`Plus Jakarta Sans` + `Inter` + `JetBrains Mono`), electric indigo/cyan accents, interactive bento showcase, and a light mode toggle. Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**, optimized for zero-config deployment on **Vercel**.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

```bash
npm run lint
npm run build
npm run start
```

## Adding Final Resume PDFs

The dual-track resume menus in the header, hero, and footer are wired to these two static paths:

- `public/resumes/akshaya-genai-resume.pdf` — Generative AI & ML Resume
- `public/resumes/akshaya-data-analytics-resume.pdf` — Data Science & Analytics Resume

Drop the final PDFs into `public/resumes/` with those exact filenames (or update the `resumes` array in `src/data/portfolio.ts`). Commit and push so Vercel serves them automatically.

## Adding a Headshot (Optional)

The hero dossier card renders a clean typographic `KA` monogram emblem by default. To display a portrait photo instead:

1. Place the photo at `public/images/akshaya.jpg` (square or portrait crop recommended).
2. Open `src/data/portfolio.ts` and change:
   ```ts
   avatarUrl: "/images/akshaya.jpg",
   ```

## Updating Content

All copy, links, metrics, projects, skills, education, certifications, and leadership entries live in one typed file:

- `src/data/portfolio.ts`

Interactive SVG system schematics for all five projects live in:

- `src/components/ArchitectureDiagram.tsx`

## GitHub & Vercel Deployment

1. **Create an empty GitHub repository** (e.g., `akshaya-portfolio`).
2. **Attach the remote and push:**
   ```bash
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git branch -M main
   git push -u origin main
   ```
3. **Import in Vercel:**
   - Go to [vercel.com/new](https://vercel.com/new) and select your GitHub repository.
   - Keep the default Next.js build settings (`npm run build`, output `.next`).
   - Click **Deploy**. Every future push to `main` automatically rebuilds and publishes.
