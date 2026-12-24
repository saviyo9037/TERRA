# Architecture decision records

## ADR 001 — Static Next.js export
**Decision:** Use App Router and a static export. **Why:** The demonstration has no server data, requires shareable public hosting and benefits from predictable build output. **Trade-off:** Dynamic server features require a later architecture change.

## ADR 002 — Typed fixtures and pure query functions
**Decision:** Keep the fixture catalog and filtering logic in the domain module. **Why:** Clear boundaries and tests without mocking a backend. **Trade-off:** No live inventory.

## ADR 003 — Component-local React state
**Decision:** Use React state, callbacks and memoized derived filtered results. **Why:** Small catalog and limited UI state do not require a global state dependency. **Trade-off:** Future cross-route state may warrant a feature store or URL search parameters.

## ADR 004 — GSAP with motion preference
**Decision:** Use ScrollTrigger for parallax and reveals and matchMedia for reduced-motion handling. **Trade-off:** Animation timing and layout must be verified across device widths.

## ADR 005 — On-demand Three.js
**Decision:** Lazy-load the viewer; render on changes and clean up resources. Use a lightweight SVG renderer if WebGL initialization fails. **Trade-off:** Low-end devices can render a simplified scene; full WebGL visual quality varies.

## ADR 006 — Browser-only favorites
**Decision:** Store only fixture IDs in localStorage. **Why:** Retain a useful shortlist without account or storage integration. **Trade-off:** Does not synchronize across devices.
