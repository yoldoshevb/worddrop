[Architecture](../docs/architecture.md)  /  **SAT core**  /  [SATScholar](../satscholar/)

# Shared SAT source

Edit the sources here. [WordDrop](https://worddrop.uz/app.html#sat) and [SATScholar](https://sat.worddrop.uz/) load generated files by name from a manifest. The two clients can expose different features.

| Source | Responsibility |
| --- | --- |
| [learn](src/learn/index.mjs) | Ordered lessons, tracks and units used by SATScholar. Lesson IDs also identify pages. |
| [satm.js](src/satm.js) · [satcalc.js](src/satcalc.js) | Math questions, mathematical notation, diagrams and graphing calculator |
| [solve](src/solve/index.mjs) · [satskill.js](src/satskill.js) | Step-by-step solving and skill analysis |
| [satshape.mjs](src/satshape.mjs) · [satfig.mjs](src/satfig.mjs) | Shape recognition and parametric figures |
| [Content](content/) | Reading passages, rules and vocabulary |

## Check before rebuilding

Run from the repository root. The solver test runs without installing the Astro dependencies. The build check uses esbuild from SATScholar.

```bash
node scripts/qa/solve_test.mjs
npm ci --prefix satscholar
node scripts/build-sat.mjs --check
```

The check compares expected filenames with [the tracked manifest](../fronted/sat/core/manifest.json) and checks the server copy of satfig. To regenerate after a source change, run the following from the root.

```bash
node scripts/build-sat.mjs
node scripts/build-sat.mjs --check
git status --short
```

The [builder](../scripts/build-sat.mjs) replaces obsolete files inside the two core output directories. Keep hand-written files outside them.

- **WordDrop** tracks [fronted/sat/core](../fronted/sat/core/), including the manifest. Commit a changed bundle and its manifest together.
- **SATScholar** generates `satscholar/public/core/` and copies vendor assets. [The loader](../satscholar/src/lib/core.js) fetches modules on demand.
- **Server** receives [the generated figure module](../backend/supabase/functions/sat-api/satfig.mjs). This file is inside a deployment path.

For a reproducible solver case, set `SEED` and `N` when running [the suite](../scripts/qa/solve_test.mjs). For rendering changes, check both clients using the [QA guide](../scripts/qa/).
