---
layout: ../../layouts/CaseStudy.astro
order: 1
group: featured
toc: true
category: Enterprise software · Shipping and finance
title: Invoicing platform for a global shipping line
shortTitle: PIL invoicing
headline: Designing a global invoicing platform from scratch, with the client in the room.
summary: Lead and only designer on a new invoicing and receipting platform for Pacific International Lines (PIL), a Singapore-based shipping line, from requirement workshops to 30+ prototype screens.
company: Coforge, for Pacific International Lines (PIL)
period: In progress
role: Lead (and only) UI/UX designer
tools: Claude, Claude Code, HTML/CSS prototypes
cover: /images/pil/hero.webp
coverAlt: Simplified redraw of a desktop invoicing dashboard in PIL blue, with summary cards and an invoice table
contributions:
  - Requirement workshops
  - Workflow design
  - Information architecture
  - Layout exploration
  - Multilingual and right-to-left design
  - AI-assisted prototyping
seoTitle: "Global Shipping Invoicing Platform UX | Badal Ranjan"
seoDescription: "How Badal Ranjan, lead designer at Coforge, is designing a global invoicing platform for Pacific International Lines through workshops and clickable prototypes."
ogImage: /og/pil.jpg
---

<p class="note">The platform is still being built. The sample screens come from my clickable workshop prototype and use dummy data. The diagrams are simplified redraws.</p>

## At a glance

I’m the only designer on a new platform that will handle invoicing, receipts and cash matching for Pacific International Lines (PIL), a container shipping line based in Singapore. I started from nothing: no existing design, no design team, and a four-week requirement workshop in Singapore coming up.

- **My role:** lead and only UI/UX designer, working with Coforge’s business analysts, architects and PIL’s finance and operations teams.
- **What I did:** reviewed the workshop plan, represented UI/UX in the Singapore workshops, and designed 30+ desktop screens as a clickable prototype.
- **Where it stands:** workshops finish in December 2026, then the screens move into build.

## The problem

PIL bills customers in many countries, and each one has its own tax rules, invoice fields and e-invoicing portals. Today that work is spread across older agency systems, spreadsheets and email. The brief describes the cost: invoices with mistakes, disputes, late payments and, in the worst case, cargo held at a port until a bill is sorted out.

The new platform has to automate as much of that as possible, and give people a clear place to step in when something goes wrong.

<figure class="wide-fig"><img src="/images/pil/lifecycle.svg" alt="Eight steps from shipment data to charges, invoice, e-invoicing, payment, matching, cargo release and finance" width="1200" height="520" loading="lazy" decoding="async" /></figure>

Most of the work happens automatically. The design challenge is the part that doesn’t: the exceptions, approvals and checks where a person has to understand a problem quickly and fix it.

## Before the workshops

Coforge shared the workshop plan with me before it went to PIL and asked for UI/UX input. I went through it session by session and sent back the gaps I found:

- **No time with real users.** The plan covered business rules but had no session to watch the people who would use the screens every day.
- **Layouts locked too early.** Some sessions asked for screen layouts to be agreed before the rules behind them were settled.
- **No session for exceptions.** Error handling came up in many sessions but was never discussed as one topic, even though it is where most of the design work sits.

## Prototyping in the room

Seven workshop sessions included a live demo of screens. Instead of static mockups, I built a clickable prototype, so PIL’s teams could react to something that behaved like the real product. I vibe-coded it with Claude, which meant feedback from one session could be on screen for the next.

<figure class="wide-fig"><img src="/images/pil/loop.svg" alt="A loop: workshop session, rules captured, prototype updated with Claude, shown back in the next session" width="1200" height="360" loading="lazy" decoding="async" /></figure>

The prototype grew to 30+ screens. The platform is desktop only, so every screen is designed for 1920 × 1080:

| Area | What the screens cover |
| --- | --- |
| Operations | A cockpit of exceptions, charge processing, integration monitoring, document intake |
| Invoicing | Invoice list, split billing, manual invoices, invoice previews, credit notes |
| Disputes and tax | Container-fee dispute approvals, e-invoicing exceptions |
| Cash and collections | Receipts, cash matching, small short-payment tolerance and cargo release, statements and aging, credit limits |
| Master data | Customers, charges, contracts, countries, currencies, cities, ports, tax and exchange rates |
| Control | Approvals inbox, enquiry, reconciliation, month-end close, reports |

It also has global search, light and dark modes, and four languages.

## Sample screens

Three screens from the workshop prototype, with dummy data. Select a screen to see it full size.

<figure class="wide-fig">
  <a href="/images/pil/sample-home.webp" target="_blank" rel="noopener" aria-label="Open full-size screen"><img src="/images/pil/sample-home.webp" alt="Home dashboard for a billing executive in India, showing invoiced, ready and blocked bills of lading by vessel, system health alerts and what is blocking invoices" width="1456" height="835" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Home.</strong> A billing executive sees today’s vessels, how many bills are invoiced, ready or blocked, and what needs fixing first, from missing data to a delayed exchange rate.</figcaption>
</figure>

<figure class="wide-fig">
  <a href="/images/pil/sample-invoice-list.webp" target="_blank" rel="noopener" aria-label="Open full-size screen"><img src="/images/pil/sample-invoice-list.webp" alt="Invoice list with tabs for ready to invoice and invoices, filters, and a table of invoices with e-invoice, payment and finance posting status" width="1456" height="835" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Invoice list.</strong> One list for finding and acting on invoices, after the separate hub was merged in. Each row shows its e-invoice, payment and finance posting status at a glance.</figcaption>
</figure>

<figure class="wide-fig">
  <a href="/images/pil/sample-rule-engine.webp" target="_blank" rel="noopener" aria-label="Open full-size screen"><img src="/images/pil/sample-rule-engine.webp" alt="Business rule engine listing rules grouped by invoice creation, validation and payment, with trigger event, scope, country, priority, status and effective date" width="1495" height="808" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Business rule engine.</strong> Rules are grouped by what they do, with country differences flagged in line. This is version 8 of the screen, one of the three I took to review.</figcaption>
</figure>

## Key decisions

<div class="decisions">

<div class="decision">
  <h3>Explore four layouts before agreeing on one</h3>
  <dl>
    <div><dt>Problem</dt><dd>The invoice list and master-data screens are lists people will work in every day, and a layout agreed in a workshop is hard to change later.</dd></div>
    <div><dt>Reasoning</dt><dd>I built four working versions of the same list: generate inside the list, a separate generate page, list with a detail panel, and work queues. Comparing real options is faster than debating one.</dd></div>
    <div><dt>Trade-off</dt><dd>More design time up front, and more screens to keep in step.</dd></div>
    <div><dt>User benefit</dt><dd>PIL’s teams compare working layouts instead of imagining them. I shortlisted two to show first.</dd></div>
  </dl>
</div>

</div>

<figure class="wide-fig"><img src="/images/pil/layouts.svg" alt="Four wireframe layouts: A generate inside the list, B separate generate page, C list with detail panel, D work queues. C and D are marked as shortlisted." width="1200" height="400" loading="lazy" decoding="async" /></figure>

<div class="decisions">

<div class="decision">
  <h3>Merge the invoices hub into the invoice list</h3>
  <dl>
    <div><dt>Problem</dt><dd>An early version had a separate hub page for invoices next to the invoice list. People had two places to look for the same thing.</dd></div>
    <div><dt>Reasoning</dt><dd>Folding the hub into the list gives invoices a single entry point.</dd></div>
    <div><dt>Trade-off</dt><dd>The list has to handle more states without feeling crowded.</dd></div>
    <div><dt>User benefit</dt><dd>One place to find, check and act on an invoice, and one less screen to learn.</dd></div>
  </dl>
</div>

<div class="decision">
  <h3>Design for four languages and right-to-left from day one</h3>
  <dl>
    <div><dt>Problem</dt><dd>The platform serves teams in around 45 countries. Adding languages after the layouts are built usually breaks them.</dd></div>
    <div><dt>Reasoning</dt><dd>English, Chinese, Spanish and Arabic were in the prototype from the start, including invoices and PDFs. In Arabic, the whole interface mirrors.</dd></div>
    <div><dt>Trade-off</dt><dd>Every component has to work in both directions, and Chinese and Arabic PDFs needed a separate way to render their characters.</dd></div>
    <div><dt>User benefit</dt><dd>Teams outside English-speaking countries can review the real experience now, not a promise for later.</dd></div>
  </dl>
</div>

</div>

<figure class="wide-fig"><img src="/images/pil/rtl.svg" alt="Two wireframes side by side: an English layout with the menu on the left, and the Arabic layout mirrored with the menu on the right" width="1200" height="440" loading="lazy" decoding="async" /></figure>

<div class="decisions">

<div class="decision">
  <h3>Show country rules side by side</h3>
  <dl>
    <div><dt>Problem</dt><dd>Invoice rules change by country: freight invoices, container fees, what goes on the printed invoice. Spread across documents, the differences were easy to miss.</dd></div>
    <div><dt>Reasoning</dt><dd>My manager asked for one consolidated template: countries as rows and each type of variation as a column.</dd></div>
    <div><dt>Trade-off</dt><dd>A wide table that needs careful scanning, instead of a short page per country.</dd></div>
    <div><dt>User benefit</dt><dd>The team can compare countries at a glance and spot gaps early.</dd></div>
  </dl>
</div>

</div>



## Details that matter

- **Rule engine, narrowed down.** I explored eight versions of the business-rule screen, then cut them to three for review so the discussion stayed focused.
- **Mandatory fields from the source.** Required fields follow PIL’s own function lists, so nothing on screen is a guess.
- **Labels that say what happens.** “E-mail / Post” sends an invoice to a third-party or government portal, not to a postbox. Every portal stays available to choose, with no set-up per customer.
- **One-page invoices.** Invoice PDFs fit on one page when the content allows, because a second page with two lines on it helps no one.
- **Consistent patterns.** New screens follow the same rules as existing ones, down to where the action column sits in a table.

## What’s next

Workshops wrap up in December 2026, and the agreed screens then move into build: first with sample data, then with real invoice data from PIL’s operations system.
