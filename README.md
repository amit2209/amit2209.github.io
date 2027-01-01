# amit2209.github.io

Personal website and engineering blog for **Amit Verma** — Lead Software Engineer.

Live site: [https://amit2209.github.io/](https://amit2209.github.io/)

Built with [Astro](https://astro.build) (static Markdown/MDX, Shiki syntax highlighting, RSS) and deployed to GitHub Pages via Actions.

## One-time GitHub Pages setup

1. Open the repository on GitHub → **Settings** → **Pages**.
2. Under **Build and deployment** → **Source**, choose **GitHub Actions** (not “Deploy from a branch”).
3. Push to `main` (or run the **Deploy to GitHub Pages** workflow manually). The workflow in `.github/workflows/deploy.yml` builds the site and publishes the `dist/` artifact.

After the first successful run, the site is available at `https://amit2209.github.io/`.

## Local development

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production build → dist/
npm run preview  # preview the production build
```

Requires Node.js 22+.

## Site map

| Route | Purpose |
| --- | --- |
| `/` | Home — intro, highlights, quick links |
| `/resume` | Full resume (print / save PDF) |
| `/blog` | Blog index with category filters |
| `/blog/<slug>/` | Individual posts |
| `/work-with-me` | Advisory and design / code reviews |
| `/rss.xml` | RSS feed of published posts |

### Blog tracks

- **Surviving the AI Era** (`category: ai-era`) — grounded essays helping engineers navigate anxiety in the AI era; what endures when code becomes cheap
- **Golang Niche Findings** (`category: golang`) — Go internals, concurrency, packages, control-plane engineering
- **Modern Ways of Working** (`category: modern-ways`) — plain-English guides to practical AI workflows: skills, agent loops, harnesses, and habits that outlive the next model

Filter on the blog page with `/blog/?category=ai-era`, `/blog/?category=golang`, or `/blog/?category=modern-ways` (client-side filters work on the static GitHub Pages build). Legacy `?category=abductions` still resolves to the AI Era track.

### Email subscribe (Buttondown)

Blog posts and `/blog/` include a Buttondown embed via `SubscribeBox`. The newsletter handle is set as `BUTTONDOWN_USERNAME` in `src/data/site.ts` (currently `amit2209`). Change that constant if the Buttondown username differs.

## Adding a blog post

1. **Copy a draft template** from `src/content/drafts/` into `src/content/blog/`:

   ```bash
   cp src/content/drafts/example-golang-niche-finding.md \
      src/content/blog/sync-pool-gc-pressure.md
   ```

2. **Edit frontmatter** (required fields):

   ```yaml
   ---
   title: "Your post title"
   description: "One-sentence summary for listings and RSS."
   pubDate: 2026-03-01
   category: golang          # or: ai-era | modern-ways
   tags: [concurrency, runtime]
   draft: false              # must be false (or omitted) to publish
   heroImage: /images/blog/sync-pool-gc-pressure/hero.png   # optional
   heroImageAlt: "Short caption for the hero image"         # optional
   canonicalUrl: https://medium.com/@you/post-slug          # optional (Medium / original)
   ---
   ```

3. **Write the body** in Markdown or MDX. Fenced code blocks get Shiki highlighting:

   ````markdown
   ```go
   package main

   func main() { println("hello") }
   ```
   ````

4. **Add images** under `public/images/blog/<slug>/` and reference them with a root-absolute path:

   ```markdown
   ![Architecture sketch](/images/blog/sync-pool-gc-pressure/diagram.png)

   *Figure: request path through the QoS worker pool.*
   ```

   Hero images can also be set via `heroImage` / `heroImageAlt` in frontmatter (files still live in `public/`).

5. **Commit and push to `main`**. Actions builds and deploys. Drafts with `draft: true` (or files left in `src/content/drafts/`) are **not** published, listed, or included in RSS.

### Frontmatter reference

| Field | Type | Notes |
| --- | --- | --- |
| `title` | string | Required |
| `description` | string | Required — used in cards, meta, RSS |
| `pubDate` | date | Required |
| `updatedDate` | date | Optional |
| `category` | `ai-era` \| `golang` \| `modern-ways` | Required — primary track |
| `tags` | string[] | Optional |
| `draft` | boolean | Default `false`; `true` excludes from site |
| `heroImage` | string | Optional path under `public/` |
| `heroImageAlt` | string | Optional |
| `canonicalUrl` | URL string | Optional original URL (shown as Medium attribution) |

Schema: `src/content.config.ts`.

## Privacy

The public resume and contact sections intentionally **omit** a personal phone number. Contact via email or the linked profiles.

## Resume source

Career content is mirrored from the resume source of truth used for this site build (`Amit_Verma_Resume_9plus`). Update `src/data/resume.ts` when the resume changes.
