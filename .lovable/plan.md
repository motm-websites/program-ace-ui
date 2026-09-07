# PSEO Agent frontend redesign

## Goal
Refresh the existing PSEO Agent into a polished light-theme B2B SEO workspace while preserving every route, real-data state, API call, authentication flow, and user action.

## Scope
- Establish one restrained visual system: crisp neutral surfaces, strong type hierarchy, subtle borders/shadows, compact controls, clear blue/teal status accents, and consistent focus/disabled states.
- Refine the shared application frame: brand area, collapsible/mobile sidebar, active navigation, project switcher, top bar, credits, and account menu.
- Restyle the existing shared UI pieces—buttons, cards, fields, badges, page headers, statistics, activity, skeletons, and empty states—so improvements propagate consistently.
- Apply the system across the real screens already present:
  - Dashboard and project cards
  - Login
  - Setup
  - Add Pages
  - Keyword Review
  - Run/progress
  - Published Pages
  - Connections/publishing
- Improve information hierarchy, spacing, form grouping, table readability, confirmation/error/loading/empty states, and small-screen behavior without adding content or functionality.

## Functional safeguards
- Keep all current routes and navigation destinations unchanged.
- Preserve component props, event handlers, state transitions, polling, API imports, request payloads, and displayed real data.
- Do not invent metrics, charts, scores, keywords, traffic, reports, or placeholder records.
- Do not modify `server/`, `pseo/`, `src/api.js`, Supabase files, auth hooks/behavior, schemas, environment files, or API contracts.

## Technical approach
- Work only in presentation files under `src/pages/`, `src/components/`, the frontend stylesheet, and the existing Tailwind theme configuration where required for consistent tokens.
- Reuse the existing React, Tailwind, Lucide, routing, and shared-component setup; add no new product dependencies or architectural layer.
- Favor shared-component updates first, then focused page-level layout adjustments to maximize visible improvement in one pass and minimize risk.
- Keep destructive actions explicit, preserve accessible labels, and ensure keyboard focus and mobile navigation remain usable.

## Verification
- Confirm protected files are unchanged.
- Build the real frontend and check for compilation errors.
- Exercise every existing route and key state available without fabricated data, including navigation, forms, confirmations, loading, error, empty, and responsive layouts.
- Compare API/auth behavior and route definitions before and after to confirm the pass is visual only.

## Repository note
The connected GitHub repository is readable and contains the real PSEO frontend, but the local Lovable workspace still shows the starter checkout. Implementation will target the connected repository’s real frontend; an in-editor preview depends on Lovable completing that repository checkout locally.
