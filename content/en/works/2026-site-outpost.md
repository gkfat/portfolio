---
title: SiteOutpost website monitoring console
slug: 2026-site-outpost
description: An outside-in website monitor that reads only public signals. No plugin or admin access needed to check uptime, SSL, SEO and PageSpeed, plus GSC, GA4 and Cloudflare traffic data.
tech:
  - Python
  - SQLite
  - Nuxt
  - Vue
  - TypeScript
  - Vuetify
  - Firebase
  - Docker
  - Cloudflare Pages
year: 2026
type: side_project
images:
  - /images/works/2026-site-outpost/1.jpg
  - /images/works/2026-site-outpost/2.jpg
  - /images/works/2026-site-outpost/3.jpg
  - /images/works/2026-site-outpost/4.jpg
  - /images/works/2026-site-outpost/5.jpg
  - /images/works/2026-site-outpost/6.jpg
  - /images/works/2026-site-outpost/7.jpg
  - /images/works/2026-site-outpost/8.jpg
  - /images/works/2026-site-outpost/9.jpg
  - /images/works/2026-site-outpost/10.jpg
  - /images/works/2026-site-outpost/11.jpg
  - /images/works/2026-site-outpost/12.jpg
  - /images/works/2026-site-outpost/13.jpg
  - /images/works/2026-site-outpost/14.jpg
  - /images/works/2026-site-outpost/15.jpg
industry: "Website operations monitoring"
roles:
  - "Architecture design"
  - "Development"
  - "Deployment automation"
---

## Overview

SiteOutpost is an outside-in website monitor: it reads only public signals, with no plugin to install on the monitored site and no admin access required. A Python worker runs the scheduled checks and a Nuxt admin console presents the results.

## Proposed Solution

- Generic mode auto-detects platforms such as WordPress, Nuxt, Next.js, Astro and Shopify; WordPress sites additionally show theme, plugins and content volume
- Uptime is checked every 5 minutes (alerts only after 2 consecutive failures); a deep check runs daily
- The deep check covers SSL, security headers, robots, sitemap, homepage title/meta tampering and sampled-page SEO, rolled up into a health score
- PageSpeed Insights, Google Search Console, GA4 and Cloudflare Analytics are synced daily for traffic and search data
- The console shows live worker progress (SSE), 30-day health and SEO trends, and a downloadable Chinese monthly report

### Feature tour

The screenshots below show the dashboard, site list, each tab of the site detail page, worker status and credentials, in that order.

- Dashboard
  - KPI cards: monitored sites, suspected down, blocked / HTTP errors, average health score, average availability and average response time
  - A grouped site table with status, SEO, certificate days left, and sparklines for GA sessions, search impressions / clicks and conversions
  - An attention list and recent events (such as homepage title / meta changes)
- Monitored sites
  - Paste a URL and tick "I own or am authorized to monitor this site" to add it and run the first check immediately
  - The list shows platform (Nuxt, Astro, WordPress, Static, etc.), whether GSC / GA4 / CF are connected, health, SEO, Google index ratio, availability, check count and SSL days left
  - Filter by group and select several sites for batch actions
- Site detail
  - Header: health score, SEO score, availability, homepage response, SSL days left and sitemap URL count, with a manual "run deep check" button
  - Overview: homepage meta preview and Open Graph / Twitter Card settings
  - Health assessment: scores, deductions and fix suggestions for availability, SSL, security headers, robots.txt, sitemap and title / meta
  - SEO report: a combined score from built-in technical checks and PageSpeed, covering title, meta description, H1, canonical, Open Graph, indexability, HTTPS, viewport, JSON-LD and image alt text
  - Performance: the four PageSpeed Insights scores, metrics such as LCP / CLS / TBT, improvement opportunities and failed audits
  - Checks and events: outage records, content-change events and the uptime history (one entry every 5 minutes)
  - Traffic and search: KPIs from GSC, GA4 and Cloudflare, a 28-day trend with switchable metrics, and top queries and pages
  - Google index issues (URL Inspection): inspect 20 random URLs or the whole sitemap, with a shortcut to request indexing in GSC
  - Settings: group, GSC / GA4 / Cloudflare data sources (with "sync now" and a daily-sync toggle), key pages, maintenance windows and site deletion
- Worker status: uptime interval, deep-check interval, sampled pages, checks in the last 24 hours, queue and running jobs, the schedule list and an activity log (live over SSE)
- Credentials: the global Google authorization (Search Console + GA4), the PageSpeed Insights API key and the Cloudflare API token, showing only masked status and API access checks

## Architecture

- `workers/`: Python 3.10+, standard library only (`cryptography` is used only for secrets-file encryption), with an HTTP server, scheduler loop, SQLite and SSE
- `admin/`: Nuxt 3 (SPA) + Vuetify console, deployed on Cloudflare Pages
- The worker is containerized with Docker; data and the secrets file live on a volume

## Implementation

- Every outbound request goes through a single HTTP client with SSRF protection: private and loopback addresses are rejected and redirects are checked hop by hop
- Sign-in uses Firebase Auth (Google); the worker checks an email allowlist and issues a session; SSE connects with a single-use ticket so tokens never appear in URLs
- Third-party credentials are accessed through one module and stored encrypted, never in the database, reports or logs; the API returns only masked status
- No bypassing of logins, WAFs or CAPTCHAs; blocked items are recorded as "cannot be checked", and unconnected data shows "not connected" rather than 0
- Uptime details are kept for 90 days, then rolled up into daily aggregates to bound data size
- CI runs the worker unit tests and the admin build on every push

## Evaluation & Results

- Not yet measured: there is no traceable quantitative data.

## Demo

- The console requires Google sign-in; there is no public demo.
