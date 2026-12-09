# Bharat Chandru Poojari — Portfolio

Multi-page portfolio built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4,
Motion, GSAP, Lenis, Three.js (React Three Fiber and Drei), Lucide and Zod.

## Run it
Needs Node.js 20.9 or newer.

    npm ci
    npm run dev          # http://localhost:3000

## Test it
    npx playwright install chromium   # first time only
    npm run check        # types, lint, unit tests, build, browser tests

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In Vercel, import the repository. The defaults are correct.
3. Add the environment variables below, then deploy.

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Your live address, used by the sitemap and social cards |
| `RESEND_API_KEY` | Sends contact-form email (create at resend.com) |
| `CONTACT_TO_EMAIL` | Where messages arrive |
| `CONTACT_FROM_EMAIL` | Sender; use a verified domain, or `onboarding@resend.dev` to mail your own Resend account address |

Without `RESEND_API_KEY` the form tells visitors to email you instead.

## Edit content
Everything is in `src/content/`. Add a project, skill or certificate there; pages,
search and the sitemap pick it up.

| To do this | Edit |
| --- | --- |
| Contact details, social links | `site.ts` |
| Marks, documents | `education.ts` |
| Internship chapters | `experience.ts` |
| Skills and evidence | `skills.ts` |
| Case studies | `projects.ts` (screenshots: `public/images/projects/<slug>-N.webp`) |
| Certificates | `certifications.ts` |

## Content still to add (only you can)
- The Prompt Engineering certificate file, and any internship certificate.
- Internship challenges and solutions (`experience.ts`, chapter `challenges`).
- "What I learned" for each project (`learned` in `projects.ts`; hidden while empty).

## Choices worth knowing
- No database, separate backend or Python service: the content is static and the only
  server task is the contact endpoint, so PostgreSQL, Prisma, Redis and FastAPI would add
  upkeep without adding a feature.
- The rate limit is per server instance. For heavier abuse, add a shared store or a CAPTCHA.
- Marksheets in `public/` are redacted copies. Do not replace them with unredacted originals.
