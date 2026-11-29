# Luxe Detail Network

Premium US automotive detailing lead-generation website built with Next.js App Router, React, TypeScript, Tailwind CSS, React Hook Form, Zod and Nodemailer.

## Requirements

- Node.js 20 or newer
- npm
- Optional SMTP account for real email submissions

## Install and run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production commands

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start
```

## Environment variables

Copy `.env.example` to `.env.local`.

- `SMTP_HOST`: SMTP server hostname
- `SMTP_PORT`: Usually 587 or 465
- `SMTP_SECURE`: `true` for port 465; `false` for port 587 STARTTLS
- `SMTP_USER`: SMTP login
- `SMTP_PASS`: SMTP password or app password
- `MAIL_FROM`: Verified sender address
- `MAIL_TO`: Business inquiry recipient
- `SEND_CUSTOMER_CONFIRMATION`: Set `true` to send optional confirmations
- `NEXT_PUBLIC_SITE_URL`: Canonical public site URL

No credentials are included. The website stays functional without SMTP and submission routes return a configuration error instead of a false success.

## Rebranding

Update `src/config/site.ts` for the company name, initials, tagline, description, phone numbers, WhatsApp URL, email and locations. Header, footer, metadata and WhatsApp text reference this file.

The reusable logo component is `src/components/branding/logo.tsx`. Replace `public/logo/luxe-detail-network.svg` and `public/logo/luxe-detail-network-icon.svg` to rebrand visually.

## Catalog configuration

- Vehicle categories and subtypes: `src/config/services.ts`
- Packages and add-ons: `src/config/services.ts`
- Navigation: `src/config/navigation.ts`
- Locations: `src/config/locations.ts` and `src/config/site.ts`

All package prices default to quote-only. Add approved fixed or per-foot pricing using each package's `pricingType`, `startingPrice`, `basePrice` or `perFoot` fields.

## Photography

The project uses Unsplash demonstration image URLs. Replace all demonstration photography with properly licensed or owned assets before launch. Do not present stock photography as completed work performed by the company.

Public image folders are prepared under `public/images`. No before-and-after gallery is enabled until genuine permissioned images are supplied.

## Forms and email

Quote, contact and partner submissions use Zod server-side validation and Nodemailer Node.js route handlers under `src/app/api`. The quote form includes a honeypot, inline review and required consent.

No database, authentication or payment system is used. Submissions remain in the configured email inbox and any authorized provider communication.

## Security

SMTP credentials are server-only. Customer HTML values are escaped and reply-to values are validated. Origin checking is included for quote submissions. Cloudflare Turnstile may be added later using the environment variable placeholders.

## SEO

The project includes dynamic page metadata, sitemap, robots, canonical URL configuration and SEO-friendly public routes.

## Deployment

Deploy to Vercel, add all required environment variables, set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS domain and connect the custom domain.

## Known limitations

- SMTP credentials are not included.
- Package pricing is quote-only by default.
- Provider coverage must be verified before advertising additional cities.
- Reviews and before-and-after galleries remain hidden.
- Legal pages are drafts and require qualified legal review.
- Optional analytics and Turnstile are not enabled.

## Launch checklist

1. Configure SMTP and verify real email delivery.
2. Set the real recipient email.
3. Replace demonstration photography.
4. Verify service-area provider coverage.
5. Configure approved package pricing if available.
6. Review privacy and terms with qualified counsel.
7. Set the production domain and deploy.
8. Test all forms, WhatsApp links and phone links.
