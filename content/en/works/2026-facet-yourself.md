---
title: "Facet yourself: multi-dimensional self analysis"
slug: 2026-facet-yourself
description: An AI personality-analysis web app that combines zodiac, blood type, MBTI, numerology, BaZi, Human Design and other systems with self-assessment tests, merges them into a combined report with traceable rules, and then has OpenAI write the detailed analysis.
tech:
  - Nuxt
  - Vue
  - TypeScript
  - Vuetify
  - Firebase
  - OpenAI
  - Zod
  - Vitest
year: 2026
github: https://github.com/gkfat/facet-yourself
url: https://facet-yourself.vercel.app
type: side_project
images:
  - /images/works/2026-facet-yourself/1.jpg
  - /images/works/2026-facet-yourself/2.jpg
  - /images/works/2026-facet-yourself/3.jpg
  - /images/works/2026-facet-yourself/4.jpg
  - /images/works/2026-facet-yourself/5.jpg
  - /images/works/2026-facet-yourself/6.jpg
  - /images/works/2026-facet-yourself/7.jpg
  - /images/works/2026-facet-yourself/8.jpg
  - /images/works/2026-facet-yourself/9.jpg
  - /images/works/2026-facet-yourself/10.jpg
industry: "Personal growth (self analysis)"
roles:
  - "System analysis"
  - "UI/UX design"
  - "Development"
---

## Overview

An AI personality-analysis web app that combines zodiac, blood type, MBTI, numerology, BaZi, Human Design and other systems with self-assessment tests, merges them into a combined report with traceable rules, and then has OpenAI write the detailed analysis.

## Business Problem

Any single astrology or personality system shows only one side of you.

## Discovery

- A single system presents only one dimension, so users want a cross-system view
- Constraint: AI output cannot invent things, and report content must be traceable to its source

## Proposed Solution

Get to know yourself from different angles, then merge the results into one report that belongs to the user. A Nuxt 4 SPA with a Nitro server, deployed on Vercel, with data in Firestore.

### Key Features

- Fixed content from many systems
  - Zodiac, blood type, MBTI, numerology, Maya Kin, BaZi and Human Design
  - Daily systems such as tarot, runes and horoscopes
- Self-assessment tests
  - A 16-type personality test, plus scales such as Big Five, Enneagram and HEXACO
  - Adding a test only needs a definition file and it is included in the combined report automatically
- Combined report
  - Choose 2–4 dimensions to merge, producing cross-system trait-interaction cards
- AI detailed report
  - OpenAI writes detailed sections from the report content, with quality checks
- Members and points
  - Visitors can start with a guest session and claim their records after signing in

## Architecture

- A Nuxt 4 SPA with a Nitro server, deployed on Vercel, with data in Firestore
- OpenAI writes detailed sections from the report content

## Implementation

- Reports are assembled by pure functions: the same input always gives the same report. Each system only needs an adapter that converts to the shared `SystemReportInput`
- Inference starts only from facts shown on screen, and every sentence in a report carries its source, so no sentence without a source is produced; rule wording is validated to keep to conservative phrasing and ban diagnostic and financial language
- The server is layered as route handler → service → repository, Firestore is accessed only through `firebase-admin`, and access control lives in a single rules table that requires sign-in by default
- API inputs and outputs are validated with Zod schemas, with the contract shared between front end and back end
- A CI script checks that the client bundle does not leak server secrets
- Spec-driven development with OpenSpec, producing system-analysis documents; Vitest with an in-memory fake Firestore allows testing without an emulator

## Challenges & Trade-offs

- Reports are assembled from rules and AI only extends the explanation: traceable and stable, at the cost of more effort writing rules

## Evaluation & Results

- Not yet measured: there is currently no traceable quantitative data.
- Known status: tests are written with Vitest, and the AI report has quality checks.

## Demo

- Live site: [https://facet-yourself.vercel.app](https://facet-yourself.vercel.app){:target="_blank"}
- Source code: [GitHub](https://github.com/gkfat/facet-yourself){:target="_blank"}
- Screens: see the image list below

## Lessons Learned

- In AI applications, letting AI handle expression while code handles facts effectively lowers the risk of hallucination
