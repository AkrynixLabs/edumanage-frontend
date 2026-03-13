# Session Prompt

## Project Snapshot
- Project: `edumanage-frontend`
- Stack: Next.js 16 App Router, React 19, TypeScript, Tailwind CSS v4, Framer Motion, Lucide icons
- Product position: `Adillis Edu`, a school management and examination platform for modern African schools
- Primary audience on current public site: school owners, administrators, and decision-makers evaluating a demo

## Current App Map
- `src/app/page.tsx`: public marketing homepage
- `src/app/about/page.tsx`: founder/about story page
- `src/app/contact/page.tsx`: contact page with Formspree form submission
- `src/app/enroll/page.tsx`: registration/demo-interest flow, currently local-state only and not connected to backend
- `src/app/login/page.tsx`: login screen wired to backend auth
- `src/app/dashboard/*`: protected dashboard shell with placeholder overview cards
- `src/context/AuthContext.tsx`: client auth context, stores logged-in user in memory only after login
- `src/services/api.ts`: fetch wrapper using `NEXT_PUBLIC_API_BASE_URL` and bearer token from local storage
- `src/components/layout/Navbar.tsx`: shared marketing navbar

## Auth And Data Notes
- Backend base URL is expected from `NEXT_PUBLIC_API_BASE_URL`
- Login posts to `/auth/login`
- Tokens are persisted via `src/lib/token.ts`
- Auth bootstrap is incomplete: a refresh or revisit does not currently rehydrate the user from stored token
- Dashboard routes are present structurally, but most destination pages linked in the sidebar do not exist yet

## Marketing Direction
- Core message now centers on school operations: admissions, student records, exams, results, reporting, communication, and role-based controls
- Tone should stay credible, operational, and Africa-aware rather than generic edtech hype
- Founder trust content should position Ellis Adigbli as a mission-driven builder responding to real school challenges in Ghana
- Requested homepage sections:
  - Hero
  - Trust strip
  - Problem
  - Solution
  - Features
  - Value
  - Social proof placeholders
  - How it works
  - Final CTA
  - Footer tagline

## UI Notes
- Existing visual language uses gradients, glassmorphism, and motion
- `globals.css` was minimal and still defaulted body text to Arial despite Geist fonts being loaded in layout
- Navbar previously contained an unrelated external CTA to `testingyourpreparedness.com`
- User feedback: keep the stronger usability feel of the earlier homepage, avoid washed-out/translucent text treatment, and preserve `Testing Your Preparedness` under an `Other services` navbar entry
- Trust/social-proof direction now includes reusable SVG placeholder artwork for partner/testimonial strips until real assets are available

## Risks / Follow-Up
- Homepage copy can be aligned immediately, but the product proof points are still placeholders until real customers, pilot metrics, and case studies are available
- Enrollment flow should later submit to a backend or CRM instead of local success state
- Login page references `/forgot-password`, which is not present in the current route tree
- Metadata still needs to consistently reflect the school-management product after marketing changes

## Working Rules For Future Turns
- Update this file whenever project understanding changes materially
- Keep notes durable: architecture, constraints, risks, open loops, and brand direction
- Do not store transient terminal output here unless it affects future work
