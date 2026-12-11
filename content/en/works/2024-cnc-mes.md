---
title: CNC MES system
slug: 2024-cnc-mes
description: An MES control console that integrates machining, manufacturing and production management; the shop floor scans QR codes to log data into the console and track work orders in real time.
tech:
  - Vue
  - TypeScript
  - Vuetify
year: 2024
order: 1
type: work
images:
  - /images/works/2024-cnc-mes/1.jpg
  - /images/works/2024-cnc-mes/2.jpg
  - /images/works/2024-cnc-mes/3.jpg
industry: "Manufacturing (CNC machining)"
roles:
  - "Requirements discussion and analysis"
  - "Development"
featured:
  order: 1
  context: "At a CNC machining shop, quotations, orders, purchasing and shop-floor production all need to be traced down to each work order."
  problem: "Shop-floor progress depended on manual reporting, so management could not see the status of each work order in real time."
  outcome: "Shop-floor QR code logging and real-time work-order tracking are implemented; quantified results are not yet measured."
  capabilities:
    - "Workflow Automation"
    - "Admin Dashboard"
    - "Accounts and permissions"
  mockup:
    desktop: "/images/works/2024-cnc-mes/1.jpg"
---

## Overview

A control console that integrates MES (machining, manufacturing and production management), covering the full management flow from customers and parts to quotations, orders, purchasing and production tracking.

## Business Problem

Production status on the shop floor has to be reported to the console in real time before management can see the progress of each work order.

## Discovery

- Stakeholders: management (tracks progress) and shop-floor staff (report production)
- Current state: progress relied on manual reporting, so information was delayed and easy to miss
- Constraint: operation on the floor must be simple and cannot add much input burden

## Proposed Solution

Shop-floor staff scan a QR code to log data into the console, and management tracks work-order status in real time, digitizing shop-floor production information.

::cnc-mes-actors
::

### Key Features

- Accounts and permissions
- Customer and supplier management
- Parts management
- Quotation, order and purchase-order management
- MES management (QR code logging, work-order tracking)

## Architecture

### Core flow

::cnc-mes-flow
::

### System notes

- One process card runs through quotation, production and shipping; the floor scans a QR code at each station, and the console compiles them into a progress board

## Implementation

- QR code scanning replaces manual entry, lowering the cost of reporting on the floor
- Data is linked across quotations, orders, purchase orders and work orders

## Challenges & Trade-offs

- QR code scanning was chosen over integrating automated equipment: it is cheap to adopt and needs no changes to floor equipment, at the cost of still requiring people to scan

## Evaluation & Results

- Not yet measured: there is currently no traceable quantitative data.

## Demo

- Screens: see the image list below

## Lessons Learned

- The key to digitizing the shop floor is lowering the barrier to operate; process design matters more than the number of features
