# Frontend architecture

## Goals

Deliver an elegant real-estate discovery experience with reusable, typed components, accessible interaction and a deployable static architecture. Keep the data and infrastructure intentionally simple so the frontend behavior is easy to review.

## System context

```mermaid
flowchart TD
  U[Visitor] --> H[Static hosting / CDN]
  H --> N[Next.js exported HTML, CSS and JS]
  N --> P[React Home page]
  P --> F[Typed property catalog and filters]
  P --> C[PropertyCard]
  P --> D[PropertyModal]
  P --> A[GSAP + ScrollTrigger]
  P --> M[ModelSection]
  M -->|IntersectionObserver + dynamic import| V[VillaViewer]
  V --> W[Three.js WebGL renderer]
  V -->|WebGL unavailable| S[Three.js SVG renderer]
  P <-->|Shortlist IDs only| L[localStorage]
```

There is no server API, database or payment provider in this version. The Next.js build exports a static site that can be served by a CDN.

## Component responsibilities

| Module | Responsibility |
|---|---|
| `app/layout.tsx` | HTML document metadata and global stylesheet |
| `app/page.tsx` | Catalog UI, filter/sort state, favorites, comparison, modal state and page sections |
| `components/PropertyCard.tsx` | Reusable property presentation and event callbacks |
| `components/PropertyModal.tsx` | Property details, shortlist, comparison, floor plan and viewing preview |
| `components/Animations.tsx` | GSAP lifecycle, responsive reduced-motion handling, scroll-triggered animations |
| `components/ModelSection.tsx` | IntersectionObserver-gated model loading; dynamically imports viewer |
| `components/VillaViewer.tsx` | Procedural scene, camera, model lighting, orbit controls and cleanup |
| `lib/properties.ts` | Property schema, demo fixtures, price formatting and pure filtering/sorting |
| `app/globals.css` | Responsive layout, design tokens, accessibility and UI styles |

## Interaction flow

```mermaid
sequenceDiagram
  actor User
  participant Page as Catalog page
  participant Query as filterProperties
  participant Card as PropertyCard
  participant Storage as localStorage
  User->>Page: Change filters or sort
  Page->>Query: Pass current filter and sort state
  Query-->>Page: Matching property array
  Page-->>Card: Render typed property props
  User->>Card: Save property
  Card->>Page: onSave(id)
  Page->>Storage: Persist shortlist IDs
  Page-->>User: Updated shortlist and status message
```

## 3D lifecycle

1. Observe the studio section. When it approaches the viewport, load the viewer dynamically.
2. Initialize a renderer, scene, camera, lights and mesh groups. Try WebGL first; use a lightweight Three.js SVG renderer if construction fails.
3. Configure OrbitControls; render after resize or user input instead of a permanent animation loop.
4. Apply camera transforms, roof visibility and lighting changes to the same scene.
5. On unmount, detach listeners and observer, dispose geometry/material resources and renderer, and remove the DOM element.

The 3D model is illustrative and not dimensionally accurate. It is not linked to measured plans or BIM files.

## Performance considerations

- WebP architectural imagery served locally; no external photo requests.
- Static export removes runtime server dependencies.
- Dynamic 3D imports avoid loading heavy renderer code on the initial viewport.
- The GPU renderer caps device pixel ratio; draws only on interaction or resize.
- CSS breakpoints, reduced-motion handling and a fallback renderer support a range of devices.

## Trade-offs and next steps

Client-owned state is sufficient for three illustrative records. A larger system should extract feature state into hooks or a dedicated store, implement server-driven pagination, connect a documented API and add end-to-end browser regression tests. A real listing or viewing workflow requires authentication, validation, data protection and a backend.
