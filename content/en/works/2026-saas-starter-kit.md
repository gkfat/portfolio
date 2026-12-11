---
title: Modular SaaS membership system starter
slug: 2026-saas-starter-kit
description: A SaaS membership template that can be applied quickly. A monorepo with three subsystems — admin console, API server and LINE member card — covering members, RBAC, tiers, points, coupons, campaigns, bookings and other common features.
tech:
  - Nuxt
  - Vue
  - TypeScript
  - Vuetify
  - Vite
  - Nitro
  - Firebase
  - Line Liff
year: 2026
github: https://github.com/gkfat/saas-starter-kit
url: https://saas-starter-kit-admin.web.app
type: side_project
images:
  - /images/works/2026-saas-starter-kit/1.jpg
  - /images/works/2026-saas-starter-kit/2.jpg
  - /images/works/2026-saas-starter-kit/3.jpg
  - /images/works/2026-saas-starter-kit/4.jpg
  - /images/works/2026-saas-starter-kit/5.jpg
  - /images/works/2026-saas-starter-kit/6.jpg
  - /images/works/2026-saas-starter-kit/7.jpg
  - /images/works/2026-saas-starter-kit/8.jpg
  - /images/works/2026-saas-starter-kit/9.jpg
  - /images/works/2026-saas-starter-kit/10.jpg
  - /images/works/2026-saas-starter-kit/11.jpg
  - /images/works/2026-saas-starter-kit/12.jpg
  - /images/works/2026-saas-starter-kit/13.jpg
  - /images/works/2026-saas-starter-kit/14.jpg
  - /images/works/2026-saas-starter-kit/15.jpg
  - /images/works/2026-saas-starter-kit/16.jpg
  - /images/works/2026-saas-starter-kit/17.jpg
  - /images/works/2026-saas-starter-kit/18.jpg
  - /images/works/2026-saas-starter-kit/19.jpg
  - /images/works/2026-saas-starter-kit/20.jpg
  - /images/works/2026-saas-starter-kit/21.jpg
  - /images/works/2026-saas-starter-kit/22.jpg
  - /images/works/2026-saas-starter-kit/23.jpg
  - /images/works/2026-saas-starter-kit/24.jpg
  - /images/works/2026-saas-starter-kit/25.jpg
industry: "Store membership management (SaaS)"
roles:
  - "Architecture design"
  - "Development"
  - "Automated deployment setup"
featured:
  order: 4
  context: "Stores and brands commonly need membership features such as members, points, coupons, VIP tiers and online booking."
  problem: "Every membership system has to be built from scratch, which is time-consuming and repetitive."
  outcome: "A personal project (template) with a deployed, operable admin console and LINE member-card demo; the effect of adoption is not yet measured."
  capabilities:
    - "SaaS Architecture (Monorepo)"
    - "RBAC"
    - "LINE LIFF"
    - "Automated deployment"
  mockup:
    desktop: "/images/works/2026-saas-starter-kit/1.jpg"
    mobile: "/images/works/2026-saas-starter-kit/20.jpg"
---

## Overview

A SaaS membership template that can be applied quickly. It uses a monorepo split into three subsystems: an admin console, a standalone API server, and a member card that customers use directly inside LINE.

## Business Problem

Many stores and brands need a membership system: customers join, collect points, claim coupons, move up VIP tiers and book online — but it has to be built from scratch every time.

## Discovery

- Common needs: members, points, coupons, VIP tiers, campaigns and booking
- Goal: modular features that can be picked and applied to each store’s needs

## Proposed Solution

Organize these common needs into a template that can be applied directly: the admin console manages members and operations, the API server provides the services, and customers can activate a member card with LINE alone, without registering a separate account and password.

### Actor interactions

::saas-actors
::

### Key Features

- Member and permission management
  - Sign in by password, Google, LINE or phone OTP, with linking to the same account
  - A hybrid RBAC permission system: roles determine identity, and permissions can be adjusted dynamically at a fine grain in the admin console
  - Admin account management, sign-in records and audit records
- VIP tiers: member tiers are calculated automatically from spending or points
- Points: issue points, set the redemption ratio and look up records
- Coupons: create, issue to members and redeem in person
- Campaign announcements: publish and withdraw marketing campaigns
- Booking module: service items, providers and time-slot templates, with online booking and cancellation for members
- Dashboard: key metrics such as member growth trends
- LINE member card: view tier, points and coupons, book online and show a QR code at checkout to redeem
- Environment and experience: isolated dev and prod environments, Traditional Chinese and English, and unified error messages and toast notifications

## Architecture

### Core flows

::saas-flows
::

### System notes

- A monorepo split into three subsystems — admin console, standalone API server and LINE member card — deployed on Firebase

## Implementation

- Hybrid RBAC: roles determine identity, and permissions can be adjusted dynamically at a fine grain in the admin console
- Several sign-in methods (password, Google, LINE, phone OTP) linked to the same account
- Isolated dev and prod environments with automated deployment

## Challenges & Trade-offs

- A monorepo lets the three subsystems share types and tooling, at the cost of more complex build and deployment configuration

## Evaluation & Results

- Not yet measured: there is currently no traceable quantitative data.

## Demo

- Admin console: [saas-starter-kit-admin.web.app](https://saas-starter-kit-admin.web.app){:target="_blank"}
- LINE member card: [Open here](https://liff.line.me/2010923466-SNdYbl8E){:target="_blank"} (it opens inside the LINE app, so you need to tap it from LINE on a phone to sign in properly)
- Screens: see the image list below

## Lessons Learned

- The value of a template lies in clear module boundaries, so features can be enabled or removed independently
