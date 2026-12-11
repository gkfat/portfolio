---
title: "Logicard Duel: a card adventure game"
slug: 2023-logicard-duel
description: A card adventure game that grew out of simple poker-style higher-card logic, adding RPG elements so players are motivated to defeat enemies, collect loot and gain experience to level up their characters.
tech:
  - Vue
  - TypeScript
  - Vuetify
  - Cloudflare Worker
  - Cloud Storage
year: 2025
type: side_project
github: https://github.com/gkfat/logicard-duel
url: https://logicard-duel.pages.dev
images:
  - /images/works/2023-logicard-duel/1.png
  - /images/works/2023-logicard-duel/2.png
  - /images/works/2023-logicard-duel/3.png
  - /images/works/2023-logicard-duel/4.png
  - /images/works/2023-logicard-duel/5.png
  - /images/works/2023-logicard-duel/6.png
  - /images/works/2023-logicard-duel/7.png
  - /images/works/2023-logicard-duel/8.png
  - /images/works/2023-logicard-duel/9.png
industry: "Games"
roles:
  - "PO"
  - "Development"
---

## Overview

A card adventure game that grew out of simple poker-style higher-card logic.

## Business Problem

A plain higher-card game gives players little reason to keep playing.

## Discovery

- The higher-card mechanic alone gives little motivation to replay
- Goal: add growth and collection on top of simple rules

## Proposed Solution

Bring in RPG elements: players defeat enemies, win loot and experience, and level up their characters, which builds interest in playing.

### Key Features

- Game flow logic design and development
- Front-end visual design and development
- NPC logic design and development
- Deployment and maintenance

## Architecture

- A Vue front-end game, with Cloudflare Workers providing back-end features and assets stored in Cloud Storage

## Implementation

- Design of the game flow and NPC behavior logic

## Challenges & Trade-offs

- Serverless (Cloudflare Workers) instead of self-hosted servers: lower operating cost, but its execution limits must be respected

## Evaluation & Results

- Not yet measured: there is currently no traceable quantitative data.

## Demo

- Live demo: [https://logicard-duel.pages.dev](https://logicard-duel.pages.dev){:target="_blank"}
- Source code: [GitHub](https://github.com/gkfat/logicard-duel){:target="_blank"}
- Screens: see the image list below

## Lessons Learned

- In game design, verify that the core loop is fun first, then expand the content
