---
title: "GkBot Adventure Run: a post-apocalyptic roguelike"
slug: 2026-gkbot-adventure-run
description: A pixel-art roguelike adventure mobile game in which players repeatedly explore, fight and scavenge through abandoned facilities after the GkBot catastrophe, with full equipment, talent, quest and gacha systems.
tech:
  - Nuxt
  - Vue
  - TypeScript
  - Vuetify
  - Firebase
  - Zod
year: 2026
url: https://gkbot-adventure-run.vercel.app
github: https://github.com/gkfat/gkbot-adventure-run
type: side_project
images:
  - /images/works/2026-gkbot-adventure-run/1.jpg
  - /images/works/2026-gkbot-adventure-run/2.jpg
  - /images/works/2026-gkbot-adventure-run/3.jpg
  - /images/works/2026-gkbot-adventure-run/4.jpg
  - /images/works/2026-gkbot-adventure-run/5.jpg
  - /images/works/2026-gkbot-adventure-run/6.jpg
  - /images/works/2026-gkbot-adventure-run/7.jpg
  - /images/works/2026-gkbot-adventure-run/8.jpg
  - /images/works/2026-gkbot-adventure-run/9.jpg
  - /images/works/2026-gkbot-adventure-run/10.jpg
  - /images/works/2026-gkbot-adventure-run/11.jpg
industry: "Games"
roles:
  - "Game design"
  - "Architecture design"
  - "Development"
  - "Art asset processing"
---

## Overview

A pixel-art roguelike adventure mobile game: players repeatedly explore, fight and scavenge through abandoned facilities after the GkBot catastrophe, with full equipment, talent, quest and gacha systems.

## Business Problem

- I wanted to build a replayable roguelike mobile game with depth of progression

## Discovery

- Core experience: every run is different, but battle results are reproducible and verifiable

## Proposed Solution

Set in the year 5487, when labor robots called “GkBot” attacked humanity, everything from the battle engine and equipment growth to the gacha shop was designed and implemented from scratch.

### Key Features

- Adventure core
  - A run state machine made of node-based stages (battle, event, rest, choice, blessing and so on), with chapters and difficulty generated dynamically from combat power
  - Seed-based deterministic RNG, so the same battle can be reproduced and verified
- Character growth
  - Four-stat point allocation, equipment and weight system, talent tree and skill system
- Shop and collection
  - Daily supplies, a slot-machine item draw and rarity supply cabinets
  - Daily and permanent quests, achievements and a monster codex
  - A seasonal leaderboard and a mailbox
- Experience details
  - Pixel animations and battle effects, sound effects and BGM
  - Several sign-in methods: password, Google, LINE and phone OTP

## Architecture

- A Nuxt 4 SPA with Vuetify, Firebase Auth and Firestore
- Service / Repository layering on the server

## Implementation

- Nuxt 4 (SPA mode) + Vuetify 3 + Firebase (client-side Auth, `firebase-admin` for Firestore)
- The server uses a Service/Repository architecture, with unified `AppError` handling and Zod validation across API requests and responses and the Firestore document structure
- OpenAPI docs are generated automatically from the Zod schemas, so the API contract and runtime validation share one definition
- A spec-driven workflow, with feature specs and changes tracked in OpenSpec documents

## Challenges & Trade-offs

- Seed-based deterministic RNG makes battles reproducible and easier to debug and protect against cheating, at the cost of designing the random logic more rigorously

## Evaluation & Results

- Not yet measured: there is currently no traceable quantitative data.

## Demo

- Live site: [https://gkbot-adventure-run.vercel.app](https://gkbot-adventure-run.vercel.app){:target="_blank"}
- Source code: [GitHub](https://github.com/gkfat/gkbot-adventure-run){:target="_blank"}
- Screens: see the image list below

## Lessons Learned

- The more game systems there are, the more specs and schemas are needed to keep data consistent
