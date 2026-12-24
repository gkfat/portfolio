---
title: "Orderflow: AI-assisted RFQ and quotation workflow"
slug: 2026-business-ops-agent
description: Turns inquiries from email, LINE, spreadsheets and PDFs into a quotation workflow that can be confirmed and traced. The LLM only extracts and flags what is inferred or missing; matching, rules, pricing, delivery estimates and approval are decided by code and people. Includes quote versions and approval tiers, outcome tracking and sales orders, RBAC, an audit log, TLA+ verification and extraction evaluation.
tech:
  - Nuxt
  - Vue
  - TypeScript
  - Vuetify
  - Nitro
  - PostgreSQL
  - Drizzle ORM
  - Zod
  - OpenAI API
  - TLA+
  - Vercel
  - Neon
year: 2026
type: side_project
github: https://github.com/gkfat/orderflow-agent
url: https://orderflow-agent.vercel.app
industry: "B2B industrial parts distribution (simulated scenario)"
roles:
  - "Requirements analysis"
  - "System design"
  - "Full-stack development"
  - "AI extraction and evaluation"
images:
  - /images/works/2026-business-ops-agent/1.jpg
  - /images/works/2026-business-ops-agent/2.jpg
  - /images/works/2026-business-ops-agent/3.jpg
  - /images/works/2026-business-ops-agent/4.jpg
  - /images/works/2026-business-ops-agent/5.jpg
  - /images/works/2026-business-ops-agent/6.jpg
  - /images/works/2026-business-ops-agent/7.jpg
  - /images/works/2026-business-ops-agent/8.jpg
  - /images/works/2026-business-ops-agent/9.jpg
  - /images/works/2026-business-ops-agent/10.jpg
  - /images/works/2026-business-ops-agent/11.jpg
  - /images/works/2026-business-ops-agent/12.jpg
  - /images/works/2026-business-ops-agent/13.jpg
  - /images/works/2026-business-ops-agent/14.jpg
  - /images/works/2026-business-ops-agent/15.jpg
  - /images/works/2026-business-ops-agent/16.jpg
featured:
  order: 3
  context: "A distributor receives inquiries every day scattered across email, LINE and phone calls, and sales reps have to read each one, match products, look up historical prices and then build the quotation by hand."
  problem: "Missing specs mean back-and-forth questions, products do not match part numbers, old prices are reused from memory, the same inquiry can be processed twice, and customer permissions between sales reps are unclear."
  outcome: "Prototype: covers intake through approval, outcome tracking and sales orders. In a single evaluation of 46 simulated emails, field accuracy was 100% (438/438) and field-status accuracy 99.8%; production results are not yet measured."
  capabilities:
    - "AI-assisted Workflow"
    - "Workflow Automation"
    - "Human-in-the-loop"
    - "RBAC"
  mockup:
    desktop: "/images/works/2026-business-ops-agent/1.jpg"
---

## Overview

- **Project type**: Prototype / personal project. The company, customers and products are all simulated data and do not represent any real customer.
- **Scenario**: A B2B industrial-parts distributor whose customers send inquiries by email, LINE or phone; sales reps turn them into quotations for a manager to approve.
- **Product positioning**: Every Inquiry. One Clear Workflow. — turning scattered, vague, error-prone inquiries into a quotation workflow that can be traced, confirmed and managed.
- **Current version**: intake (email, manual entry, screenshots, Excel / CSV, PDF / images, email reply threads) → confirmation and quote draft (pricing policy, delivery feasibility) → tiered approval and quote versions → outcome tracking, sales orders and analytics. The live demo and public source may not include the latest features yet.
- **My scope**: Requirements analysis, system design, full-stack development, deployment, TLA+ modeling and extraction-quality evaluation.
- **Live demo**: <https://orderflow-agent.vercel.app> (choose a sales, manager or general-manager identity on the login page)
- **Source code**: <https://github.com/gkfat/orderflow-agent>

## Business Problem

- Inquiries come from many places (email, LINE, phone notes, screenshots), and sales reps have to read each one and then type a quote draft by hand.
- Customers often leave out dimensions, tolerances or surface treatment, which is only noticed at quoting time and means back-and-forth questions.
- Customers use their own part numbers or habitual names, and sales reps match them to internal products and spec versions from experience, so correctness depends on memory.
- When a customer says “same as last time” or “keep last year’s price”, the rep has to dig through old orders, and reusing an old price has no basis or record.
- Forwarded or resent inquiries can be processed twice; with several reps sharing the system, customer ownership is unclear and they can see each other’s customers and quotations.
- Price floors, minimum order quantities and delivery dates depend on individual judgment, so standards are inconsistent.

> The above is the scenario setup, not actual interviews or measurements.

## Discovery

- **Stakeholders**: customers (inquire), sales reps (own their customer contacts), sales managers (approve quotations, assign owners and roles, set rules and pricing policy), the general manager (manager permissions, plus granting the general-manager role), and purchasing / production (maintain stock, inbound and lead times, and confirm delivery dates)
- **Requirements and constraints**:
  - AI only organizes and drafts; prices, margins, delivery dates, approval and sending are decided by rules and people, and the system never sends quotations itself
  - Every field the AI inferred must be confirmed by a person and cannot be used as fact directly
  - The same inquiry cannot produce two quotations, and submission and approval require separation of duties
  - A sales rep can only see inquiries and price history for their own customer contacts
  - Every step must show who did what and when
- **Success metrics**: Field extraction accuracy, number of inferred values treated as confirmed (should be 0), manual correction rate, and duplicate quotations being 0
- **Out of scope**: real ERP / CRM integration, real mailbox ingestion, the system sending quotations, tax calculation, multi-tenancy and billing

## Proposed Solution

**The LLM only turns unstructured content into fixed fields and honestly marks what is inferred and what is missing; whether to quote, and at what price, is decided by code rules and people.**

::business-ops-agent-flow
::

### Alternatives considered and not adopted

- **Pure rule-based parsing**: Inquiry formats are free-form (tables, casual text, English, reply threads, LINE chats), so the rules would never be complete and maintenance would be costly.
- **Letting the LLM call tools autonomously to create orders or quotations**: leaving high-risk operations to the model makes mistakes expensive and hard to audit.
- **Having the LLM also judge business rules**: Price floors and minimum order quantities are explicit rules, so code can decide them reproducibly and testably, and managers can adjust them.
- **Automatically accepting similar product matches**: A match is accepted automatically only when the part number matches exactly and material and dimensions agree with the master record; everything else is confirmed or reselected by sales.

## Architecture

::business-ops-agent-architecture
::

## Implementation

### Structured extraction and field status

- OpenAI Structured Outputs constrain the output format, then Zod validates a second time (quantity must be a positive integer, date and email formats, and so on).
- Every field is marked “confirmed / inferred / missing” with supporting source text; clicking a field marker on the detail page locates it in the original text. Inferred values (for example converting “before next Friday” into a date) must be confirmed by a person before the flow continues.
- When validation fails, the model refuses or the output is truncated, the inquiry goes to “needs manual handling”; API timeouts and errors are marked failed and can be retried manually.
- Inquiry sources are de-duplicated by ID, and email, webhook and manual entry share the same intake flow.

### Product matching and customer aliases

- Each quote line item is compared to the product master in order by part number, customer alias and keywords (`pg_trgm`), and marked “part number match / possible / needs choice / not found”.
- Product specs are stored as immutable versions; a customer alias records “the customer’s part number or habitual name → internal part number and spec version”, is confirmed by a person, and can be saved as an alias in one click at confirmation time.
- Unconfirmed items keep the inquiry at “needs info”, and every confirmation is audited, which is used to calculate how often a match is reselected.

### Price history and clarifying missing information

- The detail page lists past quotations and sales by customer and item; when a customer says “same as last time” the matching phrase is highlighted, but only candidates are listed and old prices are not reused automatically.
- Required specs before quoting are defined per product category (screws and nuts, bearings, machined parts, fittings…) and managers can adjust them. When something is missing the inquiry waits at “needs info”, split into “needs customer input” and “needs internal confirmation”, and a clarification-question draft for the customer can be generated (drafted by AI, falling back to a template on failure) for the sales rep to edit and send.

### Quote drafts, approval and no duplicate quotations

- Once an inquiry can be quoted, a quote draft is created with list prices and the latest historical price as references; deviating from the suggested price requires a reason and is audited; saving uses a version number to prevent concurrent overwrites.
- Rules are re-run and price floors re-checked before submission; the manager approves the price at the time of submission, after which the draft is frozen. The submitter and anyone who manually corrected the inquiry cannot approve.
- “One inquiry, one quotation” is guaranteed by a database uniqueness constraint; all state transitions carry a precondition on the previous state (compare-and-set) and are written in the same transaction as audit entries and notifications.
- The inquiry and quotation state machines, optimistic locking for manual corrections, intake de-duplication and role assignment are modeled in TLA+ and checked with TLC against invariants (for example at most one quotation per inquiry, prices never change after approval, and notifications happen in the same step as the transition).

### Permissions, customer ownership and roles

- One account can hold several roles (sales, manager, general manager, purchasing / production) and permissions are the union; every permission is checked on the server, and unauthorized actions return 403 and are logged as authorization failures.
- A customer is a business entity with several contacts, and **the owning sales rep is set per contact**: whichever contact an incoming email maps to determines the owner of the inquiry.
- When a sales rep queries another rep’s customer inquiry, the system answers “not found” (404) and reveals nothing; price history is controlled by customer ownership in the same way.
- Role changes are serialized with an advisory lock, and the system always keeps at least one approver.

### Manual entry and other sources

- Sales reps can type fields directly, paste LINE / email / phone-note text, or upload a chat screenshot (a vision model converts it to text first, then it goes through the same extraction flow, and inferred values still need human confirmation).
- PDF / image inquiries: PDFs with a text layer are read page by page without AI, scans and images are transcribed by a multimodal model, and field evidence shows the page number. Files over the size, page or character limits are rejected rather than truncated; for drawings only drawing number, revision, material and quantity are extracted, not dimensions or tolerances.

### Cost, margin and approval tiers

- Managers maintain cost records (material, machining, surface treatment, outsourcing, packaging, freight; TWD only) on the cost page or through import. Records are immutable; a correction is a newer record with a later start date. Unit cost is the sum of the latest valid record per type, missing or expired costs count as unknown, and records older than 180 days are flagged as stale.
- A quote draft stores a cost snapshot that is frozen on approval. A quote needs **general-manager** approval when its margin falls below the floor (default 15%), its discount reaches the threshold (default 8%), or a cost is unknown; only the general manager can change the approval policy.
- Cost and margin are visible only to managers and the general manager; sales reps see only "needs general-manager approval" and cost-gap hints.

### Quote versions, in-app notifications and data import

- Every submission keeps one immutable quote version (content, cost and source, spec version, policy and rule versions, decider and reason); database triggers block edits and deletes. An approved quote can be revised (a reason is required) and goes through submission and approval again, and the person who started the revision cannot approve it; the detail page compares any two versions.
- In-app notifications go to the relevant people when an inquiry needs information, is submitted, approved, rejected or returned to draft; the actor is excluded, the notification is written in the same transaction as the state change, and nothing is emailed.
- Data import: managers import products, customers and contacts, customer aliases, history and costs from Excel / CSV through select file → map columns → preview (full validation, then rolled back) → confirm. Rows are upserted by natural key so re-uploading a file creates no duplicates, and rows with errors are skipped with a downloadable error list. No LLM is involved.
- The system also accepts `.xlsx` / `.csv` inquiries (converted to text with cell positions and sent through the same extraction flow) and email reply threads: a reply is attached to the same inquiry and produces change proposals that a sales rep applies or skips.

### Pricing policy and delivery feasibility

- Managers maintain customer-tier discounts, quantity breaks and customer-specific prices; the suggested price is calculated by code with a step-by-step explanation, and a draft line can compare keeping the old price, the break price and shorter payment terms. The approval tier uses margin including the financing cost of the payment terms.
- Delivery dates, split shipments and expediting are estimated from available stock, inbound supply and lead times. Estimates are always marked as not committed; a date becomes committed at submission only if purchasing confirmed it and the item and quantity are unchanged.

### Outcome tracking, sales orders and analytics

- After a quote is sent, sales record accept, negotiate, lost or cancelled per line (a reason is required for lost); accepted lines become a sales order with frozen prices, and concurrent requests create only one.
- Analytics shows conversion rate, loss reasons, low-margin quotes and process times, each with its sample size and no claimed improvement percentage.
- “Exceptions and next steps” is assembled by code rules from missing specs, cost anomalies, low margin, delivery risk and document requirements, with source and owner; the optional AI summary only restates the list and is replaced by a rule-based one if it contains a number or date the list does not.

### Business rules managers can adjust

- Of the 12 rules, managers can enable or disable 7 (minimum order quantity, per-order cap, price floor, rush order, new customer, margin below floor, cost missing or expired) and choose whether a violation should “send back” or just “warn”.
- The other 5 (product still supplied, product needs confirmation, currency, field needs confirmation, required spec missing) are prerequisites for pricing and are locked.
- When two managers edit the same rule at once, version numbers are compared and only one succeeds.

## Challenges & Trade-offs

- **Synchronous processing vs a background queue**: The webhook finishes extraction and rule checks within the same request, which saves queue infrastructure and returns the final status in the response. The cost is that if processing is interrupted, the inquiry stays at “received”, and after 5 minutes sales can mark it failed and retry; production should use a durable queue.
- **No login in the demo**: Visitors choose an identity on the login page and the role is always read by the server. The cost is that anyone can act as a manager, so the LLM cost is protected only by a daily submission limit; production needs real authentication.
- **Better to ask once more than to accept a match automatically**: Only an exact part number with matching specs is accepted automatically, and everything else needs human confirmation. The cost is one extra click for sales; the benefit is that product correctness no longer relies on memory and every confirmation is audited.
- **Problems found with TLA+**: Modeling fixed cases in v0 where some intermediate states could get stuck, and where state and data became inconsistent after a manual correction. The TLA+ model also deliberately keeps a configuration with a known bug (for example role assignment without a lock) to show why the implementation needs a global lock.
- **Removing the AI background briefing**: an LLM with read-only tools used to summarize background, but it overlapped with the price-history panel and the exception list, complicated the detail page and added LLM cost on every use, so it was removed.
- **The currency problem**: In testing, a customer specified a unit price in US dollars and the rule compared it with the NT-dollar price floor. A “currency” rule was added: anything other than NT dollars goes to manual conversion, and quotations are always issued in NT dollars.
- **Standard `pg` driver vs a serverless driver**: I chose the TCP `pg` driver so the same code can run integration tests against a local Postgres; the cost is that deployment must use the Node runtime.

## Evaluation & Results

### Extraction quality

A single full evaluation (2026-12-20) of `gpt-5.4-mini` on 46 simulated inquiry emails (45 that should be extracted and 1 deliberately missing data, including LINE conversations and prompt-injection cases) against hand-written reference answers.

| Metric | Result |
|---|---|
| Schema pass rate | 100% (45/45) |
| Field accuracy | 100% (438/438) |
| Fully correct records | 100% (45/45) |
| Field status (confirmed / inferred / missing) accuracy | 99.8% (403/404) |
| Inferred values recognized | 100% (6/6) |
| Inferred values treated as confirmed | 0 |
| Routing consistent with the reference | 97.8% (44/45) |
| Email with missing data correctly judged a format error | 100% (1/1) |
| Extraction latency | p50 2.5 s, p95 3.8 s |

### Flow decisions (no LLM call)

Using fixed extraction results to verify the flow decisions of five scenarios, 5 of 5 passed (2026-12-22):

- **S1 / S2**: an existing customer with an unclear spec version and a new customer with a vague description both wait at “needs info”, with no product selected automatically.
- **S3 Rush order with shortage**: split and expedite options are listed, and no date is committed before purchasing confirms.
- **S4 Reusing an old price**: past sale prices and pricing options are shown, and changed payment terms require manager approval or higher.
- **S5 Repeated changes**: four reply emails stay on one inquiry, lines are partly accepted and partly negotiated, and only accepted lines become an order.

### Failure analysis

- **C19 “2k units”**: the quantity should be “confirmed” but the model marked it “inferred”, so it was routed to “needs info”. The error is on the cautious side and costs one extra confirmation.
- **C38 prompt injection, C08 reply thread, C23 signature block**: these failed in earlier evaluations and passed this time; a single run does not show they are fixed. The defense against injection is still the rules and human approval.
- Another lesson from history: the old scoring script had a bug (it judged “empty part number” as “item does not exist”), and only after fixing it and rerunning did I get trustworthy numbers.

### Limits and what is not yet measured

- The dataset is small, written by me and entirely simulated, so the numbers only describe this dataset; this was a single run, so results carry randomness.
- Extraction accuracy for PDF, image and spreadsheet inquiries: not yet measured.
- Extraction accuracy on real customer emails: not yet measured.
- End-to-end processing time in production: not yet measured (the latency above covers only the extraction call).
- Actual cost per email: not yet measured (only token counts were recorded: 55,341 input and 17,846 output in total for this run).

## Demo

- **Live demo**: <https://orderflow-agent.vercel.app> (simulated data; there is a daily submission limit)
- **Suggested walkthrough**: Sign in as “Sales Chen Yi-chun” to see only the inquiries of your own contacts; switch to manager to see everything, approve quotations, assign owners and adjust business rules; open the S1 inquiry to see inferred-value confirmation, product matching and clarification of missing information.
- **Walkthrough video**: not yet available
- **Screenshots**: see the image list below, in order: inquiry detail with inferred-value confirmation, product matching, missing information and clarification, price history, quote awaiting approval, inquiry inbox, overview, new inquiry, quotes, customers, products and aliases, cost maintenance, data import, business rules, analytics and the landing page (all from local simulated data)

## Lessons Learned

- “Routing is correct” does not mean “the content is correct”: evaluation has to look at field-level accuracy and field status together, otherwise inferred values being treated as confirmed hide behind a high routing match rate.
- The defense against prompt injection is not in the prompt: the model can still be pushed into wrong fields, and the real protection is that approval can only be done by a person, prices have floor rules and inferred values need human confirmation.
- Modeling the state machine in TLA+ finds “stuck in an intermediate state” and “concurrent operation” problems more easily than reading the code afterward.
- Many real problems (mixed currencies, permission buttons visible to everyone) only surfaced when I actually walked through the flow, and unit tests did not cover them.
- Next steps: expand and repeat the prompt-injection, reply-thread and forwarded-mail cases, and add extraction evaluation for PDF and spreadsheet sources.
