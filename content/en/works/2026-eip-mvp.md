---
title: EIP internal approval system (MVP)
slug: 2026-eip-mvp
description: An enterprise intranet MVP built from the simplest core features of a spec that still run end to end: employee sign-in, departments and job titles, adjustable role permissions, a sequential-approval petition flow with in-app notifications, and an audit log.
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
- **Stack**: Nuxt 4 (SPA) + Vuetify 3, a Nitro API backend and Firestore for storage (no ORM).

## Discovery

- **Roles**: employees (file petitions and approve ones assigned to them), managers (approve, view people and organization), admins (maintain people and organization and role permissions, see all petitions) and superadmin (all permissions).
- **Deliberately left out (for a production version)**: attachments, Excel import / export, co-signing and forwarding, conditional routing and multiple flows, flow versions, multi-department membership, offboarding handover, email / Teams notifications, SSO, printing / PDF.

## Proposed Solution

Make the petition a sequential approval flow derived automatically from the organization structure, and let permissions be adjusted live in the back office.

### Feature tour

The screenshots below show, in order: sign-in, dashboard, new petition, approval slip, moving to the next stage after approval, pending items, all petitions, org chart, job titles, employees, personal permissions, role permission matrix, audit log and the forced first-login password change.

- Sign-in and accounts
  - Employee number + password (scrypt hashing, httpOnly cookie, 8 hours); a first-login password change is forced
  - Three consecutive failures from one IP lock it for 30 minutes (stored in the database); sign-ins and sign-outs are logged; disabled accounts cannot sign in
- Dashboard and pending items
  - Counts of petitions waiting for me, mine in approval and mine approved, plus recent notifications
  - A side panel collects petitions awaiting my approval, unread notifications and account-security hints (for example still using the initial password)
- Petitions
  - Create a petition (numbered `SP` + date + sequence); on submit the approval slip is generated as direct manager upward → department head → superadmin, skipping the applicant and duplicates, and submission is blocked when there is no approver
  - The slip shows each stage's status and comment; the assigned approver can approve or send back with a comment, the applicant can withdraw, and authorized users can approve on someone's behalf
  - Lists are split into mine, waiting for me and all petitions, with keyword and number search; regular users see only petitions they filed or take part in
- In-app notifications: sent automatically on submission, when it is the next person's turn, and on approval, rejection or withdrawal; the home page shows the unread count and list
- Organization: a department org chart (collapsible, click a node for details, with child-department, own-staff and total-staff counts) with a list view; deleting a department is a soft delete, staff become unassigned, child departments move up one level and historical petitions keep the original department name
- Job titles: maintain titles, grades and the manager flag, with headcount per title for the employee form
- Employees: create and edit, reset password, department, direct manager, role and title; status is not-yet-started / active / left (the first and last cannot sign in or be placed in an approval path); the list shows start date with tenure and last sign-in, and filters by status, department and title
- Role permissions: a matrix of the four roles superadmin / admin / manager / user against permission codes, grouped, where each permission can be toggled and takes effect immediately (superadmin is locked so nobody locks themselves out); an individual can also be set to inherit / force allow / force deny, with effective permissions = role + allow − deny
- Audit log: records changes to departments, employees, titles, role permissions and petitions with the actor, searchable by type and keyword, visible to admin and above by default

## Architecture

- `app/`: Nuxt SPA (pages, layouts, middleware, composables)
- `server/api/`: Nitro API (auth, users, departments, roles, petitions, dashboard, notifications)
- `server/utils/`: Firestore data layer, passwords and tokens, permission checks, Zod validation, login throttling
- Data lives in Firestore: uniqueness (employee number, email, department code, title) is checked in transactions through index documents; notifications are a sub-collection under each user; a petition's approval stages and events are embedded in the petition document
- There are no joins: the server loads small collections (employees, departments, titles, roles) and combines them in memory, assuming a few hundred people

## Implementation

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

- The console requires sign-in; there is no public demo URL.
- Demo flow: an employee files a petition → the IT manager approves → the general manager approves → closed, and the applicant gets an in-app notification.
