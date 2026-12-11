---
title: "Pomodoro focus timer"
slug: 2026-pomodoro
description: A front-end-only Pomodoro web app with custom focus and break times, automatic phase switching, focus mode, several alert sounds and system notifications, and a calendar plus daily timeline to review focus records.
tech:
  - Vue
  - TypeScript
  - Vuetify
  - Vite
  - Vitest
year: 2026
github: https://github.com/gkfat/pomodoro
url: https://pomodoro.gkgkdesign.workers.dev/
type: side_project
images:
  - /images/works/2026-pomodoro/1.jpg
  - /images/works/2026-pomodoro/2.jpg
  - /images/works/2026-pomodoro/3.jpg
  - /images/works/2026-pomodoro/4.jpg
  - /images/works/2026-pomodoro/5.jpg
  - /images/works/2026-pomodoro/6.jpg
  - /images/works/2026-pomodoro/7.jpg
industry: "Productivity tools"
roles:
  - "UI/UX design"
  - "Development"
---

## Overview

A front-end-only Pomodoro web app with custom focus and break times, automatic phase switching, focus mode, several alert sounds and system notifications, and a calendar plus daily timeline to review focus records.

## Business Problem

The Pomodoro timers on the market are either overloaded with features or too bare.

## Discovery

- Existing Pomodoro timers are either overloaded or too bare
- Constraint: no account and no back end, with data stored in the browser

## Proposed Solution

Build a focus timer that “works as soon as you open it, reminds you when it ends and shows results afterwards”. A front-end-only SPA with all data in browser localStorage, needing no account or back end.

### Key Features

- Timer: focus and break switch automatically, and returning to the tab after it was in the background or the computer slept corrects the time immediately
- Custom times: both focus and break times are adjustable, with a 10-second test mode
- Focus mode: only the clock is left on screen, with different tones for focus and break
- Phase-end reminders: an in-page visual cue, an alert sound and a system notification, and a failure in any channel does not affect the others
- Focus records: a calendar overview and a daily timeline that count only fully completed focus sessions
- Responsive layout: three columns on desktop, bottom navigation on mobile, and PWA support

## Architecture

- A front-end-only SPA (Vue + Vuetify) with data in localStorage and PWA support

## Implementation

- The timer state machine lives in a single engine, invalid transitions are always rejected, and the UI never changes the countdown directly
- Remaining time is calculated from the end timestamp, so it does not drift when the browser throttles timers
- localStorage content is always treated as untrusted: it is validated field by field on read, and corrupted or older data degrades gracefully
- Spec-driven development with OpenSpec, and Vitest unit tests for the timer engine, settings, statistics and reminder logic

## Challenges & Trade-offs

- Data lives only in the browser: zero operations and no sign-in, at the cost of no cross-device sync

## Evaluation & Results

- Not yet measured: there is currently no traceable quantitative data.
- Known status: the timer engine, settings, statistics and reminder logic all have Vitest unit tests.

## Demo

- Live site: [https://pomodoro.gkgkdesign.workers.dev/](https://pomodoro.gkgkdesign.workers.dev/){:target="_blank"}
- Source code: [GitHub](https://github.com/gkfat/pomodoro){:target="_blank"}
- Screens: see the image list below

## Lessons Learned

- Browser timers get throttled, so timing should be calculated from timestamps instead of accumulated
