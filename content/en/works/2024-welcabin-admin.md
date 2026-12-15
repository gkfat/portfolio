---
title: Accessible ride-dispatch system integration
slug: 2024-welcabin-admin
description: An accessible ride-dispatch system. Passengers book through LINE LIFF, and requests go straight to the admin console where they are dispatched together with phone orders from the office, closing the information gap.
tech:
  - Vue
  - TypeScript
  - Vuetify
  - Line Liff
year: 2026
url: https://admin-web-welcabin.rickson.com.tw
type: work
images:
  - /images/works/2024-welcabin-admin/3.png
  - /images/works/2024-welcabin-admin/4.png
  - /images/works/2024-welcabin-admin/2.png
  - /images/works/2024-welcabin-admin/1.png
  - /images/works/2024-welcabin-admin/5.png
  - /images/works/2024-welcabin-admin/6.png
  - /images/works/2024-welcabin-admin/7.png
  - /images/works/2024-welcabin-liff/1.png
  - /images/works/2024-welcabin-liff/2.png
  - /images/works/2024-welcabin-liff/3.png
  - /images/works/2024-welcabin-liff/4.png
  - /images/works/2024-welcabin-liff/5.png
  - /images/works/2024-welcabin-liff/6.png
industry: "Long-term-care transport (ride dispatch)"
roles:
  - "Development"
  - "UI / UX design (LINE LIFF side)"
featured:
  order: 2
  context: "A long-term-care transport operator: passengers book themselves through LINE while the office takes phone orders, and trips are then scheduled centrally."
  problem: "Booking requests arrive through several channels with scattered information, so the operator struggles to control and schedule trips centrally."
  outcome: "A long-term engagement with ongoing expansion (AI scheduling, rehabilitation-ride booking, passenger check-in), with an online demo; quantified results are not yet measured."
  capabilities:
    - "System Integration"
    - "LINE LIFF"
    - "Dispatch workflow design"
  mockup:
    desktop: "/images/works/2024-welcabin-admin/3.png"
    mobile: "/images/works/2024-welcabin-liff/3.png"
---

## Overview

A long-term engagement: building an accessible ride-dispatch system that combines LINE LIFF and an admin web app for a long-term-care transport operator. Passengers book themselves through LINE LIFF, the office dispatches centrally in the admin console, and both sides share the same dispatch order.

## Business Problem

Long-term-care ride requests come through several channels (passengers submitting themselves and the office taking phone orders). Information is scattered, so the operator struggles to control and schedule trips centrally.

## Discovery

- Stakeholders: passengers and family (book), office dispatchers (dispatch) and drivers (carry out tasks)
- Current state: LIFF submissions and phone orders were scattered across channels, making missed dispatches and missed confirmations easy
- Requirement: all requests in one dispatch list

## Proposed Solution

- Passengers book through a LINE LIFF form, and requests go straight to the console, closing the information gap
- For phone orders, the console creates the dispatch order on behalf of the caller, in the same list as LIFF submissions
- A dashboard proactively lists orders that need handling, lowering the risk of missed dispatches and confirmations

::welcabin-actors
::

### Key Features

- Passenger side (LINE LIFF)
  - Self-service booking, supporting one-time and recurring bookings, several contacts and multi-leg trips
  - Order lookup
- Admin console
  - Dispatch-order management: create, dispatch, reassign and track status
  - A dashboard reminds staff of pending items
  - Master data: clients, drivers and vehicles, address book
- The full order lifecycle: intake, fare estimate, dispatch, ride, payment, driver settlement and subsidy claims through to close
- External integration: fare estimation
- Driver side (LINE LIFF): task list
- AI scheduling: import orders, set vehicle types and booking preferences, plan routes automatically, review on a map and timeline, and download the schedule
- Rehabilitation-ride booking: booking by the service desk, by passengers and by proxies, with time-slot seat holds
- Passenger check-in: scan a code without registering, informed consent and family trip tracking
- Several operating units share the same codebase

## Architecture

### Core flows

::welcabin-flows
::

### System notes

- The passenger LINE LIFF and the admin console share the same dispatch order, and an external system provides fare estimation

## Implementation

- Phone orders are created in the console on the caller’s behalf, in the same list as LIFF submissions
- The dashboard proactively lists orders to handle, lowering the risk of missed dispatches
- Several operating units share the same codebase

## Challenges & Trade-offs

- The passenger side uses LINE LIFF instead of a standalone app: no installation and close to how long-term-care users already behave, at the cost of being limited by the LINE platform

## Evaluation & Results

- Not yet measured: there is currently no traceable quantitative data.
- Known status: a long-term engagement whose features keep expanding.

## Demo

- Admin console: [admin-web-welcabin.rickson.com.tw](https://admin-web-welcabin.rickson.com.tw){:target="_blank"}
- LINE LIFF booking: [welcabin-line.rickson.com.tw](https://welcabin-line.rickson.com.tw){:target="_blank"}
- Screens: see the image list below

## Lessons Learned

- The key to multi-channel intake is a single source of truth, so every request lands in the same dispatch order
