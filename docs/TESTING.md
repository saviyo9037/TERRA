# Testing and verification

## Automated checks
Run `npm ci`, `npm test`, `npm run build`, then `npm run typecheck`. Node.js 22.18+ or 24 is required for built-in TypeScript stripping in the test runner.

The five unit tests exercise:
1. Unfiltered catalog.
2. Combined location and type.
3. Budget bounds and no results.
4. Ascending/descending sorting without mutating source order.
5. Price formatting.

## Known previous release validation

- Production Next.js static build and TypeScript validation passed.
- Five domain unit tests passed.
- Desktop preview checked core catalog operations.
- Mobile browser viewport frames at 390 and 320 px checked header and hero layouts. At 390 px navigation, filtering, saving and property details were tested.
- Mobile concept floor plan perspective and room selection were tested.
- The cloud browser did not support WebGL. A Three.js vector fallback was added and compiled successfully; its final visual browser recheck was blocked. Actual GPU performance and fallback operation need additional device testing.

## Regression checklist

- [ ] Open homepage on production URL.
- [ ] Test 320, 390, 768, 1024 and desktop viewport widths.
- [ ] Check empty-state and reset filters.
- [ ] Save, refresh and remove shortlist item.
- [ ] Select two or three listings; verify comparison rows.
- [ ] Open and close every modal using keyboard and pointer.
- [ ] Rotate/zoom the villa, change lighting and toggle roof.
- [ ] Repeat with WebGL disabled and reduced-motion enabled.
- [ ] Check viewing form validation; verify no network submission.
- [ ] Run real-device performance and accessibility audit before client production use.
