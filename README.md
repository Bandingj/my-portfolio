# Banding Jawara · Cloud & DevOps portfolio

A multi-page portfolio for Banding Drammeh Jawara, based on the content of his existing purple-wave site and CV. It uses Next.js App Router, React, TypeScript, Tailwind CSS, Motion and Lucide. Most pages and all four case studies are prerendered. The contact form uses a server action.

## Run locally

Requires Node.js 22 or newer and npm.

```sh
npm ci
npm run dev
```

Open [the local development site](http://localhost:3000). To test production output, run `npm run build` and `npm start`.

## Content and routes

- `/` introduces the portfolio and highlights measured outcomes.
- `/work` links to four case studies with distinct URLs.
- `/expertise` groups skills by capability and keeps tool tags aligned.
- `/about` contains career history, credentials, education and languages.
- `/contact` links to email, LinkedIn and the original CV.

Edit résumé-derived content in `lib/portfolio.ts`. The portrait and original PDF live in `public/`. The PDF contains personal contact information from the supplied résumé. Review both assets before publishing.

The previous homepage deep links for work, expertise, experience, credentials and contact resolve to the corresponding homepage sections. The two original homepage filenames redirect to the new home route. The downloadable PDF retains its existing public path.

## Checks

```sh
npm run lint
npm run typecheck
npm test
npm run build
```

GitHub Actions runs the same checks. The validation tests cover input limits, invalid addresses and encoding of email draft content.

## Contact

With no environment configuration, the server validates the form and returns an email draft link. The visitor reviews and sends the message from their email app. No provider receives the draft.

For direct email delivery, copy `.env.example` to `.env.local` for local tests, or set the values in Vercel. Configure **all** of the following:

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Server-side Resend API key. |
| `CONTACT_FROM_EMAIL` | Sender from a domain verified with Resend. |
| `CONTACT_TO_EMAIL` | Recipient for inquiries. |
| `UPSTASH_REDIS_REST_URL` | Upstash Redis REST endpoint. |
| `UPSTASH_REDIS_REST_TOKEN` | REST credential for contact rate limiting. |

The server validates input, ignores bot submissions through a honeypot, rate limits requests with Redis and sends the message as plain text with the visitor's email as Reply-To. Vercel requests use the hosting platform's forwarded address for per-client limits. Other installations use a shared limit. The site displays a draft link when a provider fails. Direct delivery submits the visitor's contact information to the configured email service.

## Vercel preview and launch

1. Place this project at the root of a repository or set its directory as the Vercel Project Root Directory. Import it as a **Next.js** project and use the standard build settings.
2. Create and review a Preview Deployment. The default configuration blocks indexing of preview and local builds.
3. For production, set `SITE_URL` to the canonical HTTPS origin on the approved domain before building. The production origin is used in page metadata, social previews and the sitemap. Preview robots rules stay disallowed on Vercel.
4. Verify redirects, contact delivery if configured, and the original CV download on the preview before promoting it. Connect the existing domain only after approval. Keep the GitHub Pages or current hosting origin in place until the migration is verified.

No domain is assumed in the source. Add domain-specific redirects only if the existing deployment has additional published paths.

## Design audit

The original page had in-page navigation and strong existing assets. Its work dialog URLs could not be shared as individual case studies, and its content, styles and scripts lived in one file. The rebuild keeps the biographical facts and the original CV, gives each case study a shareable route and groups the site around the questions recruiters and engineering leads are likely to have.

The [CNCF Lunar case study](https://www.cncf.io/case-studies/lunar/) informed the challenge, contribution and result format. [AWS Well-Architected](https://aws.amazon.com/architecture/well-architected/) informed the grouping of infrastructure, security, operations and cost. The previous terminal-style reference was reviewed for how it groups technical capabilities and work examples. The typography, portrait layout, project diagrams and colors were developed for this portfolio.
