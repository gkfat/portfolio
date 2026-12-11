---
title: "Taiwan Aerial Photography Foundation newsletter"
slug: 2021-cpf-edm
description: Email-newsletter (EDM) template layout for a foundation.
tech:
  - HTML
year: 2021
type: work
github: https://github.com/gkfat/cpf-edm
url: https://demo-cpf-edm.pages.dev/edm.html
images:
  - /images/works/2021-cpf-edm/1.png
  - /images/works/2021-cpf-edm/2.png
industry: "Non-profit (newsletter)"
roles:
  - "Development"
---

## Overview

Email-newsletter (EDM) template layout for a foundation.

## Business Problem

The newsletter needs a template with a stable layout that can be reused.

## Discovery

- The newsletter must render correctly in different email clients and be reusable

## Proposed Solution

Slice and lay out the EDM template, with a previewable demo.

### Key Features

- EDM template layout

## Architecture

- A plain HTML template, using table layout and inline styles for email-client compatibility

## Implementation

- Slicing was done with email-compatible table layout

## Challenges & Trade-offs

- Table layout instead of modern CSS layout: more verbose code, but the best compatibility across email clients

## Evaluation & Results

- Not yet measured: there is currently no traceable quantitative data.

## Demo

- Live demo: [https://demo-cpf-edm.pages.dev/edm.html](https://demo-cpf-edm.pages.dev/edm.html){:target="_blank"}
- Source code: [GitHub](https://github.com/gkfat/cpf-edm){:target="_blank"}
- Screens: see the image list below

## Lessons Learned

- Email environments differ greatly from ordinary web pages, so confirm the target email clients first
