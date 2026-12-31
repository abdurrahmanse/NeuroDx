# Setup: links, email and deployment

## 1. Add your links

All outside links are in [`content/links.ts`](../content/links.ts).

- `teamLinks`: the team's accounts and email, shown in the footer and on the contact page.
- `memberLinks`: each member's research profiles.

Paste an address between the quotes. An empty team link is hidden. An empty member
link shows a "Demo link" until you fill it in. A mistyped address stops the build,
so a broken link cannot be published by accident.

## 2. Turn on the contact form

The form sends email through [Resend](https://resend.com). Without these three
values it tells the visitor that sending is not set up yet.

| Name                 | Value                                       |
| -------------------- | ------------------------------------------- |
| `RESEND_API_KEY`     | An API key from your Resend account         |
| `CONTACT_TO_EMAIL`   | The inbox that should receive enquiries     |
| `CONTACT_FROM_EMAIL` | A sender on a domain you verified in Resend |

For local testing, copy `.env.example` to `.env.local` and fill them in.
`.env.local` is ignored by git. Never commit a key.

## 3. Deploy on Vercel

1. Sign in at [vercel.com](https://vercel.com) with GitHub.
2. **Add New → Project**, and import `NeuroDx`.
3. Under **Environment Variables**, add the three values above and
   `NEXT_PUBLIC_SITE_URL` (the address of the site, with `https://`).
4. Press **Deploy**. Later pushes to `main` deploy by themselves.

After the first deployment:

- Send one test enquiry and check that it arrives.
- Open `/sitemap.xml` and confirm the addresses use your domain.
- Add the site to [Google Search Console](https://search.google.com/search-console)
  and submit the sitemap.

## 4. Before you share it

- Ask every member to check their own page.
- Read [`content/guides.ts`](../content/guides.ts): it states promises about how
  the team handles work and data.

## 5. Browser tests

They run in Chrome, Firefox, Safari's engine and a phone size, and CI runs them on
every push. To run them yourself:

```bash
npx playwright install   # once
npm run build
npm run test:e2e
```
