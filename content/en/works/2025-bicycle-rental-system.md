---
title: Bicycle rental system development
slug: 2025-bicycle-rental-system
description: A complete bicycle rental system including an admin console, a station platform, a customer app and LINE LIFF.
tech:
  - React
  - TypeScript
  - Node.js
  - Firebase
  - Line Liff
  - FCM
year: 2025
order: 1
type: work
industry: "Transport rental (bicycle rental)"
roles:
  - "Development"
---

## Overview

A complete bicycle rental system including an admin console, a station platform, a customer app and LINE LIFF.

## Business Problem

Rental operations need the admin console, stations and customer app to work together to manage vehicles, business hours, permissions and sales.

## Discovery

- Stakeholders: the operations console, station staff and renting customers
- Rental operations need consistent data across the admin console, stations and customer app

## Proposed Solution

A complete system made of an admin console, a server, a station platform and a customer app: the server provides the API and RBAC permissions, the console manages operational settings, and the station platform handles on-site sales and notifications.

### Key Features

- Admin console
  - Permission settings, business-hours management, system settings and vehicle management
  - Dashboard performance optimization
  - Unlimited-stock products
- Server
  - RBAC-based permissions
  - Business hours, system settings and vehicle management
- Station platform
  - Push notifications and the FCM registration flow
  - Product reports
  - Selling unlimited-stock products

## Architecture

- React front ends (admin console, station platform, customer app, LINE LIFF) with a Node.js server
- Firebase stores the data, and FCM sends push notifications to stations
- The server provides the API and RBAC permissions

## Implementation

- RBAC-based permissions
- The FCM registration and push flow
- Dashboard performance optimization

## Challenges & Trade-offs

- Several clients share one server and permission model: highly consistent, but every permission change must be assessed for its impact on each client

## Evaluation & Results

- Not yet measured: there is currently no traceable quantitative data.

## Lessons Learned

- For multi-client systems, define the shared permission and data model first, then build each client’s interface
