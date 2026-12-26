# YARN website

Website and admin for the Youth in Agroecology and Restoration Network (youthinarn.org).
Designed and developed by E65Web.

## What staff can manage at /admin

Messages (contact, volunteer, partnership, donation and newsletter forms), blog and news,
projects, team, members and partners, gallery, publications, testimonials, and site settings
(homepage text, figures, contact details, social links, donation information). Admins can add
other staff accounts under Users.

## Stack

Next.js 16 (App Router), React 19, Tailwind CSS 4, GSAP and Lenis for motion, Drizzle ORM on
PostgreSQL. Uploaded images are converted to WebP and stored in the database.

## Setup

1. Copy `.env.example` to `.env.local` and fill in `DATABASE_URL` and `AUTH_SECRET`.
2. `npm ci`
3. `npm run db:seed` creates the tables in the `yarn` schema and loads the starting content.
4. `npm run admin:create` with ADMIN_EMAIL, ADMIN_NAME and ADMIN_PASSWORD set.
5. `npm run dev`, then open http://localhost:3000 and http://localhost:3000/admin.

## Writing posts

In the article box, leave a blank line between paragraphs. Start a line with `## ` for a
subheading, `> ` for a quote, or `• ` for a bullet point.
