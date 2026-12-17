# [Nerve Lab Website](https://kj-jin.github.io/nerve-lab-website/)

Website for the Nerve Lab (Liu Lab), University of Washington. Plain HTML/CSS/JavaScript built with [Vite](https://vite.dev). No framework.

## Quick start

```bash
npm ci
npm run dev       # local dev server with live reload
npm run build     # production build → dist/
npm run preview   # serve the dist/ build locally
```

Use Node.js 24 for local development. The build generates 11 real directory pages (for example `research/basic-science/index.html`). No web-server rewriting is required. Old homepage hash links redirect to the corresponding new page.

## Editing and publishing

The `main` branch stores the editable source, not generated bundles. The normal workflow is:

1. Edit content in `src/content/`, or add images under `images/`.
2. Run `npm run build` to catch build errors locally.
3. Commit and push the source changes to `main`.
4. GitHub Actions builds `dist/` and publishes it to GitHub Pages automatically.

The generated `dist/` directory is intentionally ignored and should not be committed. The deployment workflow lives at `.github/workflows/deploy-pages.yml`.

Use `npm run dev` for editing and `npm run preview` to check the built site. The generated `dist/` folder can be served from any static server; the unbuilt HTML is only a shared template.

## Publish to the official UW server

Authorized publishers with a personal UW NetID and access to the shared
`uwnerve` account can use the Mac shortcut or run:

```bash
git pull --ff-only
npm run deploy -- YOUR_PERSONAL_UW_NETID
```

The publisher requires a clean main branch, tests and builds first, and uses the
personal NetID's normal SSH/Duo authentication followed by UW's `actas - uwnerve`
command. It stages the public files through a single authenticated Ovid connection,
backs up replaced originals outside the web root, and checks the public HTML
and sitemap after publishing. It never deletes unrelated server files or stores
passwords. If the known Ovid prompt changes, it offers manual commands. No
shared-account password is needed. The public-site checks can report a failure
if UW serves a cached or modified response; inspect the error before trying again.

## Where things live

```
index.html                  Page shell: <head>, header + navigation, footer
images/                     All images (copied as-is into the build)
public/                     Search files copied directly into the build
src/
  main.js                   Entry point: navigation, gallery interactions, analytics, legacy redirects
  render-pages.js           Route-to-template mapping
  render-document.js        Generates complete HTML and sitemap
  content/                  ✏️  ALL site text, lists and image paths — one file per page
    home.js
    research.js             Research overview page
    research-clinical.js    Clinical Trials studies + collaborators
    research-basic.js       Basic Science studies + collaborators
    research-translational.js
    team.js                 PI, group photo, lab members
    publications.js
    news.js
    contact.js
  pages/                    HTML templates, one per page (research-area.js is shared by the 3 research areas)
  components/               Reusable template pieces (page banner, study card, member grid, …)
  lib/
    html.js                 html`` template helper (auto-escapes text)
    routes.js               Canonical paths, metadata and legacy redirects
    nav.js                  Mobile menu and Research dropdown
  styles/
    main.css                Imports everything below, in order
    tokens.css              Colors, fonts, logo size, hero image settings
    base.css · layout.css · typography.css
    components/             Styles for header, nav, footer, banner, cards, …
    pages/                  Page-specific styles
```

To change **words**, edit `src/content/`. To change **structure**, edit `src/pages/` or `src/components/`. To change **looks**, edit `src/styles/`. Each CSS file matches the template of the same name.

## Common edits

**Add a team member.** Put the photo in `images/team/`. Then add an entry to a group in `src/content/team.js`:

```js
{ name: 'Jane Doe, PhD', role: 'Postdoctoral Fellow', bio: 'Short biography.', photo: 'images/team/jane-doe.jpg' },
```

If you leave out `photo`, the card shows the person's initials. A group with no members is hidden.

**Add a publication or news item.** Add an object at the top of the list in `src/content/publications.js` or `src/content/news.js`.

**Add a study.** Add an object to `studies` in the matching `src/content/research-*.js` file. The available fields are listed at the top of `research-clinical.js`. Studies are numbered automatically. Without an `image`, a generated illustration is drawn instead (`art: 'axon' | 'nmj' | 'vascular'`).

**Long text with paragraphs.** Any description or bio can be a list of strings, one per paragraph:

```js
description: ['First paragraph.', 'Second paragraph.'],
```

**Images.** Reference files in `images/` as `'images/…'`, with no leading slash. Paths are relative to the site root; the build adjusts them for nested pages.

**Colors, logo size, hero image focus.** Edit `src/styles/tokens.css`.

**Add a page.** Create a content file and a template in `src/pages/`, then add its path and metadata in `src/lib/routes.js` and its template in `src/render-pages.js`. Add a nav link in `index.html` with `href="./your-page/"` and `data-page="your-page"`. Regenerate `public/sitemap.xml` using the shared sitemap renderer.

## Google search indexing

The canonical site is https://depts.washington.edu/uwnerve/. Both deployments share the canonical metadata; the GitHub site remains a preview. The build prerenders all 11 pages for crawlers, each with its own title, description, canonical URL and sitemap entry. Google Analytics records the actual canonical page URLs. Submit https://depts.washington.edu/uwnerve/sitemap.xml through a URL-prefix Search Console property for https://depts.washington.edu/uwnerve/ after verifying ownership. The project-level robots.txt is copied to dist, but robots directives are only authoritative at the hostname root, which is managed by UW IT. Do not change the whole UW domain's robots configuration.
