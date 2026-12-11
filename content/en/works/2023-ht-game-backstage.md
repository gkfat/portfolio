---
title: Full-stack back office for a game project
slug: 2023-ht-game-backstage
description: A game operator's back office covering members, items and campaign control, plus scheduled services for managing campaign status in real time.
tech:
  - Vue
  - TypeScript
  - Vuetify
  - Node.js
  - Redis
  - Mysql
  - MongoDB
  - Firebase
  - ELK
type: work
year: 2024
order: 2
images:
  - /images/works/2023-ht-game-backstage/1.png
  - /images/works/2023-ht-game-backstage/2.png
industry: "Game operations"
roles:
  - "Development"
---

## Overview

A game operator's back office covering members, items and campaign control, plus scheduled services.

## Business Problem

The operations team needs to manage the status of campaigns in real time.

## Discovery

- Users are the game operations team, who manage members, items and campaigns and need real-time campaign status
- Campaigns are time-bound, so their status must switch automatically on a schedule

## Proposed Solution

Build a full-stack back office with account permissions, member and item management, campaign settings and reports, and scheduled services for recurring jobs and system maintenance.

### Key Features

- Account and permission system
- Game and member management
- Campaign settings, item settings and reports
- Marquee announcement management
- Accounting reports
- Cron jobs and maintenance schedules
- Deployment and maintenance

## Architecture

- A Vue back office with Node.js services
- Data spread across MySQL, MongoDB, Redis and Firebase, with logs centralized in ELK
- Scheduled services (cron jobs) handle campaign status switching and system maintenance

## Implementation

- The permission system controls which functions operators can use
- Scheduled services handle campaign and maintenance jobs periodically

## Challenges & Trade-offs

- Several databases each do what they are best at, which adds flexibility but also operational and data-consistency complexity

## Evaluation & Results

- Not yet measured: there is currently no traceable quantitative data.

## Demo

- Screens: see the image list below

## Lessons Learned

- Time-bound operational features need observable schedules and logs so problems can be traced quickly
