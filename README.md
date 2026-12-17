# Xomile Dispatch website

Marketing site for Xomile Dispatch (xomile.com): a one-page site with services, how it works, equipment, pricing,
requirements, FAQ and a contact form, plus Privacy Policy and Terms of Service pages.

Built with Next.js (App Router), React, TypeScript and Tailwind CSS.

## Editing content

Business details (phone, email, address, hours, price) and all page copy are in `src/lib/site.ts`.
The FAQ there feeds both the visible FAQ section and the FAQ structured data, so they always match.
Also update `public/llms.txt` if business details change.

Before launch, replace the placeholders marked `TODO` in `src/lib/site.ts` (phone number and street address) and
the `[to be added]` parts of the Privacy Policy and Terms (`src/app/privacy`, `src/app/terms`).

## Running locally

```bash
npm install
cp .env.example .env.local   # then fill in RESEND_API_KEY
npm run dev                  # http://localhost:3000
```

Checks: `npm run lint`, `npx tsc --noEmit`, `npm run build`.

## Contact form email

The form posts to `/api/contact`, which validates the fields, drops spam caught by a hidden honeypot field,
limits each IP to 5 messages per 10 minutes, and sends the message with [Resend](https://resend.com).

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key. Without it the form tells visitors to call or email instead. |
| `FORM_TO_EMAIL` | Where messages go. Defaults to dispatch@xomile.com. |
| `FROM_EMAIL` | Sender. Must be on a domain verified in Resend. Empty = Resend's test sender, which only delivers to the Resend account owner. |

## Deploying (Vercel)

1. Push this repository to GitHub and import it in Vercel.
2. Add the environment variables above in the Vercel project settings.
3. Add `xomile.com` as a domain in Vercel and update DNS as Vercel shows.
4. Verify `xomile.com` in Resend, then set `FROM_EMAIL` to an address on it.
5. Submit `https://xomile.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.
