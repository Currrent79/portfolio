# Saugat Sharma Paudel — Portfolio

A content-driven React + TypeScript portfolio for GitHub Pages. Public routes use hash-based navigation, which keeps repository paths and custom-domain hosting compatible.

## Local development

```sh
npm install
npm run dev
```

Build with `npm run build`. GitHub Actions deploys the `dist/` output to GitHub Pages when `main` changes.

## Content management

The Decap CMS is available at `/admin/` (source files live in `public/admin/`). It writes Markdown and YAML into `content/` and media into `public/uploads/`; the site imports collection Markdown at build time. The CMS provides an editorial workflow and publishes through commits/PRs to the repository.

GitHub Pages does not provide an OAuth server. CMS sign-in requires a GitHub OAuth bridge (`backend.base_url` in `public/admin/config.yml`) configured for repository `Currrent79/portfolio`, callback `/callback`, with its client secret held only by that service. The public CMS config intentionally contains a placeholder, never a secret. Set GitHub Pages source to **GitHub Actions** in repository Settings → Pages. To enable OAuth, configure the OAuth app and bridge with the callback URL it provides. No credentials are needed for local development or public site viewing.

## Collections

Projects, research topics, walkthroughs, certifications, skills, home lab, blog/notes, experience, achievements, and site profile settings have reusable CMS schemas. Collections start empty. Items include frontmatter and Markdown content, loaded at build time.

## Domain

`CNAME` is preserved as `saugatsharmapaudel.com.np`. DNS is not changed by this project.
