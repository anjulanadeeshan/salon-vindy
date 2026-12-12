# Salon Vindy — Mobile-First Redesign Plan

> Status (2026-12-12): Phase 0 and most of Phase 1 done on branch `redesign/mobile-first`.
> Done: image compression (originals in git-ignored `originals/`), Instagram hidden until a real URL, direct Google Maps directions, opening-hours support + "Open now" chip (waiting for real hours), BeautySalon JSON-LD, mobile bottom action bar, Framer Motion removed.
> Also done: address added; hours set to 24 hours, every day (home salon).
> Still open in Phase 1: video re-encoding (needs ffmpeg), click tracking (needs an analytics choice).
> Goal: turn the site into something that feels like *Salon Vindy* (not a luxury template), and works fast and well on the phones the customers actually use.

---

## 1. Where the project is today

### Stack
- Next.js 16.4 (App Router), React 19.3, TypeScript, Tailwind 4 (only used for `@import`), Framer Motion, Lucide icons.
- No backend. Every "booking" or "enquiry" opens WhatsApp with a pre-filled message (`src/lib/whatsapp.ts`).
- Pages: Home, Services & Prices, About & Contact, Gallery, Special Offers (`/contact` redirects to `/about#contact`).
- Content lives in `src/config/site.ts` and `src/data/*.ts`.

### What already works well
- WhatsApp-first contact. This is the right channel for a neighbourhood salon in Sri Lanka.
- Content is in data files, so prices and offers are easy to update.
- Separate mobile, tablet and desktop hero images through `<picture>`.
- Good basics: skip link, `aria-expanded` on menus, reduced-motion support, sitemap and robots.

### Problems found

| # | Problem | Where | Why it matters on mobile |
|---|---------|-------|--------------------------|
| 1 | **189 MB of images in `public/assets`.** Single photos are 17–22 MB (`DSC03713.JPG` is 22 MB). WhatsApp videos are served raw. | `public/assets` | The Next image optimizer has to process huge files on first request, so pages are slow on budget Android phones using mobile data. It also makes the repo and every deploy very heavy. |
| 2 | **"Luxury editorial" look** (emerald and gold, Cormorant serif, "Luxury Hair & Beauty Salon" title, stock wedding photo) **doesn't match the salon.** The real salon is a small, warm, friendly room with affordable prices (eyebrows from LKR 250). | `layout.tsx`, `page.tsx`, `globals.css` | Entry-level customers may think "too expensive for me" and leave. It also looks like thousands of other template sites, so it isn't unique. |
| 3 | **No opening hours anywhere.** | whole site | "Are you open now?" is the most common question a local customer has. |
| 4 | **Address is `null`.** The footer says "location coming soon", and the "Directions" button sends a WhatsApp message *asking* for the location, even though the map coordinates are already in the config. | `site.ts`, `about/page.tsx`, `footer.tsx` | It adds friction at the exact moment someone wants to come in. |
| 5 | **Instagram link is a placeholder** (`https://www.instagram.com`). It is used in the social strip and the carousel. | `site.ts` | Customers land on a broken or generic page, which hurts trust. |
| 6 | **No sticky action on mobile** apart from a floating WhatsApp bubble. Call and Directions are hidden in the footer or the About page. | layout | The main actions are not within thumb reach. |
| 7 | **Services are thin.** One-line descriptions ("A gold facial treatment."), no duration, and no "what's included". | `data/services.ts` | People can't decide, so they need to message first, and many won't. |
| 8 | **Offers have no dates or validity.** "25% off all services" is open-ended. | `data/offers.ts` | It creates confusion at the counter and weakens urgency. |
| 9 | **The real salon photos aren't used yet** (`salon-img/`: inside, outside, hydra machine). | `salon-img/` (untracked) | Real photos are the strongest trust signal for a small salon. |
| 10 | **CSS is hard to maintain.** `globals.css` is 678 lines but about 80 KB, because many rules sit on very long single lines. It is desktop-first (`max-width` queries) and has dead selectors (`.story-copy`, `.commitment-copy`, `.gallery-filters`, `#newsletter`…). | `globals.css` | Mobile fixes keep fighting desktop rules, which makes every change risky. |
| 11 | **Framer Motion `Reveal` on every price card and section.** | `reveal.tsx`, `services-price-grid.tsx` | It adds JavaScript and makes scrolling janky on low-end phones. |
| 12 | **No local SEO.** There is no `BeautySalon` / `HairSalon` JSON-LD, no hours, no Google Business Profile link, and no reviews. | `layout.tsx` | People find salons by searching "salon near me" on Google Maps. |
| 13 | **No measurement.** There is no way to know how many people tap WhatsApp or Call. | — | You can't tell whether the redesign worked. |
| 14 | Uncommitted edits in `globals.css` and `services-price-grid.tsx`, and an untracked `salon-img/`. | git | Commit or stash these before starting so the redesign begins from a clean base. |

---

## 2. Positioning: what makes it *unique*

**Concept: "Vindy's Beauty Room — honest prices, friendly hands, close to home."**

Most salon sites try to look like a five-star spa. For an entry-level, neighbourhood salon, the unique and *believable* angle is the opposite: personal, transparent and local.

Three ideas run through every page:

1. **Price transparency is the hero.** Prices are shown up front, big and clear, with "from" where needed. Being affordable is the selling point, so the site shouldn't hide it.
2. **It's a person, not a brand.** Vindy (the owner, who is already on TikTok as `@vindy__gamage`) is the face: short "Vindy's tip" notes, a handwritten-style signature, and real photos of the real room.
3. **It feels like chatting, not like a form.** The whole site works like a friendly WhatsApp conversation: pick what you want and send it in one tap.

### Visual direction (replaces emerald + gold "luxury")
Take the palette from the **actual salon interior** so the site and the room feel like the same place:

| Role | Colour idea | Taken from |
|------|-------------|------------|
| Base | Warm off-white / terrazzo cream | terrazzo floor |
| Ink | Soft charcoal-black | black chairs, marble counter |
| Accent 1 | Blush / rose pink | curtains |
| Accent 2 | Leaf green | vines and plants |
| Highlight (sparingly) | Marble gold | reception counter |

- **Type:** a friendly rounded or modern sans for UI and prices (for example *Plus Jakarta Sans* or *Outfit*), plus one expressive display face for headings, and an optional script used *only* for the "Vindy" signature and tips. It needs a font that also covers **Sinhala** (for example *Noto Sans Sinhala* or *Abhaya Libre*).
- **Signature UI elements** that make it recognisable:
  - **Price "tags"**: each service card looks like a little salon price tag or receipt.
  - **Terrazzo speckle texture** as a subtle background pattern (a cheap SVG, taken from the real floor).
  - **Leaf/vine line illustrations** as section dividers.
  - **Chat-bubble shapes** for testimonials and the booking summary.
- **Motion:** small and fast (CSS only). Tap feedback, sticky bar slide-in, a before/after slider. No heavy scroll animations.

> Before building, mock up the **mobile home screen in two variations** (e.g. "blush + terrazzo" vs "green + charcoal") and let the owner pick.

---

## 3. Mobile-first experience (the main focus)

Design at **360 × 800** first (the most common budget Android size), then scale up to tablet and desktop.

### 3.1 Global mobile shell
- **Bottom action bar** (sticky, always visible, thumb zone):
  `Call` · `WhatsApp` (primary, bigger) · `Directions` · `My Visit (n)`
  It replaces the floating WhatsApp bubble. It hides on scroll-down and shows on scroll-up, and respects `env(safe-area-inset-bottom)`.
- **Top bar:** a compact logo, an **"Open now · until 7:00 PM"** status chip (computed from the hours in the config), and a language switch **EN / සිං**.
- **Menu:** full-screen sheet with large tap targets (≥ 48 px), plus hours, address and socials inside the sheet.
- Every interactive element must be at least 44 × 44 px. Body text is at least 16 px, so iOS doesn't zoom into inputs.

### 3.2 Home (mobile order)
1. **Hero:** a real photo of Vindy or a real client look, not a stock image. Headline in plain words, e.g. *"Look good, feel good — right here in [town]."* Two buttons: **See prices** and **WhatsApp us**. A small trust line: ⭐ rating · "Open today until 7 PM".
2. **Quick price chips:** a horizontal scroll of popular services with prices, e.g. `Eyebrows LKR 250` · `Haircut from 1,200` · `Facial 3,000` · `Pedicure 2,500`. Tapping one adds it to *My Visit*.
3. **Current offer card:** one card in coupon style with an end date and a "Show this at the counter" note.
4. **Peek inside the salon:** a swipeable strip of the real `salon-img` photos (outside → reception → chair → wash basin → hydra machine). This answers "what's it like?" and builds trust.
5. **Real results:** a before/after slider with 2–3 looks, plus a "More on TikTok" link.
6. **Meet Vindy:** a portrait, three short lines, and a signature.
7. **What customers say:** 3 testimonials as chat bubbles (taken from real Facebook or WhatsApp feedback, with permission).
8. **Find us:** a static map image (not an iframe, which is lighter), the address, the hours table, and buttons for **Directions** and **Call**.
9. A compact footer.

### 3.3 Services & Prices (the most important page)
- A **sticky category chip bar** at the top (All · Hair · Skin & Face · Hands & Feet · Dressing).
- A **search box** ("eyebrow", "facial"…) that also matches Sinhala names.
- A quick filter for **"Under LKR 2,000"**, which suits budget-minded customers.
- **Price-tag cards:** name, price (large), duration (e.g. "~45 min"), 1–2 lines on what's included, and an **＋ Add** button. A "Popular" badge on 3–4 items.
- "Ask for price" services (keratin, rebonding…) get a clear **"Price depends on hair length — send a photo on WhatsApp"** button.
- Keep the filter in the URL (`?category=`). That already works and is good for sharing.

### 3.4 ⭐ Signature feature: "My Visit" booking basket (no backend)
This is the main unique feature.
1. The customer taps **＋ Add** on any service. A counter appears on the bottom bar.
2. **My Visit** opens as a bottom sheet with the chosen services, an **estimated total** ("Estimated: LKR 5,500 · about 2 hours"), preferred day (Today / Tomorrow / pick a date), preferred time (Morning / Afternoon / Evening), name, and an optional note.
3. **Send on WhatsApp** builds a neat message, e.g.:
   ```
   Hi Salon Vindy 👋 I'd like to book:
   • Normal Facial – LKR 3,000
   • Eyebrow Shaping – LKR 250
   Estimated total: LKR 3,250
   Preferred: Saturday, afternoon
   Name: Nimali
   ```
4. The basket is saved in `localStorage`, so it survives a page refresh.

This needs no server and no payment, keeps the owner's existing WhatsApp workflow, and stands out from typical salon sites.

### 3.5 Looks (Gallery)
- **Before/after drag slider** for the paired images.
- **Videos in a vertical "reels" feed** (swipe up), muted autoplay only while visible, with poster images. Use compressed 720p MP4 files (each under 2 MB), not raw WhatsApp exports.
- Each look has a **"I want this look"** button that opens WhatsApp with the look's name.

### 3.6 Offers
- Coupon-style cards with **valid until** dates (add `validUntil` to the data). Expired offers hide automatically.
- A **"Show at counter"** full-screen view (large text, salon logo, date) the customer can show on their phone.
- A **"Get offers on WhatsApp"** button (a message asking to be added to a broadcast list). This builds a repeat-customer channel for free.

### 3.7 Visit (replaces "About & Contact")
- Merge the two into a single **Visit** page: hours, address, landmark directions ("near ___ junction"), a static map with a deep link to Google Maps, a photo of the outside (so people recognise the building), parking or bus notes, Call / WhatsApp, and the short "about Vindy" story.
- **Replace the multi-field enquiry form** with the My Visit sheet plus a single "Ask a question" button. A long form on a phone is a drop-off point.

### 3.8 Sinhala language (සිංහල)
- Offer EN and සිං (and optionally Tamil later). For a local entry-level salon, Sinhala service names and prices are a big trust and clarity win, and few competitor sites do it.
- Implementation idea: a simple dictionary in `src/data/i18n/{en,si}.ts` plus a language cookie. All content goes through it. WhatsApp messages are sent in the chosen language.
- A native speaker (the owner) must check every translation.

---

## 4. Performance plan (budget Android + mobile data)

**Targets** (Lighthouse mobile, Moto G Power on slow 4G): LCP < 2.5 s · CLS < 0.05 · INP < 200 ms · home page transfer **< 900 KB** · JS < 150 KB gzipped.

1. **Image pipeline**
   - Move the full-size originals out of `public/` (to a `/originals` folder that's git-ignored, or cloud storage).
   - Export web masters at a maximum of 1600 px on the long edge (hero 2000 px), AVIF/WebP at ~75 quality, each under 300 KB.
   - Keep `next/image` with correct `sizes`. Only the hero gets `priority`.
   - Generate tiny blur placeholders.
2. **Video:** re-encode to H.264 720p at a low bitrate, add `preload="none"` and a poster, and load each video only when it scrolls into view.
3. **JavaScript:** remove Framer Motion from lists. Use a single shared IntersectionObserver plus CSS classes (or nothing at all). Keep client components small: bottom bar, basket, slider, language switch.
4. **Fonts:** at most 2 families, subset, `display: swap`. Load the Sinhala font only when සිං is selected.
5. **Map:** a static image with a link instead of the always-loaded Google Maps iframe.
6. **CSS:** rebuild mobile-first (`min-width` queries). Split it by feature (`styles/` partials or CSS Modules) and delete dead rules.

---

## 5. Local SEO & trust
- `BeautySalon` JSON-LD in the root layout: name, phone, geo (7.106885, 80.0428146), address, `openingHoursSpecification`, `priceRange: "LKR"`, `sameAs` links to the socials.
- Claim or optimise the **Google Business Profile**, and link "Review us on Google" from the site.
- Page titles that use the town: *"Salon Vindy — Affordable Hair & Beauty Salon in [Town]"*. Drop "Luxury".
- A real OG image (logo plus a real photo) for links shared on WhatsApp and Facebook. This matters a lot, because most traffic will arrive from shared links.
- A Sinhala-language `<title>` and description variant once i18n exists.

---

## 6. Content needed from the owner (blockers)

| Item | Needed for |
|------|-----------|
| Opening hours for each day, plus holidays | Open-now chip, Visit page, SEO |
| Written address and a landmark ("near…") | Visit page, footer, JSON-LD |
| The real Instagram URL (or remove Instagram) | Socials |
| Duration and what's included for each service | Price-tag cards, basket time estimate |
| Offer start and end dates | Offers |
| 3–6 real customer reviews (with permission) | Testimonials |
| 5–10 good, well-lit photos: Vindy, work in progress, finished looks | Hero, Meet Vindy, gallery |
| Sinhala names for each service, and approval of the translations | සිං version |
| Town or area name to use in headlines | Hero, SEO |

---

## 7. Proposed structure (after the redesign)

```
src/
  app/
    layout.tsx            # shell + JSON-LD + bottom bar
    page.tsx              # Home
    services/page.tsx     # Prices (main page)
    looks/page.tsx        # Gallery (redirect /gallery → /looks)
    offers/page.tsx
    visit/page.tsx        # replaces /about (redirect /about, /contact → /visit)
  components/
    shell/                # top-bar, bottom-action-bar, menu-sheet, open-status
    visit-basket/         # basket-provider, add-button, basket-sheet, message builder
    services/             # category-chips, service-search, price-tag-card
    looks/                # before-after-slider, reels-feed
    offers/               # coupon-card, counter-view
    home/                 # hero, price-chips, salon-peek, meet-vindy, testimonials
  data/
    services.ts           # single source: name, nameSi, category, price, from, duration, includes, popular
    hours.ts
    offers.ts             # + validFrom / validUntil
    testimonials.ts
    i18n/en.ts, si.ts
  lib/
    whatsapp.ts           # + buildBookingMessage(basket, lang)
    open-status.ts        # open/closed calculation (Asia/Colombo timezone)
  styles/                 # mobile-first partials replacing the single globals.css
```
Merge `service-prices.ts` into `services.ts` so each service is defined in only one place.

> Implementation note: per `AGENTS.md`, read the relevant guides in `node_modules/next/dist/docs/` before writing code. Next 16 differs from older versions (routing, metadata, `getImageProps`, and redirects in `next.config.ts`).

---

## 8. Phased roadmap

### Phase 0 — Groundwork (½ day)
- Commit or stash the current changes, and branch to `redesign/mobile-first`.
- Run a baseline Lighthouse mobile test on each page and save the scores.
- Collect the owner content from §6.

### Phase 1 — Fast & fixed (1–2 days) · *biggest impact, lowest risk*
- Image and video compression pipeline, and remove originals from `public/`.
- Fix the Instagram link, the address, and the Directions link (direct Google Maps URL).
- Add hours to the config, the open-now chip, and JSON-LD.
- Add the bottom action bar (Call / WhatsApp / Directions).
- Remove Framer Motion from lists.
- Add WhatsApp, Call and Directions click tracking (Vercel Analytics custom events or Plausible).

### Phase 2 — New identity (2–3 days)
- Mock up two mobile design options, and the owner picks one.
- New design tokens (colours, type, spacing, radius), terrazzo/leaf motifs, and price-tag card component.
- Rebuild the CSS mobile-first, and delete dead styles.
- Rewrite copy in a friendly, local, plain-language tone, and drop "luxury".

### Phase 3 — Signature features (3–4 days)
- My Visit basket with estimate, preferred time, and WhatsApp message builder.
- Services page: sticky chips, search, budget filter, durations.
- Home rebuilt in the §3.2 order, including "Peek inside" with the real salon photos.

### Phase 4 — Looks, offers, visit (2–3 days)
- Before/after slider and reels feed.
- Coupon offers with expiry and the show-at-counter view.
- Visit page, redirects (`/about`, `/contact`, `/gallery`), and testimonials.

### Phase 5 — Sinhala & polish (2–3 days)
- i18n dictionary, language switch, Sinhala font, and Sinhala WhatsApp messages.
- Accessibility pass (contrast, focus, screen reader labels for the basket and slider).
- Optional: a PWA manifest so the site can be added to the home screen, and an offline price list.

### Phase 6 — Launch & learn
- Final Lighthouse test against the targets, and real-device tests (a cheap Android phone plus an iPhone, in Chrome, Samsung Internet and the Facebook in-app browser, since many visits arrive from Facebook or TikTok links).
- Update the Google Business Profile, Facebook page button and TikTok bio link.
- After 2–4 weeks, compare WhatsApp and Call clicks against the baseline.

---

## 9. How we'll know it worked
- WhatsApp, Call and Directions taps per 100 visits go up.
- The share of WhatsApp enquiries that arrive as a **structured basket message** (easier for the owner to reply to).
- Lighthouse mobile performance ≥ 90 on all pages.
- The owner can update prices, offers and hours by editing one data file each.

---

## 10. Decisions for the owner
1. Pick one of the two mobile design options (Phase 2).
2. Sinhala at launch, or as a follow-up?
3. Keep "Dressing / bridal" as a highlighted service, or keep it secondary?
4. Is Instagram active? If not, remove it.
