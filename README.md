# TERRA / FORM

An original luxury real-estate frontend concept for Kerala, built to demonstrate modern interface architecture, responsive design, motion and interactive 3D.

**[Live demo (Vercel)](https://terra-form-estates.vercel.app)** · [Alternate demo](https://terra-form-estates.lacyash9.chatgpt.site) · [Architecture](docs/ARCHITECTURE.md) · [Testing](docs/TESTING.md) · [Deployment](docs/DEPLOYMENT.md)

![TERRA / FORM architectural concept](public/assets/hero.webp)

## Features

- Typed property catalog with combined location, category and budget filters; price sorting.
- Persistent local shortlist, side-by-side comparisons and accessible property-detail dialogs.
- GSAP and ScrollTrigger: staggered hero typography, scroll-linked image motion and section reveals.
- Three.js villa studio: drag to orbit, rotate and zoom, day/night lighting, and removable roof.
- Dynamically loaded 3D renderer, conservative pixel ratio, event-driven draws and resource cleanup.
- Responsive viewport layouts, keyboard-operable controls and reduced-motion preference support.
- Illustrative floor plan and validated viewing-request preview.

## Technology

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 App Router |
| UI | React 19, TypeScript, CSS |
| Motion | GSAP 3, ScrollTrigger |
| 3D | Three.js with OrbitControls and lightweight vector fallback |
| Persistence | Browser localStorage (shortlist only) |
| Testing | Node.js test runner, TypeScript and Next.js build |
| Deployment | Static export, Vercel-compatible |

## Quick start

Install Node.js 22.18+ (Node.js 24 recommended) and npm, then:

```bash
git clone https://github.com/saviyo9037/TERRA.git
cd TERRA
npm ci
npm run dev
```

Open http://localhost:3000.

```bash
npm test
npm run build
npm run typecheck
```

The static production output is generated in `out/`. There are no API keys, database credentials or environment variables required.

## Source structure

```text
app/                  App Router, layout, state and styles
components/           Property cards, modal, animations, 3D studio
lib/properties.ts     Typed fixture data and pure query helpers
public/assets/        Optimized original architectural imagery
tests/                Property catalog unit tests
docs/                 Architecture, decisions, testing and deployment
```

## Documentation

- [Architecture & data flow](docs/ARCHITECTURE.md)
- [Product requirements](docs/REQUIREMENTS.md)
- [Data model & state](docs/DATA_MODEL.md)
- [Engineering decisions](docs/DECISIONS.md)
- [Testing and QA](docs/TESTING.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Security & privacy](docs/SECURITY.md)
- [Future roadmap](docs/ROADMAP.md)
- [Changelog](CHANGELOG.md)

## Scope

All listings, prices, images and the 3D villa are fictional concept material. This is a frontend demonstration, not a functioning real-estate brokerage. The viewing form previews a request without transmitting or retaining personal details. No backend, authentication, payment or real reservation system is connected.

Project concept and source prepared with AI-assisted development for Saviyo George. [Developer website](https://freelancer.saviyo.site/).
