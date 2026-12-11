---
title: "Atrustek Fintech SaaS: personal finance advisory website"
slug: 2019-atrustek-web
description: A personal financial advisory website covering everything from KYC analysis to stock and forex portfolio management.
tech:
  - Angular
  - TypeScript
year: 2021
type: work
url: https://www.atrustek.com/cis/home
images:
  - /images/works/2019-atrustek-web/1.png
  - /images/works/2019-atrustek-web/2.png
  - /images/works/2019-atrustek-web/3.png
  - /images/works/2019-atrustek-web/4.png
industry: "Fintech (personal finance advisory)"
roles:
  - "PM"
  - "Development"
---

## Overview

A personal financial advisory website covering everything from KYC analysis to stock and forex portfolio management.

## Business Problem

Individual investors need to complete risk assessment (KYC), research investments and manage their own portfolios on one platform.

## Discovery

- Users are individual investors who need to complete KYC, research securities and manage a portfolio on one platform
- The existing site needed multi-language support, which its architecture made hard to extend
- Scope limit: simulated trading only, no real orders

## Proposed Solution

Built on a membership system, integrating a stock screener, simulated portfolio trading and a forum, and restructuring the multi-language architecture.

### Key Features

- Membership system
- Multi-language refactoring
- Forum
- Stock screener
- Simulated portfolio trading
- Deployment and maintenance

## Architecture

- An Angular SPA front end that fetches membership, screener and portfolio data through APIs
- The membership system is the shared foundation of the feature modules (forum, screener, simulated trading)

## Implementation

- Multi-language refactoring: copy was pulled out into locale files, so adding a language does not require changing components
- The condition combinations and result presentation of the stock screener

## Challenges & Trade-offs

- The multi-language work was a full refactor rather than page-by-page patches: higher up-front cost, but lower cost to add languages and maintain later

## Evaluation & Results

- Not yet measured: there is currently no traceable quantitative data.
- Known status: the website is live.

## Demo

- Live site: [https://www.atrustek.com/cis/home](https://www.atrustek.com/cis/home){:target="_blank"}
- Screens: see the image list below

## Lessons Learned

- Multi-language support should be planned at the start of a project; refactoring afterwards costs far more than designing it in from the beginning
