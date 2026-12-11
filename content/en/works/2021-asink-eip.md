---
title: "Asink EIP: internal enterprise portal"
slug: 2021-asink-eip
description: A company-internal portal connected to the factory ERP, giving quick visibility into work-order progress and production-line staffing.
tech:
  - Angular
  - TypeScript
  - Python
  - MariaDB
year: 2022
type: work
industry: "Manufacturing (factory internal management)"
roles:
  - "PO"
  - "Development"
---

## Overview

A company-internal portal connected to the factory ERP system.

## Business Problem

Management needs quick visibility into work-order progress and production-line staffing.

## Discovery

- Users are management and staff of each department, who need real-time work-order progress and line staffing
- The data source is the existing factory ERP; the portal does not replace the ERP and only integrates and presents its data

## Proposed Solution

Build an internal portal connected to the factory ERP, presenting work-order progress and staffing in one place, with account permissions and department management.

### Key Features

- Account and permission system
- Department management
- File upload management
- PMC management
- Cron jobs
- Deployment and maintenance

## Architecture

- An Angular front end with a Python back end, storing data in MariaDB
- The back end connects to the factory ERP for work-order data and syncs it periodically with cron jobs
- Account permissions and department management control which data is visible

## Implementation

- ERP data is synced periodically by cron jobs, so the front end never queries the ERP directly
- Feature permissions are controlled by department and role

## Challenges & Trade-offs

- Scheduled sync instead of real-time ERP queries: it lowers the load on the ERP, at the cost of some sync delay in the data

## Evaluation & Results

- Not yet measured: there is currently no traceable quantitative data.

## Lessons Learned

- When integrating an existing enterprise system, clarifying who owns the data and how often it syncs matters more than interface design
