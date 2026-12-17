# Xomile Dispatch website

Marketing site for Xomile Dispatch (xomile.com): a one-page site with services, how it works, equipment, pricing,
requirements, FAQ and a contact form, plus Privacy Policy and Terms of Service pages.

Built with Next.js (App Router), React, TypeScript and Tailwind CSS.

## Editing content

The site is in three languages: English at `/`, Uzbek (Latin script) at `/uz` and Russian at `/ru`.
A language menu in the header switches between them.

- **Page text:** `src/i18n/dictionaries/en.ts`, `uz.ts` and `ru.ts`. All three have the same structure, so change
  the same line in each. Keep placeholders such as `{price}` and `{phone}` as they are.
- **Business details** that are the same in every language (phone, email, address, price, photos):
  `src/lib/site.ts`.
- The FAQ in each dictionary feeds both the visible FAQ and that page's structured data, so they always match.
- The Privacy Policy and Terms (`src/app/(en)/privacy`, `src/app/(en)/terms`) are English only. Fill in their
  `[to be added]` parts after legal review.
- Also update `public/llms.txt` if business details change.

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
