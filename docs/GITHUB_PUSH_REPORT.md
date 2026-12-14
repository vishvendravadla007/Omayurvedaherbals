# GitHub Push Report — OM AYURVEDA HERBALS

**Date:** 2026-12-14
**Status:** ✅ Successful
**Repository:** https://github.com/vishvendravadla007/Omayurvedaherbals
**Latest update:** original source assets and project documentation archived under `website/docs/` (follow-up commit on `development`)

---

## 1. Project Inspection

| Item | Result |
|---|---|
| Workspace | `C:\Users\vishv\OneDrive\Desktop\omayuvervedaherbals` |
| Project root | `website\` (contains `package.json`, Next.js app) |
| Existing local Git repo | None — initialized during this operation |
| `package.json` | Verified: `om-ayurveda-herbals` v1.0.0, Next.js 16.5.1, React 19.3.1, TypeScript 5.9 |
| Pre-existing remote history | `main` and `testing` at `d3a531d` ("Initial commit", `LICENSE` only) |
| Existing local commits | None before this operation |
| Existing remotes | None before this operation |
| Modified / untracked files | All project files were untracked (no Git repo existed) |

The remote's single `LICENSE` commit was preserved as the base of the new `development` branch. No remote work was overwritten or deleted.

---

## 2. Security Verification

| Check | Result |
|---|---|
| `node_modules` excluded | ✅ Ignored by `.gitignore:2` |
| `.next` excluded | ✅ Ignored by `.gitignore:10` |
| Build output (`out/`, `build/`) excluded | ✅ Ignored |
| Real `.env` files | ✅ None present |
| `.env.example` preserved | ✅ Committed |
| Credentials / API keys in staged content | ✅ None found |
| Supabase service-role keys | ✅ None found (no Supabase integration in code yet) |
| Private keys / PATs / cloud tokens | ✅ None found |
| Generated screenshots | ✅ Excluded (24 MB of Playwright output) |
| Generated `verify-report.txt` | ✅ Excluded |
| TS build artifacts | ✅ `*.tsbuildinfo` ignored |
| Largest committed file | 262 KB (`ortho-gen-roll-on-front.jpg`) |
| Total committed tree size | ~6.94 MB |
| Secret patterns scanned | 12 patterns (`eyJhbGciOi`, `sk-*`, `ghp_*`, `github_pat_*`, `SUPABASE_SERVICE_ROLE`, `service_role`, `AKIA*`, private-key headers, Slack, Google API, Postgres/Mongo URIs) — **0 matches** |

Only `process.env.NEXT_PUBLIC_SITE_URL` is used in source (`src/config/site.ts`), which is a public, non-sensitive variable.

The phone number, email, address and WhatsApp number in `src/config/site.ts` are intentional public business contact details, not credentials.

The `.gitignore` was extended with `/screenshots/` and `/verify-report.txt`, since both are regenerable output of `npm run verify:ui`.

---

## 3. Branch Management

| Branch | Location | Commit | State |
|---|---|---|---|
| `main` | local + `origin/main` | `d3a531d` | Untouched, stable |
| `testing` | `origin/testing` | `d3a531d` | Untouched |
| `development` | local + `origin/development` | `531ba84` | **Pushed**, tracks `origin/development` |

- `main` was **not** pushed to or modified.
- `development` is 1 commit ahead of `main`.
- No force push was used at any point.

---

## 4. Remote Configuration

```
origin  https://github.com/vishvendravadla007/Omayurvedaherbals.git (fetch)
origin  https://github.com/vishvendravadla007/Omayurvedaherbals.git (push)
```

URL verified against the requested repository. No unrelated remote existed, so `origin` was added fresh.

### Authentication

Preflight found two credentials on the machine, neither belonging to the requested account:

| Method | Identity | Access |
|---|---|---|
| Git Credential Manager | `enjoybaap6` | Read-only (`push: false`) |
| SSH key | `Vishu2444/Sprout` | Not used |

With your approval, GitHub sign-in was completed as **`vishvendravadla007`**, confirmed via the GitHub API as `admin: true`, `push: true` on this repository.

---

## 5. Commit

| Field | Value |
|---|---|
| Commit hash | `531ba8413ce03e8768f26916f362a62a141f372e` |
| Short hash | `531ba84` |
| Message | `Initial commit: OM AYURVEDA HERBALS website` |
| Author | `vishvendravadla007 <vishvendravadla007@users.noreply.github.com>` |
| Date | 2026-12-14T11:39:32+05:30 |
| Files changed | 92 |
| Insertions | 12,207 |
| Parent | `d3a531d` (remote "Initial commit") |

`LICENSE` was already tracked at the parent commit, so the repository now tracks **93 files** total.

---

## 6. Push Result

```
git push -u origin development
```

**Result:** ✅ New branch created successfully.

```
To https://github.com/vishvendravadla007/Omayurvedaherbals.git
 * [new branch]      development -> development
branch 'development' set up to track 'origin/development'.
```

GitHub PR link: https://github.com/vishvendravadla007/Omayurvedaherbals/pull/new/development

---

## 7. Verification

| Check | Result |
|---|---|
| Repository URL | `https://github.com/vishvendravadla007/Omayurvedaherbals` |
| Current branch | `development` |
| Local HEAD | `531ba8413ce03e8768f26916f362a62a141f372e` |
| Remote `origin/development` | `531ba8413ce03e8768f26916f362a62a141f372e` |
| GitHub API branch SHA | `531ba8413ce03e8768f26916f362a62a141f372e` ✅ |
| GitHub API commit message | `Initial commit: OM AYURVEDA HERBALS website` ✅ |
| Upstream tracking | `origin/development` ✅ |
| Ahead / behind remote | `0 / 0` ✅ |
| Working tree | Clean ✅ |
| Tracked files | 93 (92 + pre-existing `LICENSE`) |
| Remote `main` | Still `d3a531d` — unchanged ✅ |
| Remote `testing` | Still `d3a531d` — unchanged ✅ |

---

## 8. Files Committed (92)

| Group | Files |
|---|---|
| Root config & docs | 10 |
| `public/images/brand` | 3 |
| `public/images/products` | 36 |
| `src/app` | 15 |
| `src/components` | 20 |
| `src/config`, `data`, `lib`, `types` | 6 |
| `scripts` | 2 |

<details>
<summary>Full file manifest</summary>

- `.env.example`
- `.gitignore`
- `AGENTS.md`
- `eslint.config.mjs`
- `next.config.ts`
- `package-lock.json`
- `package.json`
- `postcss.config.mjs`
- `public/images/brand/logo-mark.png`
- `public/images/brand/logo-original.jpg`
- `public/images/brand/logo.png`
- `public/images/products/ashwagandha-benefits.jpg`
- `public/images/products/ashwagandha-front-sealed.jpg`
- `public/images/products/ashwagandha-front.jpg`
- `public/images/products/ashwagandha-pack-facts.jpg`
- `public/images/products/b-safe-front-alt.jpg`
- `public/images/products/b-safe-front.jpg`
- `public/images/products/b-safe-ingredients.jpg`
- `public/images/products/b-safe-pack-facts-alt.jpg`
- `public/images/products/b-safe-pack-facts.jpg`
- `public/images/products/herbal-nutrient-front-alt.jpg`
- `public/images/products/herbal-nutrient-front.jpg`
- `public/images/products/herbal-nutrient-ingredients.jpg`
- `public/images/products/herbal-nutrient-pack-facts.jpg`
- `public/images/products/lip-o-gen-front.jpg`
- `public/images/products/lip-o-gen-ingredients.jpg`
- `public/images/products/lip-o-gen-pack-facts.jpg`
- `public/images/products/livi-kare-front.jpg`
- `public/images/products/livi-kare-ingredients.jpg`
- `public/images/products/livi-kare-pack-facts.jpg`
- `public/images/products/moringa-benefits.jpg`
- `public/images/products/moringa-front.jpg`
- `public/images/products/moringa-pack-facts.jpg`
- `public/images/products/nutri-more-front.jpg`
- `public/images/products/nutri-more-pack-facts.jpg`
- `public/images/products/nutri-more-supplement-facts.jpg`
- `public/images/products/ortho-gen-relax-oil-front.jpg`
- `public/images/products/ortho-gen-relax-oil-ingredients.jpg`
- `public/images/products/ortho-gen-relax-oil-pack-facts.jpg`
- `public/images/products/ortho-gen-roll-on-front.jpg`
- `public/images/products/ortho-gen-roll-on-pack-facts.jpg`
- `public/images/products/slim-tea-composition.jpg`
- `public/images/products/slim-tea-front.jpg`
- `public/images/products/slim-tea-pack-facts.jpg`
- `public/images/products/yograj-guggul-benefits.jpg`
- `public/images/products/yograj-guggul-front.jpg`
- `public/images/products/yograj-guggul-pack-facts.jpg`
- `scripts/prepare-assets.mjs`
- `scripts/verify-ui.mjs`
- `src/app/about/page.tsx`
- `src/app/contact/page.tsx`
- `src/app/error.tsx`
- `src/app/globals.css`
- `src/app/icon.png`
- `src/app/layout.tsx`
- `src/app/loading.tsx`
- `src/app/not-found.tsx`
- `src/app/page.tsx`
- `src/app/privacy/page.tsx`
- `src/app/products/[slug]/page.tsx`
- `src/app/products/page.tsx`
- `src/app/robots.ts`
- `src/app/sitemap.ts`
- `src/app/terms/page.tsx`
- `src/components/contact/enquiry-form.tsx`
- `src/components/home/brand-intro.tsx`
- `src/components/home/category-grid.tsx`
- `src/components/home/contact-section.tsx`
- `src/components/home/featured-products.tsx`
- `src/components/home/hero.tsx`
- `src/components/home/spotlight.tsx`
- `src/components/home/why-choose-us.tsx`
- `src/components/layout/site-footer.tsx`
- `src/components/layout/site-header.tsx`
- `src/components/layout/whatsapp-float.tsx`
- `src/components/motion/reveal.tsx`
- `src/components/products/catalogue-browser.tsx`
- `src/components/products/product-card.tsx`
- `src/components/products/product-gallery.tsx`
- `src/components/ui/button.tsx`
- `src/components/ui/logo.tsx`
- `src/components/ui/page-hero.tsx`
- `src/components/ui/pending-note.tsx`
- `src/components/ui/section-heading.tsx`
- `src/config/site.ts`
- `src/data/categories.ts`
- `src/data/products.ts`
- `src/lib/utils.ts`
- `src/lib/whatsapp.ts`
- `src/types/catalogue.ts`
- `tailwind.config.ts`
- `tsconfig.json`

</details>

---

## 9. Remaining Issues / Recommendations

1. **`development` is not merged into `main`.** Open a pull request and review before promoting to production.
2. **Branch protection is not configured.** Consider protecting `main` and requiring PRs.
3. **Original assets are archived in `website/docs/source-assets/`.** All 37 originals (36 product photos and 1 logo) were copied byte-for-byte into the repository, together with both project reports. The originals also remain untouched in the workspace root. These are documentation, not deployed assets; the site serves optimized derivatives from `website/public/images/`.
4. **Generated verification artifacts are ignored.** `screenshots\` and `verify-report.txt` are regenerable via `npm run verify:ui`; they are intentionally not in Git.
5. **`next-env.d.ts` is ignored** by the project's existing `.gitignore`. Next.js regenerates it automatically on `dev`/`build`, so fresh clones are fine.
6. **Old credential remains stored.** Git Credential Manager still lists `enjoybaap6`; the active GitHub credential is now `vishvendravadla007`. Run `git credential-manager github logout enjoybaap6` if that account should not remain on this machine.
7. **No CI/CD or hosting configuration** is present yet. Vercel can import the repo and use `website` as the root (or the repo root if deployed as-is).
8. This report is archived at `website/docs/GITHUB_PUSH_REPORT.md`. The canonical copy also remains at the workspace root.

## 10. Follow-up Commit: Source Assets & Documentation

The remaining workspace material was added to the same `development` branch under `website/docs/`:

| Item | Files |
|---|---|
| `docs/source-assets/whatsapp/` | 36 original product photos |
| `docs/source-assets/logo/` | 1 original logo |
| `docs/source-assets/README.md` | provenance notes |
| `docs/OMAYURVEDA_ASSET_INVENTORY.md` | asset audit |
| `docs/PHASE2_IMPLEMENTATION_REPORT.md` | Phase 2 implementation report |
| `docs/GITHUB_PUSH_REPORT.md` | this report |

- All 37 images verified byte-identical by SHA-256.
- Nothing was moved or deleted from the original workspace folder.
- `main` remains untouched at `d3a531d`.

---

*No force push was used. No Git history was deleted. No secrets were committed. `main` was not modified.*
