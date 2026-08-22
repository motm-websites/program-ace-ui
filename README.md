# PSEO Agent Redesign

PSEO Agent — UI-Only Product Redesign

You are working on an existing production PSEO Agent application.

The GitHub repository is already connected.

1. SOURCE OF TRUTH — READ THIS FIRST

The GitHub organization is:

motm-websites

The repository that must be synchronized with this Lovable project is:

motm-websites/pseoAgent-private

Do NOT connect to, recreate, replace, or use a different repository.

The existing project architecture has already been audited.

The real application structure is:

pseoAgent-private/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── src/                    ← REAL DEPLOYED FRONTEND / UI
├── server/                 ← PRODUCTION BACKEND
│   ├── index.js
│   ├── lib/
│   ├── routes/
│   └── pseo/               ← REAL PSEO PIPELINE
└── supabase/
    └── schema.sql


Important architecture facts:

src/ is the actual deployed frontend.

server/ is the actual production backend.

server/pseo/ contains the real PSEO pipeline.

server/index.js is the backend/PM2 entry point.

The frontend communicates with the backend through HTTP/API calls.

supabase/schema.sql represents the database schema.

The root-level pseo/ directory is a duplicate and is NOT the active PSEO implementation.

client/ is a dead duplicate frontend and is NOT the deployed application.

temp_upload/ and other excluded artifacts are not part of the real application.

Treat the existing repository architecture as authoritative.

2. CRITICAL RULE: UI/UX ONLY

This is a STRICT UI/UX redesign task.

Your job is to make the existing PSEO Agent look and feel like a polished, modern, production-grade SaaS product.

You are NOT being asked to rebuild the application.

You are NOT being asked to improve backend architecture.

You are NOT being asked to create new APIs.

You are NOT being asked to change business logic.

You are NOT being asked to change database behavior.

YOU MAY MODIFY ONLY THE FRONTEND/UI LAYER

Primarily:

src/


You may modify frontend components, layouts, styling, visual hierarchy, spacing, typography, navigation presentation, responsive behavior, frontend states, icons, cards, tables, charts, buttons, forms, empty states, loading states, and other visual/UI implementation details required to create the new experience.

3. ABSOLUTELY READ-ONLY

Treat the following as READ-ONLY unless a frontend import requires understanding them:

server/
server/pseo/
server/index.js
server/lib/
server/routes/
supabase/schema.sql
.env
.env.example
deployment configuration
PM2 configuration
Caddy configuration
GitHub Actions/deployment configuration
database schema
API contracts
authentication logic


DO NOT modify these.

DO NOT refactor them.

DO NOT rewrite them.

DO NOT replace them with mock implementations.

DO NOT change their data structures.

DO NOT change API endpoints.

DO NOT change API request or response contracts.

DO NOT change authentication.

DO NOT change Supabase schema.

DO NOT create new backend endpoints.

DO NOT move backend functionality into the frontend.

DO NOT add a new backend.

4. NEVER BREAK EXISTING FUNCTIONALITY

Before changing the UI, inspect the existing frontend carefully.

Understand:

current routes

current pages

current components

current API calls

current data flow

current navigation

current forms

current tables

current PSEO workflows

current loading states

current error states

current project state

current page-generation workflow

current publishing workflow

Preserve all existing functionality.

If a feature already works, keep it working.

If the current UI is ugly or outdated, redesign its presentation without changing what the feature actually does.

Do not remove functionality simply because it is inconvenient to style.

Do not invent fake functionality.

Do not replace real data with hardcoded demo data.

5. PRODUCT DESIGN GOAL

Transform PSEO Agent into a product that visually feels like a serious SaaS PSEO / SEO Engineering platform.

The product should communicate:

Programmatic SEO + automation + scale + intelligence + engineering

It should NOT look like:

a generic CRUD dashboard

a basic admin panel

a student project

a template website

a generic AI chatbot

an overly colorful startup landing page

The product should look credible enough for:

SaaS companies

agencies

SEO teams

growth teams

marketplaces

startups

enterprise users

technical SEO professionals

The overall experience should make a user immediately understand:

“This is a serious platform for researching, planning, generating, managing, and scaling programmatic SEO pages.”

6. DESIGN REFERENCES

Use these products as product/design references:

Primary reference — PSEO Builder

Use PSEO Builder as the strongest reference for the PRODUCT EXPERIENCE and PSEO mental model.

Reference:

https://www.pseo.nl/builder

Important ideas to take inspiration from:

build once → scale many pages

page/template systems

structured programmatic workflows

content/data/template relationships

publishing workflow

visual clarity

professional SaaS feel

strong product hierarchy

showing scale without overwhelming the user

Do NOT clone their branding, logo, exact UI, copy, or proprietary design.

Use the underlying product design principles.

Secondary reference — Semrush

Use Semrush as a reference for:

dashboard hierarchy

project-centric navigation

information density

SEO metrics

opportunity discovery

health/status indicators

prioritized actions

tables

filters

reports

analytical widgets

clear navigation between overview and detailed tools

Reference:

https://www.semrush.com/

Again, do NOT copy Semrush branding or exact layouts.

We want the product quality and information architecture, not a clone.

7. CORE VISUAL DIRECTION

Create a modern B2B SaaS interface.

Visual characteristics:

clean

premium

technical

intelligent

spacious

data-oriented

highly readable

polished

trustworthy

modern

slightly futuristic but NOT gimmicky

Use a restrained visual system.

Avoid excessive gradients.

Avoid excessive glassmorphism.

Avoid huge decorative illustrations inside the application.

Avoid unnecessary animations.

Avoid giant rounded cards everywhere.

Avoid rainbow colors.

Avoid visual noise.

The interface should feel engineered rather than decorative.

8. INFORMATION ARCHITECTURE

Preserve all existing routes and functionality, but reorganize the VISUAL EXPERIENCE where possible so the application feels like one coherent SaaS platform.

The main application shell should have:

Left sidebar

Create a professional persistent application sidebar.

Suggested conceptual structure:

Workspace

Overview

Projects

PSEO

PSEO Plans

Pages

Page Generation

Templates / Configuration if already present

Publishing

Publishing / Deployments

Integrations if already present

Insights

Analytics / Performance if already present

SEO Health / Status if already present

System

Settings

IMPORTANT:

Only expose navigation items for functionality that already exists in the application.

Do NOT create fake pages merely to fill the sidebar.

If an existing feature has a different name, preserve its functionality but present it consistently.

9. TOP APPLICATION BAR

Create a polished top bar containing appropriate existing context such as:

current project/workspace

breadcrumbs

page title

contextual actions

notifications/status if already supported

user/profile menu if already supported

The top bar should visually establish context without becoming crowded.

10. DASHBOARD / OVERVIEW EXPERIENCE

If an existing dashboard/overview page exists, redesign it to feel like a genuine SEO operations dashboard.

The first screen should answer:

What is happening?

What has been generated?

What needs attention?

What is performing?

What can I do next?

Use a hierarchy similar to modern SEO platforms:

Primary KPI row

Use existing real data where available.

Potential concepts:

Total projects

Pages generated

Pages published

Pages pending

Generation status

Publishing status

SEO health/status

Growth/performance

DO NOT invent metrics if the application does not currently have the underlying data.

If a metric does not exist, do not fabricate it.

11. ACTION-ORIENTED DASHBOARD

The dashboard should not just display numbers.

Introduce clear visual prioritization:

Needs attention

Show existing errors, incomplete workflows, failed generation, publishing issues, or other actionable states if available.

Recent activity

Use existing activity/data if available.

PSEO workflow status

Visually communicate the state of the user's current PSEO process.

The goal is:

Understand → Decide → Act

rather than simply:

Look at numbers.

12. PSEO WORKFLOW VISUALIZATION

This is extremely important.

PSEO Agent should visually communicate the programmatic SEO lifecycle.

Where the existing application supports these stages, represent them as a clear workflow:

Research
   ↓
Plan
   ↓
Configure
   ↓
Generate
   ↓
Review
   ↓
Publish
   ↓
Monitor


Do not invent backend functionality.

This is a UI representation of existing workflows.

Use a clean progress/step system rather than decorative graphics.

The current active stage should be visually obvious.

Completed stages should look completed.

Pending stages should look pending.

Failed stages should be clearly distinguishable.

13. PSEO PLAN EXPERIENCE

For existing PSEO plan screens, make the interface feel like a professional planning workspace.

Prioritize:

plan identity

target

configuration

page type

variables

data

estimated/actual scale where real data exists

generation status

publishing status

Use structured sections instead of one giant form.

Where appropriate, use:

step indicators

section headers

cards

tabs

tables

expandable configuration sections

clear primary actions

The user should always understand:

What am I configuring?

What will this generate?

What happens next?

14. PAGE MANAGEMENT

Existing PSEO page management should feel like a professional content operations system.

Use a clean data table where appropriate.

Support visually:

status

page title

URL/path

generation state

publishing state

updated date

actions

Use:

status badges

compact action menus

search

filters

pagination if already supported

bulk-selection UI if already supported

Do NOT add functionality that the backend does not support.

15. PAGE DETAIL / EDITOR

For existing page detail/editor screens:

Create a strong workspace layout.

Potential structure:

Page identity / breadcrumb

------------------------------------------------
Status / actions
------------------------------------------------

Main content/editor area      Side information panel
                             
                              Status
                              SEO information
                              Generation state
                              Publishing state
                              Metadata


Use the existing data.

Do not change how the editor saves data.

The visual experience should feel closer to a professional content/SEO operations tool than a basic form.

16. TABLE DESIGN

Tables are important for this product.

Create professional SaaS tables with:

strong column hierarchy

readable row density

hover states

status badges

subtle separators

clear alignment

appropriate truncation

tooltips where necessary

sticky headers where useful

responsive behavior

Do not make tables excessively spacious.

Do not make them visually cramped.

Aim for high information density while remaining readable.

17. STATUS SYSTEM

Create a consistent status language across the entire UI.

Examples:

Draft

Ready

Generating

Generated

Publishing

Published

Failed

Pending

Completed

Active

Inactive

Only use statuses that correspond to existing application states.

Use consistent visual treatment throughout the entire application.

18. FORMS

Redesign existing forms.

Use:

clear labels

helper text

logical grouping

appropriate input widths

validation feedback

clear primary CTA

secondary/cancel actions

meaningful section headings

Avoid giant forms where everything looks equally important.

Create visual hierarchy.

19. LOADING / EMPTY / ERROR STATES

This is mandatory.

Every existing major UI state should look intentional.

Improve:

Loading

Use polished skeleton loaders instead of blank screens where appropriate.

Empty

Explain what the user can do next.

Example structure:

No PSEO plans yet

Create your first plan to start generating programmatic pages.

[Create PSEO Plan]


Only use actions that actually exist.

Error

Make errors readable and actionable.

Never expose ugly raw error objects as the primary UI.

Do not change the underlying error handling logic.

Only improve its presentation.

20. RESPONSIVE DESIGN

The UI must work professionally across:

desktop

laptop

tablet

mobile

Desktop is the primary experience because this is a professional SaaS/SEO engineering product.

On smaller screens:

sidebar should collapse appropriately

tables should remain usable

controls should not overflow

cards should stack intelligently

forms should remain readable

no horizontal page overflow

important actions should remain accessible

21. TYPOGRAPHY

Use a modern professional SaaS typography system.

Prioritize:

excellent readability

strong hierarchy

compact dashboard labels

clear section headings

readable table text

consistent font weights

Do not use decorative typography.

Do not use too many font sizes.

Create a consistent type scale across the application.

22. COLOR SYSTEM

Create a restrained product color system.

Use:

neutral base

strong primary brand/action color

subtle surfaces

clear success

warning

error

informational states

The primary accent should feel technical and premium.

Do not use excessive saturated colors.

Do not assign random colors to unrelated UI elements.

Create a consistent semantic color system.

23. CARDS

Do NOT put everything into cards.

Use cards only where they improve grouping or hierarchy.

Prefer:

sections

tables

panels

whitespace

dividers

compact metric blocks

The interface should feel sophisticated and information-dense rather than like a collection of floating rounded boxes.

24. ICONOGRAPHY

Use one consistent icon family throughout the application.

Icons should:

communicate meaning

support navigation

improve scanning

Do not use icons purely as decoration.

Avoid mixing multiple icon styles.

25. MICRO-INTERACTIONS

Add subtle UI polish:

hover states

button feedback

transitions

dropdown animations

sidebar transitions

tab transitions

table row interactions

success feedback

Keep animations fast and professional.

Do NOT add excessive motion.

26. PRODUCT FEEL

The final product should feel like:

PSEO Builder × modern SEO analytics platform × technical SaaS

but still be clearly its own product.

The user should feel:

“I can actually operate an SEO content engine from this interface.”

not:

“This is an AI-generated dashboard.”

27. DO NOT COPY COMPETITORS

PSEO Builder and Semrush are references only.

Do NOT copy:

their logos

brand colors

exact UI

exact layouts

exact copy

proprietary illustrations

proprietary assets

Create an original PSEO Agent design system inspired by the best product principles.

28. CODE QUALITY — FRONTEND ONLY

When implementing the redesign:

reuse existing components where sensible

avoid unnecessary duplication

preserve existing API integrations

preserve existing state management

preserve existing routing

preserve existing business logic

keep components maintainable

keep styling consistent

avoid unnecessary dependencies

do not introduce a new frontend framework

do not rewrite the application architecture

Prefer incremental frontend improvements over destructive rewrites.

29. GITHUB SAFETY

The GitHub repository is the source of truth.

Repository:

motm-websites/pseoAgent-private

Before making changes:

Inspect the existing repository.

Identify the actual frontend under src/.

Understand existing routes and components.

Understand how src/api.js communicates with the backend.

Identify existing UI flows.

Then redesign the frontend.

Do NOT initialize a new repository.

Do NOT create a replacement application.

Do NOT delete the existing application.

Do NOT move the project into another repository.

Do NOT modify the repository structure unnecessarily.

30. IMPORTANT — NO BACKEND CHANGES

If you discover something in the backend that appears inconvenient for the desired UI:

STOP.

Do not modify it.

Instead, design the frontend around the existing API/data contract.

If something cannot be represented without backend changes, preserve the current behavior and improve only what is possible in the frontend.

Do not silently change backend behavior.

31. IMPORTANT — NO FAKE DATA

Do not populate the dashboard with invented numbers.

Do not invent:

traffic

rankings

SEO scores

page counts

keyword volumes

revenue

analytics

AI visibility

publishing statistics

If real data exists, display it beautifully.

If real data does not exist, design an appropriate empty/loading state.

32. IMPLEMENTATION STRATEGY

Because this is an existing production application, work carefully.

First:

PHASE 1 — AUDIT

Inspect the current frontend and understand:

routes

pages

components

navigation

API integration

data states

existing UI patterns

Do not change anything yet.

PHASE 2 — DESIGN SYSTEM

Establish the visual system:

typography

spacing

colors

buttons

inputs

cards

tables

badges

navigation

dialogs

tabs

empty states

loading states

PHASE 3 — APPLICATION SHELL

Improve:

sidebar

top navigation

breadcrumbs

page headers

responsive shell

PHASE 4 — CORE PSEO EXPERIENCES

Improve the existing:

dashboard/overview

project experience

PSEO plan

pages

page detail/editor

generation workflow

publishing workflow

Only where those features already exist.

PHASE 5 — POLISH

Apply consistency across the application.

Check:

spacing

typography

responsiveness

status colors

hover states

loading states

empty states

error states

accessibility

visual hierarchy

33. USE ALL AVAILABLE UI OPPORTUNITY

I have limited Lovable credits, so do NOT make this a superficial redesign.

Do a comprehensive frontend redesign in this one task.

Do not stop after changing the sidebar.

Do not redesign only the dashboard.

Apply the design system consistently across the entire existing frontend.

However:

Comprehensive UI work does NOT mean changing functionality.

The scope remains strictly frontend/UI.

34. ACCEPTANCE CRITERIA

The redesign is successful only if:

Functionality

Existing features still work.

Existing API calls remain intact.

Existing routes remain intact.

Existing data remains intact.

Existing authentication remains intact.

Existing PSEO workflows remain intact.

Existing publishing functionality remains intact.

UI

Application feels like a polished SaaS product.

PSEO workflow is visually clear.

Navigation is intuitive.

Dashboard has strong hierarchy.

Tables are professional.

Forms are easy to understand.

Statuses are consistent.

Loading states are polished.

Empty states are useful.

Error states are readable.

Responsive behavior is professional.

Visual design is consistent across all screens.

Architecture

Backend untouched.

PSEO pipeline untouched.

Database untouched.

API contracts untouched.

Deployment untouched.

GitHub repository structure preserved.

35. FINAL DESIGN PRINCIPLE

Think like a senior SaaS product designer and frontend engineer working on a real PSEO platform.

Do not simply “make it prettier.”

Make the interface communicate the product's core value:

Research → Plan → Generate → Manage → Publish → Scale

The product should feel:

powerful enough for engineers, clear enough for marketers, and polished enough for enterprise customers.

Most importantly:

UI ONLY.

DO NOT CHANGE BACKEND.

DO NOT CHANGE API.

DO NOT CHANGE DATABASE.

DO NOT CHANGE BUSINESS LOGIC.

DO NOT CREATE FAKE FUNCTIONALITY.

PRESERVE THE EXISTING PRODUCT AND REDESIGN ITS FRONTEND.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4f8c9768-2b76-44b9-94ee-9ecca8e84ef0).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
