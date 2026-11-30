# Salon Vindy

A frontend-only luxury salon website built with Next.js 16, TypeScript, Tailwind CSS, Framer Motion and Lucide React.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production checks

```bash
npm run lint
npm run build
npm start
```

## Content configuration

- Business contact details, address, map and social links: `src/config/site.ts`
- Service copy and categories: `src/data/services.ts`
- Gallery images and categories: `src/data/gallery.ts`
- Confirmed promotions: `src/data/offers.ts`
- Business photography and logo: `public/assets/`

The offers page intentionally shows a coming-soon state while `offers` is empty. The contact page shows clear placeholders while the address, Google Maps embed, Facebook URL and TikTok URL are unset.

## Deployment

Deploy to Vercel or any platform that supports Next.js. Set `NEXT_PUBLIC_SITE_URL` to the final public origin (for example, `https://www.example.com`) so Open Graph, sitemap and robots URLs use the deployed domain.

```bash
npm run build
npm start
```
