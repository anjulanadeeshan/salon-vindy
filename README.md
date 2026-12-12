<div align="center">

<img src="public/assets/logo-removebg.png" alt="Salon Vindy logo" width="220" />

# Salon Vindy

**Your Beauty, Our Passion.**

A mobile-first website for a friendly home salon in Gampaha, Sri Lanka.

[![Live site](https://img.shields.io/badge/Live_site-salon--vindy.netlify.app-063b32?style=for-the-badge&logo=netlify&logoColor=white)](https://salon-vindy.netlify.app)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white)

</div>

---

## 📱 Preview

<table>
  <tr>
    <th>Home</th>
    <th>Services &amp; prices</th>
    <th>About &amp; contact</th>
  </tr>
  <tr>
    <td><img src="docs/screenshots/home.jpg" alt="Home page on a phone" width="250" /></td>
    <td><img src="docs/screenshots/services.jpg" alt="Services and prices page on a phone" width="250" /></td>
    <td><img src="docs/screenshots/about.jpg" alt="About and contact page on a phone" width="250" /></td>
  </tr>
</table>

## ✨ Features

- **Made for phones.** Most customers visit on mobile, so Call, WhatsApp and Directions stay within thumb reach.
- **Clear prices.** Services are listed in LKR and can be filtered by category.
- **Book on WhatsApp.** Enquiries open as a ready-written message. No account or payment needed.
- **Gallery.** Before-and-after photos with videos of the finished looks.
- **Special offers.** Current promotions, updated from one file.
- **Easy to find.** Google Maps directions, opening status and structured data for local search.
- **Light on data.** Compressed images and CSS-only scroll animations.

## 📍 Visit the salon

| | |
|---|---|
| **Address** | Nildiyasewana, 3rd Lane, Gampaha 11870 |
| **Open** | 24 hours, every day |
| **Phone / WhatsApp** | [074 215 9991](https://wa.me/94742159991) |
| **Map** | [Find us on Google Maps](https://maps.app.goo.gl/QTYs3TMVt2wA5dMx6) |
| **Social** | [Facebook](https://www.facebook.com/share/1GMcMoat7m/) · [TikTok](https://www.tiktok.com/@vindy__gamage) |

## 🚀 Run it locally

You need Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

Before deploying, check that it lints and builds:

```bash
npm run lint
npm run build
npm start
```

## ✏️ Update the content

| To change | Edit |
|---|---|
| Phone, address, hours, map and social links | [`src/config/site.ts`](src/config/site.ts) |
| Services | [`src/data/services.ts`](src/data/services.ts) |
| Prices | [`src/data/service-prices.ts`](src/data/service-prices.ts) |
| Gallery looks | [`src/data/gallery.ts`](src/data/gallery.ts) |
| Special offers | [`src/data/offers.ts`](src/data/offers.ts) |
| Photos and logo | [`public/assets/`](public/assets) |

Compress new photos before adding them (about 1600–2400 px wide) so the site stays fast.

## 🌐 Deployment

The site is hosted on [Netlify](https://www.netlify.com/). If it moves to its own domain, set `NEXT_PUBLIC_SITE_URL` to the new address so shared links, the sitemap and search data use it.

## 🗺️ Roadmap

A new look that matches the salon, a multi-service booking basket and a Sinhala version are planned. See the [mobile-first redesign plan](docs/mobile-first-redesign-plan.md).
