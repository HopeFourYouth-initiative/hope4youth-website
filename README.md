# Hope4Youth Website — Version 2

The website for **Hope4Youth**, a youth-led nonprofit initiative. It is a static website
(no server or database), built with Next.js, TypeScript, Tailwind CSS, GSAP, and Motion.

---

## 1. Preview the site on your computer

You need **Node.js** (version 20 or newer). It is already installed on the computer this was built on.
On another computer, download the "LTS" version from <https://nodejs.org>.

Open a terminal in this folder and run:

```bash
npm install
```

(Only needed the first time, or after downloading the project fresh.)

```bash
npm run dev
```

Then open <http://localhost:3000> in your browser. The page updates automatically whenever you save a file.
Press `Ctrl + C` in the terminal to stop.

## 2. Build the production version

```bash
npm run build
```

This creates a folder called **`out/`** containing the finished website. That folder is what gets hosted.

To preview the finished build exactly as it will be hosted:

```bash
npm run preview
```

Then open <http://localhost:4173>.

---

## 3. Where to edit things

**You almost never need to touch the page layouts.** All text and links live in the `content/` folder:

| I want to change…                                   | Edit this file            |
| --------------------------------------------------- | ------------------------- |
| Email, Google Form links, social links, menu, logo  | `content/site.ts`         |
| Program names, descriptions, **statuses**           | `content/programs.ts`     |
| Team members, titles, bios, photos                  | `content/team.ts`         |
| The seven audience pages (schools, healthcare…)     | `content/audiences.ts`    |
| Mission/vision text, FAQs, impact goals & research | `content/pages.ts`        |
| Brand colors and fonts                              | `app/globals.css` (top) and `app/layout.tsx` |

Common tasks:

- **Logos** live in `public/images/logo/` (badge, icon, wordmark). The favicon files are
  `app/icon.png` and `app/apple-icon.png`; app icons are in `public/icons/`.
- **Team photos** live in `public/images/team/` (transparent cut-outs, `.webp`). Set a person's
  `photo` and `photoSize` in `content/team.ts`. The color-reveal effect is automatic.
- **Change a program status:** in `content/programs.ts`, change `status` to
  `"Launching Soon"`, `"Coming Soon"`, or `"Active"`. Every badge on the site updates.
- **Social links:** `socials` in `content/site.ts`.
- **The small "version2" label** in the footer corner: `SITE_VERSION` in `content/site.ts`
  (set it to `""` to hide it).
- **Website address** (used for social previews and the sitemap): set `NEXT_PUBLIC_SITE_URL`
  when building, or change the fallback in `content/site.ts`. The GitHub workflow sets it for you.

### Project layout

```
app/            Pages (one folder per page) + global styles
components/     Reusable building blocks (header, footer, buttons, animations)
components/home Homepage-only sections (hero, barriers, approach)
components/motion  Scroll and reveal animation helpers
content/        ALL editable text, links, team, programs  ← edit here
public/images/  Your images (logo, team photos, infographics)
```

---

## 4. Still needed from the team

- [ ] A **custom domain** (optional). Until then the site lives at `https://USERNAME.github.io/REPO-NAME/`.
- [ ] A **privacy policy** page, when available (the site does not link to one yet).
- [ ] **Partner logos** and **events** for the Impact and Get Involved pages (these sections are hidden until real content exists).

---

## 5. Publishing on GitHub Pages

Nothing has been published yet. The workflow `.github/workflows/deploy.yml` does everything.

1. Create a repository on GitHub and upload (push) this whole project folder to its `main` branch.
   The `.gitignore` file already leaves out `node_modules`, `out` and the large original image files.
2. In the repository: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Open the **Actions** tab. The **Deploy to GitHub Pages** workflow runs automatically on every push to
   `main` (or click **Run workflow** to run it by hand). When it turns green, the site is live at
   `https://USERNAME.github.io/REPO-NAME/`.

**About the "base path":** GitHub Pages serves project sites from a sub-folder named after the repository
(`/REPO-NAME`). The workflow works that out from the repository name at build time and sets `NEXT_PUBLIC_BASE_PATH`,
so every image, font, link and icon points to the right place. You don’t need to set anything.

**If you rename the repository**, the site moves to the new sub-folder, but the pages already published still point to
the old one (the site then looks unstyled, with broken images and links). Re-run the workflow after any rename:
**Actions → Deploy to GitHub Pages → Run workflow**. The workflow also refuses to publish a build that doesn’t match the address.

To test a sub-folder build on your own computer (example sub-folder `/hope4youth`), in PowerShell:

```powershell
$env:NEXT_PUBLIC_BASE_PATH="/hope4youth"; npm run build; npm run preview -- /hope4youth
```

Then open <http://localhost:4173/hope4youth/>. Open a new terminal before building normally again.

### Adding a custom domain later

1. In the repository: **Settings → Pages → Custom domain**, type the domain (for example `www.example.org`) and save.
   GitHub shows the DNS records to add at your domain registrar; tick **Enforce HTTPS** once it is ready.
2. Add a file called `CNAME` to the `public/` folder containing just the domain (one line), so it is kept on every deploy.
3. Push. The workflow then builds with no sub-folder and with the new address, so the sitemap, `robots.txt`
   and social previews use the real domain. (Search engines only read `robots.txt` at the root of a domain,
   so it takes full effect once a custom domain is set.)

### Other hosts

`netlify.toml` is also included, so the same project can be deployed on Netlify (import the project from GitHub,
or drag the `out` folder onto <https://app.netlify.com/drop>) with no base path.

---

## 6. Good to know

- **Google Forms** open in a new tab from buttons; all four links are defined once in `content/site.ts`.
- **Accessibility:** keyboard navigation, visible focus outlines, a "skip to content" link, and
  reduced-motion support (animations switch off for visitors who request it) are built in.
- **OneDrive tip:** this project folder is inside OneDrive. The `node_modules` folder contains
  thousands of small files, which can make OneDrive sync slowly. If that becomes a problem, move
  the project to a folder outside OneDrive (e.g. `C:\Projects\`) and run `npm install` again.
- No program is active yet. There is intentionally **no** enrollment, referral, or
  registration functionality anywhere on the site.
