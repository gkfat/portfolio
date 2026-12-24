---
title: EIP internal approval system (MVP)
slug: 2026-eip-mvp
description: An approval system MVP with no workflow to configure: the sign-off path follows the organization chart, is previewed before submission, and supports reminders, resubmission and delegate reassignment, plus staff and organization management, adjustable role permissions, in-app notifications and an audit log.
tech:
  - Nuxt
  - Vue
  - TypeScript
  - Vuetify
  - Nitro
  - Firestore
  - Firebase
  - Zod
year: 2026
type: side_project
url: https://eip-mvp--eip-mvp-19fda.asia-east1.hosted.app
images:
  - /images/works/2026-eip-mvp/1.jpg
  - /images/works/2026-eip-mvp/2.jpg
  - /images/works/2026-eip-mvp/3.jpg
  - /images/works/2026-eip-mvp/4.jpg
  - /images/works/2026-eip-mvp/5.jpg
  - /images/works/2026-eip-mvp/6.jpg
  - /images/works/2026-eip-mvp/7.jpg
  - /images/works/2026-eip-mvp/8.jpg
  - /images/works/2026-eip-mvp/9.jpg
  - /images/works/2026-eip-mvp/10.jpg
  - /images/works/2026-eip-mvp/11.jpg
  - /images/works/2026-eip-mvp/12.jpg
  - /images/works/2026-eip-mvp/13.jpg
  - /images/works/2026-eip-mvp/14.jpg
  - /images/works/2026-eip-mvp/15.jpg
  - /images/works/2026-eip-mvp/16.jpg
  - /images/works/2026-eip-mvp/17.jpg
industry: "Enterprise internal management (EIP)"
roles:
  - "Requirements analysis"
  - "System design"
  - "Full-stack development"
  - "Deployment"
---

## Overview

- **Project type**: Personal project / MVP; all demo data is fictional.
- **Scope**: From an EIP phase-one spec, the simplest core features that still run end to end: sign-in and accounts, organization and departments, role permissions, petition creation with sequential approval, and in-app notifications.
- **Positioning**: The way the organization is arranged is the way approvals run.
- **Stack**: Nuxt 4 (SPA) + Vuetify 3, a Nitro API backend and Firestore for storage (no ORM).

## Discovery

- **Roles**: employees (file petitions and approve ones assigned to them), managers (approve, view people and organization), admins (maintain people and organization and role permissions, see all petitions) and superadmin (all permissions).
- **Deliberately out of scope (left for a production version)**: file attachments, Excel import / export, co-signing and forwarding, conditional branching and multiple flows, flow versioning, multiple department assignments, work handover on resignation, email / Teams notifications, SSO, printing / PDF.

## Proposed Solution

Make the petition a sequential approval flow derived automatically from the organization structure, and let permissions be adjusted live in the back office.

### Feature tour

The screens are in the image list below, in order: visitor landing page, sign-in, dashboard, new petition, approval column, next step after approval, rejected and resubmit, to-do panel, all petitions, organization tree, titles and grades, staff, personal permissions, role permission matrix, audit log, profile and first-time password change.

- Landing page and demo accounts: visitors see the highlights and a link to try it; the sign-in page lists demo accounts that fill in on click, including a read-only one that can view the permission matrix and audit log but not change them
- Sign-in and accounts
  - Employee number and password (scrypt hashes, httpOnly cookie, 8 hours); the initial password must be changed on first sign-in
  - Three consecutive failures from one IP lock it for 30 minutes, with the state stored in the database; sign-ins and sign-outs are logged; disabled accounts cannot sign in
- Dashboard and to-do panel
  - Counts of petitions waiting for me, in progress and approved, plus recent notifications
  - A side panel collects petitions to approve, unread notifications and account security hints (such as still using the initial password)
- Petitions
  - A petition has a type and a title (numbered `SP` + date + sequence). The path is generated as “direct managers upward → department head”, skipping yourself and duplicates; it is previewed before submission, and submission is blocked when there is no approver
  - The approval column shows each step’s status, comment and how long the current step has been waiting; the current approver approves or returns it, the applicant can send a reminder or withdraw, and a returned or withdrawn petition can be edited and resubmitted; authorized users can sign on someone’s behalf
  - If an approver is disabled or has resigned, the pending step goes to their delegate, otherwise up the manager chain; if the applicant resigns, petitions in progress are voided
  - Lists for “mine”, “waiting for me” and “all”, with type filter and keyword search; regular users see only petitions they filed or approve
- In-app notifications on submission, next step, approval, return, withdrawal and reminder
- Departments: a collapsible tree with node details, or a list; deletion is soft, and past petitions keep the original department name
- Titles and grades: maintain titles, grades and managerial flags, with headcount
- Staff: create and edit, reset password, department, direct manager, delegate, role and title; status is not started / active / resigned (only active staff can sign in and appear in approval paths), filterable by status, department and title
- Role permissions: a matrix of superadmin / admin / manager / user against permission codes, each switchable with immediate effect (superadmin is locked); one person can also be set to inherit / force allow / force deny, so effective permission = role + allow − deny
- Profile: your own employment details and effective permissions
- Audit log: changes to departments, staff, titles, role permissions and petitions with who made them, searchable by type and keyword

## Architecture

- `app/`: Nuxt SPA (pages, layouts, middleware, composables)
- `server/api/`: Nitro API (auth, users, departments, roles, petitions, dashboard, notifications)
- `server/utils/`: Firestore data layer, passwords and tokens, permission checks, Zod validation, login throttling
- Data lives in Firestore: uniqueness (employee number, email, department code, title) is checked in transactions through index documents; notifications are a sub-collection under each user; a petition's approval stages and events are embedded in the petition document
- There are no joins: the server loads small collections (employees, departments, titles, roles) and combines them in memory, assuming a few hundred people

## Implementation

- The petition state machine is modeled in TLA+ (`tla/`)
- A reminder endpoint notifies the approver when a step waits more than 24 hours; it needs a secret and Cloud Scheduler, and the schedule is not enabled on the live demo
- Every write API validates its payload with Zod (petition content is capped at 5,000 characters), and the backend checks permissions per API call without trusting the front end
- Login throttling is per source IP; behind a reverse proxy the trusted proxy depth must be set, otherwise everyone looks like one IP
- Tests isolate data with a collection-name prefix, separate from real data, with a cleanup script
- Deployed on Firebase App Hosting, scaling to zero when idle

## Challenges & Trade-offs

- **Firestore directly, no ORM**: no joins or cross-collection constraints, so uniqueness is maintained with index documents in transactions and lists are combined in memory, which only suits a few hundred people.
- **Capped search range**: with a keyword, the audit log searches only the latest 2,000 records and all petitions only the latest 1,000.
- **Sequential approval, no conditional routing**: the route is derived from the org structure, so different flows by amount or type are not possible (listed for a production version).

## Evaluation & Results

- Not yet measured: there are no real users or quantitative data; this is a demo MVP.

## Demo

- **Live demo**: <https://eip-mvp--eip-mvp-19fda.asia-east1.hosted.app> (fictional data; click a demo account on the sign-in page to fill it in; the first load after idling takes a few seconds)
- **Walkthrough**: an employee files a petition → the IT manager approves → the general manager approves → closed, and the applicant is notified.
