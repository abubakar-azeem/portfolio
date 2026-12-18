# Abubakar | Software Engineer Portfolio

A one-page portfolio built with **React 19, TypeScript, Vite and Tailwind CSS v4**.
All content lives in `src/data/`. You never need to edit a component to update the site.

## Run it

```bash
npm install        # first time only
npm run dev        # local dev server at http://localhost:5173 (auto-reloads on save)
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build at http://localhost:4173
```

Deploy by uploading the `dist/` folder to any static host (Vercel, Netlify, GitHub Pages, Cloudflare Pages).
On Vercel or Netlify, choose the *Vite* preset: build command `npm run build`, output folder `dist`.

## Folder structure

```text
portfolio/
├── public/                      ← static files, served as-is
│   ├── images/
│   │   ├── profile.webp         ← your profile picture
│   │   ├── og-image.jpg         ← preview image for LinkedIn/WhatsApp/X shares (1200×630)
│   │   └── projects/            ← project screenshots go here
│   ├── resume/
│   │   └── resume.pdf           ← your resume
│   └── favicon.svg
│
├── src/
│   ├── data/                    ← ✏️  ALL CONTENT. Edit these files.
│   │   ├── personal.ts          name, intro, about, email, social links, resume path, SEO
│   │   ├── skills.ts            skill groups
│   │   ├── experience.ts        jobs and the products you worked on
│   │   ├── projects.ts          projects
│   │   ├── education.ts         education
│   │   ├── sections.ts          section titles and intros
│   │   └── navigation.ts        menu items and their order
│   │
│   ├── components/
│   │   ├── layout/              Navbar, Footer
│   │   ├── sections/            Hero, About, Skills, Experience, Projects, Education, Contact
│   │   └── ui/                  reusable pieces: Section, Button, Tag, ProjectCover, ApiCard, ContactForm…
│   ├── hooks/                   scroll reveal, active section, scrolled state
│   ├── lib/                     small helpers (asset paths, italic text, reveal delay)
│   ├── styles/globals.css       colours, fonts and global styles (design tokens)
│   ├── types/content.ts         the shape of every data file (with comments)
│   ├── App.tsx                  page order
│   └── main.tsx
├── index.html                   SEO tags (filled automatically from personal.ts)
└── vite.config.ts
```

## How to update content

> Paths in data files are **relative to `public/`**. Write `images/profile.webp`, not `/public/images/profile.webp`.

### Change your profile picture
1. Put the new photo in `public/images/`.
2. Either name it `profile.webp` (replacing the old one), **or** update `profileImage` in `src/data/personal.ts`:
   ```ts
   profileImage: 'images/my-new-photo.jpg',
   ```
A portrait crop (4:5, for example 800×1000) looks best. JPG, PNG and WebP all work.
To change the social share preview too, replace `public/images/og-image.jpg` (1200×630).

### Replace your resume
Overwrite `public/resume/resume.pdf` with the new file, keeping the same name. That's all.
To use a different file name, change `resume` in `personal.ts`. `resumeFileName` sets the name visitors get when they download it.

### Add a new project
Open `src/data/projects.ts`, copy an existing `{ ... }` block and edit it:
```ts
{
  name: 'My New API',
  category: 'Backend',
  date: 'Jan 2027',
  description: 'What it is and why it exists.',
  features: ['Feature one', 'Feature two'],
  stack: ['FastAPI', 'PostgreSQL', 'Docker'],
  flow: ['Client', 'FastAPI', 'PostgreSQL'],              // drawn on the cover when there's no image
  image: 'images/projects/my-new-api.webp',               // optional screenshot (16:10 works best)
  repo: 'https://github.com/abubakar-azeem/my-new-api',   // optional: button shows only if set
  demo: 'https://my-new-api.example.com',                 // optional
  featured: true,                                         // large card; leave out for the compact list
},
```
The order in the file is the order on the page.

### Update your experience
Edit `src/data/experience.ts`. Each entry is a company. Under `products` list each product or project you worked on there,
with its `summary`, `responsibilities` and `technologies`. Put the newest job first.

### Update your skills
Edit `src/data/skills.ts`. Add or remove strings in a group's `skills` list, or add a whole new
`{ title, description, skills }` group. The grid adjusts automatically.

### Change contact and social links
Everything is in `src/data/personal.ts`:
- `email`: used in the hero, contact section, contact form and SEO data.
- `phone`: leave `''` to keep it off the site.
- `socials`: GitHub, LinkedIn and so on. Supported `platform` values: `github`, `linkedin`, `x`, `email`, `website`.
  Add one and it appears in the hero, mobile menu, contact section and SEO data.

### Other things you can change
- **Hero text**: `headline` and `intro` in `personal.ts`. Wrap a word in `*asterisks*` to set it in italic gold.
- **About text and the facts grid**: `about` and `facts` in `personal.ts`.
- **Section titles**: `src/data/sections.ts`.
- **Menu order and section numbers**: `src/data/navigation.ts`. Numbers follow this order.
- **Colours and fonts**: top of `src/styles/globals.css`. Light theme values are under `:root`, dark under `:root.dark`. Each colour has one documented role.
- **Dark/light mode**: the toggle in the navbar. The first visit follows the visitor's system setting; after that their choice is remembered.

### Contact form
Messages go **straight to your inbox** through [FormSubmit](https://formsubmit.co), a free service that needs no account or backend.
The endpoint is set in `personal.ts`:
```ts
contactFormEndpoint: 'https://formsubmit.co/ajax/abubakarazeem32@gmail.com',
```
**One-time activation:** the first message anyone sends triggers an *"Activate Form"* email from FormSubmit to that address.
Click the link in it. Until then, messages are not delivered. Check your spam folder if you don't see it.

After activation, FormSubmit gives you a random alias. Put it in the URL in place of your email so bots can't read your address:
`https://formsubmit.co/ajax/<your-alias>`.

Each email shows the sender's name, email and message. Pressing *Reply* answers the visitor directly.
To use Formspree instead, paste your `https://formspree.io/f/xxxx` URL. Set `''` to fall back to opening the visitor's email app.

### SEO
The title, description, social preview and structured data (`Person` schema) in `index.html` are generated from `personal.ts`.
Once you have a domain, set `seo.siteUrl` (for example `'https://abubakar.dev'`). This adds a canonical URL and absolute share-image URLs.
