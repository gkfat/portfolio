---
title: Punch-in QR code generator
slug: 2025-punch-qrcode-generator
description: A small tool that generates OTP codes on a timer and uses them to generate punch-in QR codes.
tech:
  - Vue
  - TypeScript
  - Vuetify
year: 2025
github: https://github.com/gkfat/punch-qrcode-generator
url: https://punch-qrcode-generator.pages.dev
type: work
images:
  - /images/works/2025-punch-qrcode-generator/1.png
industry: "Internal enterprise (attendance punch-in)"
roles:
  - "Development"
---

## Overview

A small tool that generates OTP codes on a timer and uses them to generate punch-in QR codes.

## Business Problem

- Punch-in needs QR codes that cannot be reused, since a static QR code is easy to photograph and misuse

## Discovery

- Punch-in is finally completed in LINE LIFF, so the QR code must lead to the right LIFF link

## Proposed Solution

Generate an OTP code on a timer from a secret, generate the QR code from the OTP, and assemble a link to LINE LIFF to complete the punch-in.

### Key Features

- Generate an OTP code from a secret
- Generate a QR code from the OTP code
- Assemble a link to LINE LIFF to complete the punch-in

## Architecture

- A front-end-only tool: generates the OTP from a secret, then the QR code and LIFF link

## Implementation

- The OTP code rotates on a timer, and the QR code updates with it

## Challenges & Trade-offs

- A time-based OTP makes the QR code expire on schedule, improving security, at the cost of needing accurate device time

## Evaluation & Results

- Not yet measured: there is currently no traceable quantitative data.

## Demo

- Live demo: [https://punch-qrcode-generator.pages.dev](https://punch-qrcode-generator.pages.dev){:target="_blank"}
- Source code: [GitHub](https://github.com/gkfat/punch-qrcode-generator){:target="_blank"}
- Screens: see the image list below

## Lessons Learned

- Even small tools need a security model thought through first, such as the risk of a QR code being photographed
