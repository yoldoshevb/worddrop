[Overview](../README.md)  /  [O‘zbekcha](../README.uz.md)  /  **Architecture**

# How the two apps fit together

WordDrop serves static HTML and JavaScript. SATScholar builds static pages with Astro and mounts Preact components for interactive tools. Each has its own origin, navigation and browser storage. The SAT build and Supabase project connect them.

```mermaid
flowchart TD
    Core["sat-core"] --> Build["scripts/build-sat.mjs"]
    Build --> W["fronted/sat/core"]
    Build --> S["satscholar/public/core"]
    Build --> Fig["sat-api/satfig.mjs"]
    W --> WD["WordDrop · Pages"]
    S --> Astro["Astro build"]
    Astro --> SAT["SATScholar · Worker assets"]
    WD --> API["Supabase Auth, data and functions"]
    SAT --> API
    Fig --> API
    TG["Telegram"] --> Bot["tg-v101 and tg-bot"]
    Bot --> API
```

## From a URL to its implementation

| Entry point | Where to follow it |
| --- | --- |
| [WordDrop](https://worddrop.uz/) | [Landing page](../fronted/index.html) → [app shell](../fronted/app.html) → versioned modules. For an active filename, search the shell for the hash or loader. |
| [Placement](https://worddrop.uz/app.html#placement), [books](https://worddrop.uz/app.html#adabiyot), [SAT](https://worddrop.uz/app.html#sat) | The shell loads the corresponding script on demand. See the [service worker](../fronted/sw.js) and [cache rules](../fronted/_headers) before changing an asset name. |
| [Multilevel](https://worddrop.uz/app.html#ml) | The full exam and independent drills have separate entry points. See the table below. |
| [SATScholar](https://sat.worddrop.uz/) | [Pages](../satscholar/src/pages/) select a [layout](../satscholar/src/layouts/) and [components](../satscholar/src/components/). The [loader](../satscholar/src/lib/core.js) resolves hashed bundles through the manifest. |
| Certificate and group links | [Pages redirects](../fronted/_redirects) serve the verification and community documents while retaining the path. A generic static server needs explicit HTML URLs. |

### Multilevel data paths

| Route | Content and processing | Browser data |
| --- | --- | --- |
| [#mlmap](https://worddrop.uz/app.html#mlmap) | [Listening Part 4](../content/ml-map/) combines route cues with timed narration. | [Map index](../fronted/ml-map/index.v1.json) |
| [#mlsp](https://worddrop.uz/app.html#mlsp) | [Listening Part 3](../content/ml-sp/) matches four speakers to statements. | [Tests](../fronted/ml-sp/index.v1.json) and [course](../fronted/ml-sp/course.v1.json) |
| [#mlwr](https://worddrop.uz/app.html#mlwr) | [Writing generator](../tools/mlwr_content.py), task banks and language exercises. | [Writing data](../fronted/ml-wr/) |
| [#mlsk](https://worddrop.uz/app.html#mlsk) | [Picture pairs](../fronted/ml-speaking/p12/v1/) and [long turns](../fronted/ml-speaking/p2/v1/) feed the Speaking generators. | [Prompts, examples and audio timings](../fronted/ml-sk/) |

The API for standalone Speaking scores is [ml-wr](../backend/supabase/functions/ml-wr/), which also handles Writing. The [full exam](../backend/supabase/functions/ml-exam/) has its own handler. A successful drill test covers only that drill.

## Storage and accounts

- **SAT attempts.** [store.js](../satscholar/src/lib/store.js) keeps a local attempt log and synchronizes signed-in attempts with `sat_attempts`. [seen.js](../satscholar/src/lib/seen.js) tracks lesson reads separately. [Progress.jsx](../satscholar/src/components/Progress.jsx) presents estimates and skills.
- **Notebook.** [notes.js](../satscholar/src/lib/notes.js) uses IndexedDB and synchronizes revisions and deletions through `sat_notes`. Check [the migration](../backend/supabase/migrations/20261212_sat_notes.sql) when changing conflict handling. A guest’s local notes depend on the browser and origin.
- **Sharing.** [Chizma](../satscholar/src/lib/chizma.js) prepares a drawing for sharing. [SharedView](../satscholar/src/components/SharedView.jsx) handles the receiving side. A shared drawing and a notebook entry have different storage paths.
- **Connector.** The [MCP Worker](../backend/connector/worker.js) serves /mcp and /health. Its [build](../backend/connector/build.mjs) extracts the English listening catalog from WordDrop. [Practice](../backend/connector/practice.js) uses the PRACTICE_DB binding. Check the source filename in the build when the listening bundle changes.

## Configuration and release boundaries

1. **Preview.** Follow the [quick start](../README.md#quick-start). Check [SATScholar’s client](../satscholar/src/lib/supabase.js) and WordDrop’s frontend configuration before sending test data. The [environment example](../.env.example) is a reference. A static file server cannot inject those settings into existing JavaScript.
2. **Backend.** An isolated deployment needs a base schema, applicable [migrations](../backend/supabase/migrations/), [functions](../backend/supabase/functions/), provider configuration and server-side secrets. Keep privileged keys out of browser bundles. Check auth and database policies with separate test accounts.
3. **Shared build.** Run the [SAT checks](../sat-core/) before regenerating files. Keep the source, generated manifest and hashed bundles consistent. Use a fresh URL for changed immutable assets. Older open tabs can still reference earlier files.
4. **Hosting.** WordDrop serves [fronted](../fronted/). SATScholar serves the build output specified in [wrangler.jsonc](../satscholar/wrangler.jsonc). Review [domain migration notes](DOMEN.md) before changing old host handling.
5. **Functions.** The [Actions workflow](../.github/workflows/deploy-functions.yml) filters changes by path. Shared code can select all listed functions. An ml-exam edit selects tg-bot because it imports exam code. Deploying ml-exam itself is separate. A documentation commit does not trigger this function workflow.

[QA guide](../scripts/qa/) · [SATScholar](../satscholar/) · [Report a security issue](../SECURITY.md)
