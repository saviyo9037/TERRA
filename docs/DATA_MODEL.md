# Domain and state model

## Property

`lib/properties.ts` defines the TypeScript Property interface.

| Field | Type | Purpose |
|---|---|---|
| id | string | Unique fixture identifier |
| name | string | Property display name |
| city | string | Location filter label |
| category | Villa / Apartment / Retreat | Type filter |
| price | number | Concept price, in Indian crore rupees |
| beds, baths | number | Room counts |
| area | number | Illustrative square footage |
| photo | number | Image positioning variant |
| tag | string | Property descriptor |
| description | string | Property detail copy |

## Query model

Filters: location, category/type and budget as UI strings. Empty filters match all. Budget is a strict upper limit expressed in crores. Sorting: featured, price ascending or price descending. Filtering creates a new list before sorting, so the original catalog order is preserved.

## UI state

| State | Owner | Persistence |
|---|---|---|
| Filter/sort selections | Home page | React memory |
| Saved property IDs | Home page | localStorage, key terra-saved |
| Compared property IDs | Home page | React memory |
| Dialog type and selected property | Home page / dialog | React memory |
| Selected floorplan room/view | PropertyModal | React memory |
| Day/night and roof visibility | VillaViewer | React memory |
| Camera and render objects | Viewer refs / Three.js | In-memory only |

Saved IDs are validated against existing records when loading. No name, email or date from the viewing form is persisted or sent to a server. There is no database schema in the implemented frontend; a future backend would define a separate persistent model.
