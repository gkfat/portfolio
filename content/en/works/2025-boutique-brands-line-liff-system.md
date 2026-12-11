---
title: Marketing system for several boutique brands
slug: 2025-boutique-brands-line-liff-system
description: Helping develop system features needed for marketing.
tech:
  - React
  - TypeScript
  - Node.js
  - Firebase
  - Line Liff
  - AppSmith
year: 2025
type: work
industry: "Boutique retail (brand marketing)"
roles:
  - "Development"
---

## Overview

Developing system features needed for marketing for several boutique brands.

## Business Problem

Brands need marketing interactions through LINE LIFF and a back office, such as wallpaper collections, appointments and key visuals.

## Discovery

- Several brands need to interact with customers through LINE: wallpaper collections, appointments and key-visual display
- Brand teams need to maintain content in the back office themselves

## Proposed Solution

Split into three modules — wallpaper cabinet, appointments and key visual — each made of a server API, back-office maintenance and a LINE LIFF front end.

### Key Features

- Wallpaper cabinet module
  - Back office maintains wallpaper series; customers collect series in LINE LIFF
- Appointment module
  - Staff-side binding and customer notes, customer-side registration and booking
- Key visual module
  - Back office maintains key visuals; LINE LIFF shows the current one

## Architecture

- React / LINE LIFF front ends with a Node.js server, with data in Firebase
- The back office is built with AppSmith so brand teams can maintain content
- The wallpaper cabinet, appointment and key-visual modules each consist of an API, a back office and a LIFF app

## Implementation

- Modular split so different brands can combine features as needed

## Challenges & Trade-offs

- The back office uses the low-code tool AppSmith: internal admin screens are delivered quickly, at the cost of less customization flexibility

## Evaluation & Results

- Not yet measured: there is currently no traceable quantitative data.

## Lessons Learned

- When several brands share a system, modules and configuration are more efficient than customizing for each brand
