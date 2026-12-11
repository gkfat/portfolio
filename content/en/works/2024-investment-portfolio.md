---
title: Personal investment portfolio performance app
slug: 2024-investment-portfolio
description: Record personal trades, track portfolio performance and follow live market quotes.
tech:
  - Vue
  - TypeScript
  - Vuetify
  - Redis
  - Postgres
  - Nest.js
  - Google OAuth
  - Grafana Cloud / Loki logs
  - Swagger
  - Render
year: 2024
github: https://github.com/gkfat/gk-app
type: side_project
images:
  - /images/works/2024-investment-portfolio/1.png
  - /images/works/2024-investment-portfolio/2.png
  - /images/works/2024-investment-portfolio/3.png
  - /images/works/2024-investment-portfolio/4.png
  - /images/works/2024-investment-portfolio/5.png
  - /images/works/2024-investment-portfolio/6.png
  - /images/works/2024-investment-portfolio/7.png
  - /images/works/2024-investment-portfolio/8.png
industry: "Personal finance"
roles:
  - "PO"
  - "Development"
---

## Overview

A personal investment portfolio performance app for recording trades, tracking performance and following live market quotes.

## Business Problem

Individual investors need to record trades in one place to see portfolio performance and live market quotes.

## Discovery

- When trade records are scattered, overall portfolio performance is hard to calculate
- Live market quotes are needed to know current performance

## Proposed Solution

Build a full-stack application with members and role permissions: calculate portfolio performance from trade records and connect to live financial quotes.

### Key Features

- Membership system
- RBAC role and permission management
- Portfolio management
- Trade record management
- Live financial quotes
- Auditing / operation logs
- IAM / roles and permissions management

## Architecture

- A Vue front end with a Nest.js API, data in Postgres and Redis as a cache
- Google OAuth sign-in, with RBAC controlling permissions
- Grafana Cloud / Loki collects logs, Swagger generates API docs, and it is deployed on Render

## Implementation

- Portfolio performance is calculated from trade records
- RBAC and IAM role and permission management, with audit records of operations (auditing)
- Live-quote integration and caching

## Challenges & Trade-offs

- Live quotes are cached in Redis: fewer external API calls, at the cost of a short delay in quotes

## Evaluation & Results

- Not yet measured: there is currently no traceable quantitative data.

## Demo

- Source code: [GitHub](https://github.com/gkfat/gk-app){:target="_blank"}
- Screens: see the image list below

## Lessons Learned

- Adding audit records and centralized logging even in a personal project helps practice production-grade observability
