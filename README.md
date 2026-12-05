# V Gayathri Bijoy — Developer Portfolio

A modern, responsive developer portfolio built with **React**, **Vite**, and **Tailwind CSS**.

## Quick Start

```bash
npm install
npm run dev
```

## How to Customize

### 1. Edit Personal Information, Education, Experience & Achievements
All portfolio text, placeholders, skills, education, experience, achievements, and contact links live in:

- `src/data/portfolioData.js`

Look for `[Placeholder: ...]` values and replace them with your verified details.

### 2. Add or Update Projects
Edit the `projects` array in `src/data/portfolioData.js`. Each project supports:
- `title`, `status` (`"Completed"` or `"In Progress"`), `category`
- `image` (SVG or PNG/WebP inside `public/images/projects/`)
- `description`, `techStack`
- `githubUrl`, `liveDemoUrl`, and `showLiveDemo`

### 3. Enable the Download Resume Button
Place your resume PDF inside the `public/` folder with the filename:

```text
public/resume.pdf
```

Once placed there, every **Download Resume** button on the site automatically downloads it as `V_Gayathri_Bijoy_Resume.pdf`.

### 4. Build & Deploy

Create a production build:

```bash
npm run build
```

Deploy the generated `dist/` folder (or connect your Git repository) to **Vercel**, **Netlify**, or **Cloudflare Pages** (build command: `npm run build`, output directory: `dist`).
