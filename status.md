# Fashluxee Revamp Status

## Session
- Date: 2026-12-16
- Repo: `C:\Users\admin\Documents\GitHub\fashluxee.com`
- Remote/branch: `origin https://github.com/brandreplicas/fashluxee.com.git` / `main`
- Render: Static Site `Fashluxee` (`srv-d3caua37mgec73abnho0`), domain `fashluxee.com`, current publish dir `./`
- State: Planning decisions captured; implementation not started

## Confirmed decisions
- Contact: **WhatsApp chat + tel only**. Keep `https://wa.me/+919503021689 ` and `tel:+919503021689`. No email, no WhatsApp community/channel links.
- Content: **New blogs, no replica content. No gallery page.**
- Old existing URLs (including `/gallery/` and old replica blog URLs): **return 404**.
- Positioning: **Independent luxury editorial/affiliate site**. Link to official brand sites / authorized retailers only where verified. Fashluxee does **not** claim authorized-dealer or brand affiliation unless written proof exists.
- Scope: **Single all-in-one v1 plan** (Hugo migration + revamp + SEO/tracking/security/tour).
- Media rights: **Owned/genuine** = site logo + WhatsApp chat screenshot shown in homepage footer (real customer chats). 10+ years affiliate marketing background; own website for control. No other unlicensed brand/product media. Any new media requires rights (owned/licensed/official affiliate/press-kit permission) + credit/source record before publishing.
- Theme: **Keep luxury / Aurum theme**.

## New direction (confirmed in chat)
- Focus content on **unique products with demand among UHNI audience only**.
- Publish/prepare high-quality editorial content now to engage audience; **add affiliate links later once affiliate links are obtained/approved**.
- Site must be fully prepared for affiliate insertion (link slots, disclosure, tracking, compliant CTAs) without waiting for every affiliate approval.

## Content strategy (affiliate-link ready)
- Editorial-first UHNI angles (compliant): craftsmanship/heritage, limited editions, buying considerations, appointment/private-client buying etiquette, authenticity/verification checklist, care/storage/insurance/travel, "where to buy official" guides (verified sources only).
- No replica/first-copy/dupe/1:1/imitation language or products. No gallery/catalog sales flow.
- No brand/product images/videos unless rights-cleared. v1 visual assets limited to owned logo + owned WhatsApp chat screenshot + generic licensed/own luxury visuals.
- Every post/page includes: clear editorial purpose, disclosure block, CTA to WhatsApp/tel for inquiry, sources/credits, updated date.
- Add affiliate links only after approval; mark affiliate links as `Affiliate`/sponsored and apply `rel="sponsored nofollow noopener"` (or per program rules). Keep non-affiliate official links unmarked as affiliate.

## Hugo/Render migration plan (keep same Render service)
- Keep same Render Static Site service/repo/branch/domain.
- Add Hugo structure: `hugo.toml`, `archetypes/`, `layouts/`, `content/`, `static/`, `data/`.
- `hugo.toml`: `baseURL="https://fashluxee.com/"`, Aurum branding, pagination (numbered/prev-next; no infinite scroll), sitemap/rss/robots outputs.
- Render cutover settings:
  - Build Command: `hugo --gc --minify`
  - Publish Directory: `public`
  - Env var: `HUGO_VERSION=<pinned tested version>`
- Local verify before push: `hugo --gc --minify`; key URLs/assets/404/WhatsApp+tel links/SEO files work.

## All-in-one v1 deliverables
- [ ] Remove replica/gallery/old risky content and references (copy/meta/schema/JSON-LD/manifest/llms/sitemaps/sw/js/assets)
- [ ] Hugo + Aurum theme shell (responsive, luxury)
- [ ] Pages: Home, Blog index (paginated), Blog post template, About, Contact (WhatsApp+tel only), Affiliate Disclosure, Privacy Policy, Terms, Editorial Policy, 404
- [ ] New UHNI-focused non-replica blog posts with FAQ sections + FAQPage JSON-LD (visible Q&A only)
- [ ] SEO pack: canonical/meta/OG/Twitter/robots/sitemap.xml/robots.txt/llms.txt/structured data/internal links/alt text
- [ ] Tracking: consent-aware GA4 gtag + Meta Pixel (placeholders/configurable), load only after consent; privacy policy updated
- [ ] Security hardening: static-only (no DB/user backend), CSP/security headers config, sanitize JS, remove unsafe SW/cache behavior, VAPT checklist
- [ ] Tour guide: lightweight, dismissible, accessible, no autoplay traps, respects reduced motion
- [ ] QA: no replica terms, old URLs 404, WhatsApp/tel work, no infinite scroll, schema/sitemap valid, headers/CSP checked
- [ ] Render deploy + smoke test

## Affiliate program check (reference only; verify before use)
Reference repos inspected: `luxeforall.in` has named dealer/retailer lists; `luxecultura.com` has no named dealer/retailer directory.

| Name | Source | Affiliate program evidence | Notes |
|---|---|---|---|
| The RealReal | luxeforall retailers | Yes | https://www.therealreal.com/affiliates |
| Fashionphile | luxeforall retailers | Yes | https://www.fashionphile.com/pages/influencer |
| Rebag | luxeforall retailers | Yes (evidence) | Listed via affiliate networks; confirm terms |
| Vestiaire Collective | luxeforall retailers | Yes | CJ/network listings; confirm terms |
| Watchfinder & Co. | luxeforall retailers | Restricted/unclear | Many regional programs appear closed on affi.io; verify directly |
| Chrono24 | luxeforall retailers | Likely/verify | Commonly cited; verify official program/terms |
| Crown & Calibre | luxeforall retailers | No public program found | Verify directly |
| Bucherer | luxeforall retailers | No public program found | Verify directly |
| Wempe | luxeforall retailers | Yes but restricted | Awin program; commissions limited to specific Wempe-owned lines only |
| NET-A-PORTER | luxeforall retailers | Yes (apply/approval) | https://www.net-a-porter.com/en-us/content/affiliates/ |
| MR PORTER | luxeforall retailers | Yes (apply/approval) | https://www.mrporter.com/en-us/content/affiliates/ |
| SSENSE | luxeforall retailers | Yes (apply) | https://www.ssense.com/en-us/affiliates/ |
| Mejuri | luxeforall retailers | Yes (evidence) | Impact/network listings |
| Monica Vinader | luxeforall retailers | Yes (evidence) | Network listings |
| AUrate | luxeforall retailers | Yes (evidence) | Network listings |
| Diptyque | luxeforall retailers | Yes | Network listings (region-dependent) |
| Aesop | luxeforall retailers | Yes | Network listings (region-dependent) |
| Ethos Watch Boutiques | luxeforall India dealers | Paused/not available | Cuelinks campaign paused (observed) |
| Tata CLiQ Luxury | luxeforall India dealers | Yes (network) | INRDeals listing; confirm eligibility/restrictions |
| Helios (Titan) | luxeforall India dealers | Indirect/partial | Titan affiliate coverage may include Helios-sold items; confirm |
| Zimson | luxeforall India dealers | No public program found | Verify directly |
| Jay's Watch Store | luxeforall India dealers | No public program found | Verify directly |
| Confidential Couture | luxeforall India dealers | No public program found | Verify directly |
| CaratLane | luxeforall India dealers | Yes | Network listings |
| Tanishq | luxeforall India dealers | Yes (variable terms) | Network listings; terms vary |

## Compliance/risk notes
- Do not publish affiliate links without approved agreement; label affiliate links and use required sponsored attributes.
- Do not claim Fashluxee is an authorized dealer/brand-affiliated unless written proof exists.
- No unlicensed brand/product media. Use owned logo + owned WhatsApp screenshot only unless rights are confirmed.
- "UHNI unique products" content must remain editorial/informational and point to official/authorized sources only.
- Static site has no SQL DB; SQLi risk is mainly N/A. Focus on XSS/CSP/headers/supply-chain/script hygiene and edge WAF/rate limiting for DDoS.

## Next actions
1. Confirm tracking IDs/placeholders (GA4/Meta Pixel) and Render env `HUGO_VERSION` before deploy.
2. Replace placeholder og/logo images with owned/licensed brand-safe assets when ready (no generic stock photos as service proof).
3. Continue publishing fewer, deeper guides (1500+ words) with one original checklist/table/process and source-backed "as of" dates.

## 2026-12-17 update (implemented in repo, not deployed by this session)
- Repositioned site as a **private buying consultation** (not UHNI editorial/catalog voice): updated home/about/contact/header/footer/tour/manifest/llms messaging.
- Removed thin/old blog posts and kept 2 deeper guides (renamed to match slugs):
  - `content/blog/limited-edition-watch-provenance-checklist.md` (~1273 words) ? includes pre-buy checklist, tables, and official-source examples (Rolex store locator, GIA report check, BIS hallmarking).
  - `content/blog/how-to-buy-rare-luxury-safely-official-authorized-auction-channels.md` (~1091 words) ? includes channel comparison table, fee math, verification process, red flags.
- Removed Unsplash/stock-photo dependency in content by switching featured images to local `/img/hero.jpg` (still a placeholder image; replace with owned/licensed asset).
- Removed unverified testimonial/client-screenshot claims from homepage content.
- Cleaned stale copy references (Journal/collectors/UHNI/old slugs) in templates, `static/llms.txt`, and JS tour.
- Added prose table styling in `static/css/site.css` for guide comparison/checklist tables.
- QA: `hugo --gc --minify --cleanDestinationDir` passes (45 pages, 40 static). No BOM found in source files. Old removed blog slugs are absent from generated `public/` (will 404 on deploy).
- Note: existing uncommitted work was present before this session; this session added further uncommitted changes.
