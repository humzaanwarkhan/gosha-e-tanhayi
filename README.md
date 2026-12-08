# Quiet Pages

A personal website for fiction and blog posts. The only backend is the email subscription system: visitors enter an email address, the address is saved, and you can send a notification when you publish. There are no reader accounts, paid tiers, comments, or admin dashboard.

## Project structure

- `app/page.jsx` — homepage
- `app/stories/` — fiction archive and individual story pages
- `app/blog/` — blog archive and individual blog pages
- `components/SubscribeForm.jsx` — the one-button email subscription form
- `app/api/subscribe/` — saves subscriber email addresses
- `app/api/notify/` — sends new-publication emails to active subscribers
- `app/api/unsubscribe/` — handles unsubscribe links
- `content/stories/` and `content/blog/` — your writing, as Markdown files
- `lib/posts.js` — reads Markdown files and prepares them for display
- `supabase/schema.sql` — subscriber table
- `scripts/notify.mjs` — command you run after publishing

## Run locally

Install Node.js 20+, then:

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The public pages work without backend credentials; subscriptions need Supabase.

## Configure subscriptions

1. Create a project at https://supabase.com.
2. Run `supabase/schema.sql` in the Supabase SQL Editor.
3. Copy the Project URL and `service_role` key from Project Settings → API into `.env.local`.
4. Never expose the service-role key in browser code or commit `.env.local`.

## Configure email

1. Create an account at https://resend.com.
2. Verify a domain you own and create an API key.
3. Set `RESEND_API_KEY` and `EMAIL_FROM` in `.env.local`. `EMAIL_FROM` must use your verified domain.
4. Set `SITE_URL` to your local URL while testing, then your real HTTPS domain after deployment.
5. Set `NOTIFY_SECRET` to a long random secret.

## Publish writing

Create a `.md` file in `content/stories/` or `content/blog/`:

```md
---
title: "The Last Train"
description: "A story about a journey home."
date: "2026-12-03"
draft: false
---

Your writing begins here...
```

Use lowercase-hyphen filenames, such as `the-last-train.md`. The URL will be `/stories/the-last-train` or `/blog/the-last-train`. Set `draft: true` to hide a post.

After the new post is deployed, run:

```bash
npm run notify -- --title "The Last Train" --description "A story about a journey home." --url "https://yourdomain.com/stories/the-last-train"
```

The notification script emails active subscribers and includes an unsubscribe link.

## Deploy

Push the project to GitHub, import it into https://vercel.com, and add all `.env.local` values under Vercel project Environment Variables. Deploy, update `SITE_URL` to your domain, and redeploy.

Before launch, replace `Your Name` and `QUIET PAGES`, remove the sample posts, verify your email domain, and test subscribe/notification/unsubscribe with your own email. Add a short privacy notice stating that emails are used only for new-publication notifications.

For a larger mailing list, add batching, retries, rate limiting, and bounce handling.
# gosha-e-tanhayi
