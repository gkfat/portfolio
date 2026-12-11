---
title: Ticket vending machine interface
slug: 2025-ticket-vending-machine-interface
description: A ticket machine interface integrating a BFF and on-premises services.
tech:
  - Angular
  - TypeScript
year: 2025
order: 2
type: work
industry: "Self-service ticketing (physical ticket machines)"
roles:
  - "Development"
---

## Overview

A ticket machine interface that runs on a touchscreen, integrating a BFF back end, on-premises services and several kinds of hardware, and supporting offline and voice purchase.

## Business Problem

The machine has to handle purchase, collection, payment and printing in a single interface with many flow branches, integrating the BFF, on-premises services and hardware such as the cash unit and card reader; it must also keep serving when the network is down.

## Discovery

- Many flow branches: purchase, collection, payment and printing
- It integrates the BFF, on-premises services and hardware such as the cash unit and card reader
- It must keep serving when the network is down

## Proposed Solution

Rebuild the interface with Angular 19, interact with on-premises services through a WebView and integrate the BFF data flow; control the complex flow systematically, and use a Service Worker and an offline module to guarantee a degree of offline operation.

::tvm-actors
::

### Key Features

- Online ticket purchase and collection
- Cash and card payment, and printing
- Offline purchase, with data uploaded once the connection returns
- Voice purchase
- Multi-language and sound effects
- Machine modes for maintenance and testing
- End-to-end integration flow tests written with Playwright

## Architecture

### Core flows

::tvm-flows
::

### System notes

- The Angular interface interacts with on-premises services through a WebView and integrates the BFF data flow; a Service Worker and an offline module support offline purchase

## Implementation

- Systematic control of the many-branch purchase flow
- Offline purchase, with data uploaded once the connection returns
- End-to-end integration flow tests written with Playwright

## Challenges & Trade-offs

- Supporting offline purchase improves availability, at the cost of handling data re-upload and consistency

## Evaluation & Results

- Not yet measured: there is currently no traceable quantitative data.
- Known status: integration flows are covered by Playwright end-to-end tests.

## Lessons Learned

- For systems integrated with hardware, end-to-end tests and a machine test mode are the key to stable delivery
