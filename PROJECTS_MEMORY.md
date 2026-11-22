# Verified Project Memory

Last reviewed: 2026-11-22

This file is the source of truth for future resume, cover-letter, portfolio, and interview writing about Joseph Hsu's projects. The notes below were derived from the repositories themselves, not only from prior resume copy. Use the verified claims and role-specific framing; do not inflate a prototype into a production deployment. Re-check the repository before quoting test counts or current status after future changes.

## Portfolio strategy

- Lead with engineering judgment: problem boundary, architecture, failure handling, trade-offs, and evidence.
- Prefer two or three deeply relevant projects on a one-page resume. Keep the other projects available for role-specific substitution.
- For AI roles, emphasize JobTrail, AI Camera Director, Morsy, and YT Music DJ.
- For backend/distributed-systems roles, emphasize PennCloud, JobTrail, and SafeTrip.
- For full-stack/product roles, emphasize JobTrail, Morsy, SafeTrip, and YT Music DJ.
- Never describe Morsy as a photorealistic video generator, SafeTrip as production-secure, or PennCloud as having a fully green test suite.

## 1. JobTrail

Repository: https://github.com/jhsutw/JobTrail  
Status reviewed: public repository; last reviewed commit `e003f92` (2026-09-10)  
Best positioning: privacy-aware AI workflow system / reliable full-stack product

### One-line pitch

A local-first job-search operating system that converts Gmail events and saved job descriptions into a durable, reviewable application pipeline without storing email bodies in the cloud.

### Verified architecture and decisions

- Express API with SQLite locally and Neon PostgreSQL for cloud persistence; dashboard, Chrome MV3 capture extension, and a local Gmail worker share the same application model.
- Deliberate local/cloud trust boundary: Gmail OAuth tokens and full email bodies stay on the user's machine; only classified metadata and status history are written to Neon.
- LLM output is treated as untrusted input: JSON-mode prompting, defensive parsing, normalization, one retry, confidence handling, and manual review fallback.
- The classifier sends at most a 1,500-character email snippet and records token usage for each call.
- A forward-only state machine prevents late emails from downgrading an application; every real transition is appended to status history, while “ghosted” is computed rather than stored.
- Durable Gmail jobs use idempotent enqueueing, leases, heartbeats, retries, and dedupe keys so work can resume after the local worker is offline.
- JD capture is idempotent; skill extraction is cached; alias-aware matching uses a deterministic 60/25/15 rubric.

### Evidence

- `npm test` on 2026-11-22: **69/69 tests passed** in about 1.1 seconds.
- Tests run offline using fake Gmail, recorded LLM outputs, in-memory SQLite/PostgreSQL emulation, and fixture emails.
- Regression policy is visible in the repository: classification or resolution bugs receive fixtures before fixes.
- PostgreSQL tests verify idempotency and the invariant that email bodies are never persisted.

### Senior-engineer resume angles

- Designed a local/cloud data boundary that kept Gmail bodies and credentials on-device while a durable Neon job queue synchronized only classified metadata to the hosted dashboard.
- Built a schema-validated LLM pipeline with bounded input, retry/review fallbacks, idempotent resolution, and a forward-only application state machine; verified recovery and privacy invariants across 69 offline tests.
- Unified a Chrome extension, dashboard, and background worker around shared application/JD models, including deterministic match scoring, cached extraction, worker heartbeats, and lease-based recovery.

### Limitations / do not overclaim

- This is a personal workflow platform, not a large multi-tenant SaaS deployment.
- OAuth testing-mode refresh tokens and Render free-tier sleep are operational constraints.
- Dependency audit reported known vulnerabilities; do not claim a hardened security review.

## 2. Morsy Studio

Repository: https://github.com/jhsutw/morsy  
Status reviewed: public repository; active work-in-progress checkpoint `a20b477` (2026-11-22)  
Best positioning: stateful AI-native creative tooling / system design under uncertainty

### One-line pitch

A local 3D previsualization studio whose canonical scene model powers direct editing, bilingual commands, reviewable AI proposals, durable project state, and deterministic video export.

### Verified architecture and decisions

- A single validated scene schema is shared by manual editing, offline Chinese/English commands, storage, playback, and HyperFrames export, reducing divergent representations.
- Three.js renders procedural environments, generic characters, objects, lighting, camera controls, storyboard shots, and timeline-driven motion.
- Projects are saved atomically to local application data; optimistic revision checks reject stale writes and archives are recoverable.
- AI-director proposals are validated, displayed for review, explicitly applied, and rejected when their source revision is stale.
- Video providers use a documented gateway contract and truthful job state: source revision, provider status, failure, and output are persisted rather than simulating success.
- The exporter removes private references and produces deterministic, seekable HyperFrames compositions driven by the same Three.js scene.
- Security boundaries include loopback-only hosting, server-side credentials, endpoint/output-host validation, no provider redirects, and separate opt-in before reference uploads.

### Evidence

- `npm test` on 2026-11-22: **7/7 focused model/export tests passed**.
- `npm run build` completed successfully with Vite.
- Tests cover project round trips, invalid imports, non-mutating edits, unknown-command behavior, timeline boundaries, private-reference stripping, and export dimensions.

### Senior-engineer resume angles

- Architected a stateful Three.js previsualization workflow around one canonical scene schema, enabling direct manipulation, bilingual commands, durable storyboards, playback, and deterministic HyperFrames export without representation drift.
- Added optimistic revision control and review-before-apply AI proposals so stale model output cannot overwrite newer creative work; persisted provider jobs with explicit failure and restart semantics.
- Defined local-first privacy and network boundaries for references and credentials while keeping external director, Places, and video adapters replaceable behind validated contracts.

### Limitations / do not overclaim

- Label it **Active Development** or **Local workflow MVP**.
- It does not reconstruct a user's identity, generate a photorealistic environment, or guarantee commercial video-provider compatibility.
- Frontend/backend integration and browser acceptance are not fully finalized; no paid generation provider has passed live quality testing.

## 3. YouTube Music DJ

Repository: https://github.com/jhsutw/YT-Music-DJ  
Status reviewed: public repository; last reviewed commit `abe4611` (2026-07-05)  
Best positioning: resilient recommendation workflow / browser platform engineering

### One-line pitch

A zero-dependency Chrome MV3 AI DJ that turns bilingual natural-language preferences into a controllable ten-track YouTube queue and adapts without interrupting playback.

### Verified architecture and decisions

- Vanilla JavaScript MV3 extension: popup UI, YouTube content script, module service worker, and separate OpenAI, YouTube, cache, and history utilities.
- The background worker owns and persists queue state in `chrome.storage.local`, so popup closure or service-worker termination does not erase the session.
- GPT-4o-mini converts free text into structured preferences; explicit user-selected tags are merged back after inference so the LLM cannot silently relax hard constraints.
- Retrieval progressively falls back from Music category to broader/simplified queries and relaxes duration filters only as needed.
- Ranking combines exact-artist priority, satisfied preference dimensions, metadata quality, language penalties, and a two-tracks-per-channel diversity cap.
- After three feedback signals, the extension silently re-runs search and appends non-duplicates without replacing the current track.
- The content script handles YouTube SPA navigation, end-of-track events, element reattachment, native-autoplay suppression, and extension-context invalidation.
- Cache uses a one-hour TTL, bounded entries, and does not cache empty results; API keys remain in local extension storage.

### Evidence

- Repository contains a complete extension structure with no runtime framework dependencies.
- No automated test suite is present; describe behavior as implemented, not regression-tested.

### Senior-engineer resume angles

- Built a resilient MV3 recommendation workflow whose background service worker persists queue state across popup closure and worker termination, while a YouTube content script handles SPA navigation and playback handoffs.
- Combined schema-constrained LLM parsing with deterministic hard-constraint restoration, quota-aware fallback retrieval, language/diversity guards, bounded caching, and feedback-triggered re-ranking.

### Limitations / do not overclaim

- YouTube quota permits roughly 30–90 searches per day and BPM metadata is incomplete.
- No YouTube OAuth playlist write-back; autoplay can require an initial user gesture.
- Not packaged for the Chrome Web Store and lacks an automated test suite.

## 4. SafeTrip

Repository: https://github.com/jhsutw/Database-and-Computer-System-Project  
Status reviewed: public academic repository; last reviewed commit `b325690` (2025-12-12)  
Best positioning: data modeling / analytical backend / full-stack data product

### One-line pitch

A full-stack NYC safety and lodging analytics prototype that normalizes public Airbnb and NYPD data into relational models and exposes map, comparison, safety, and investment queries.

### Verified architecture and decisions

- React/Vite frontend with Google Maps and Firebase authentication; Express/MySQL backend with route-level query normalization and cache keys.
- The preprocessing notebook processes 12 monthly Airbnb extracts (443,898 raw rows), deduplicates them to 46,027 listings, and cleans 417,022 NYPD complaints.
- Final normalized tables include 46,025 listings, 24,951 hosts, 180 neighborhoods, 70 offense-level combinations, 46,025 review rows, and 416,080 mapped crime incidents—more than 500,000 relational rows overall.
- Geospatial preprocessing maps incident coordinates to neighborhood identifiers and filters unmapped/malformed records.
- Backend SQL uses CTEs, joins, aggregate/materialized-view inputs, global baselines, weighted crime severity, listing safety scores, neighborhood comparison, value ranking, and exceptional price-per-person queries.
- Frontend production build succeeds.

### Evidence

- `npm run build` for the frontend succeeded on 2026-11-22.
- Notebook outputs record raw counts, deduplication, referential validation, constraint checks, and final table sizes.
- The backend Jest suite is currently an empty/stale scaffold and fails; do not claim automated backend coverage.

### Senior-engineer resume angles

- Normalized 860K+ raw monthly Airbnb/NYPD records into 500K+ validated relational rows, deduplicating listings by latest scrape and mapping 416K geocoded incidents to neighborhood and offense dimensions.
- Built an Express/MySQL analytics layer with CTEs, aggregate views, deterministic cache keys, geospatial bounding queries, and explainable weighted safety/value rankings surfaced through a React/Google Maps interface.

### Limitations / do not overclaim

- It is an academic prototype, not a production service.
- Several query builders interpolate parameters directly; future work should use parameterized statements to remove SQL-injection risk.
- Backend authentication fails open when Firebase Admin credentials are missing, and the static-data cache has no TTL.
- The dependency audit reports known vulnerabilities; the automated backend test file contains no live tests.
- Do not claim BCNF or query-plan optimization unless supporting schema/EXPLAIN artifacts are added to the repository.

## 5. PennCloud

Repository: https://github.com/CIS5550/fa26-cis5050-T16  
Status reviewed: private academic team repository; last reviewed commit `36997a8` (2026-11-19)  
Best positioning: distributed systems / C++ backend / failure-oriented engineering

### One-line pitch

A C++17 distributed cloud platform that layers webmail, file storage, admin tooling, and HTTP frontends over a partitioned, replicated key-value service.

### Verified architecture and decisions

- Multithreaded C++17/Pthreads services communicate over TCP with explicit HTTP, KV, coordinator, replication, and admin protocols.
- Coordinator manages tablet membership, primary assignments, epochs, and failure detection; clients query routing and maintain per-primary connection pools.
- Replication assigns log sequence numbers, validates epoch/role/ownership, waits for replica acknowledgements, and applies committed entries in order.
- Failover design selects survivors using committed LSN, then last log LSN, then node ID; durable WAL/checkpoint/recovery components are present in the repository.
- Shared KV client uses connection pooling and RAII-style leases; frontends do not hard-code tablet placement.
- HTTP layer stores sessions in the KV service, validates session identifiers, and handles binary/multipart data, routing, cookies, and header sanitization.
- Load balancer probes frontend health, skips failed nodes, reintegrates restarted nodes, and round-robins healthy targets.
- Product surfaces include webmail/SMTP, Drive-style storage, frontend/auth flows, load balancer, and admin console.

### Evidence

- Core objects compile on macOS/Clang with warnings only.
- Selected tests run on 2026-11-22: storage and row-lock suites passed; replication-manager suite passed; HTTP unit suite **231/231 passed**; load-balancer suite **14/14 passed**; admin protocol tests passed.
- HTTP tests cover parsing, multipart/binary payloads, session persistence in KV, concurrency, routing, error containment, authentication, and header sanitization.

### Senior-engineer resume angles

- Built C++17 distributed storage components around tablet routing, epoch-aware replication, LSN-ordered commit/apply, coordinator-led failover, and pooled TCP connections, then exposed the substrate through mail, drive, and admin services.
- Hardened the HTTP/load-balancing path with KV-backed sessions, binary/multipart handling, concurrent session tests, health probes, crash/restart reintegration, and 245 passing HTTP/load-balancer cases.
- Designed failure tests around primary/secondary outages and recovery rather than only happy-path CRUD behavior.

### Limitations / do not overclaim

- This is a team academic system; clarify personal ownership during interviews.
- The whole repository is not currently green: some older handler/protocol/coordinator tests no longer compile against evolved interfaces, and one checked-in test binary is not executable on macOS.
- Say “implemented and tested selected core subsystems,” not “all tests pass” or “production-grade cloud.”

## 6. AI Camera Director

Repository: https://github.com/jsheonH/AI-Camera-Director  
Status reviewed: private academic team repository; last reviewed commit `167b9a5` (2026-11-20)  
Best positioning: applied computer vision / preference learning / human-in-the-loop AI product

### One-line pitch

A local Streamlit application that learns a user's composition and color preferences from pairwise choices, then ranks crop and CIELAB grading candidates against blinded baselines.

### Verified architecture and decisions

- Part A creates controlled image pairs and candidate crops/color transformations; Part B extracts 12 composition or color features and trains a regularized Bradley–Terry preference ranker; Part C connects the models to the UI.
- Composition features cover subject center/thirds distance, area, margins, frame contact, and edge-density balance; color features cover CIELAB statistics, clipping, black/white points, and split tone.
- A generic prior provides cold-start behavior; personalization requires at least six decisive choices per task and otherwise falls back explicitly.
- Presentation order is deterministically randomized by user/pair hash, and personalized-vs-baseline evaluation is blinded to reduce ordering and labeling bias.
- Candidate scoring validates one finite score per candidate and falls back with a visible reason when a model is absent or invalid.
- Local SQLite storage isolates profiles and saves choices, models, results, and evaluation records.
- Image input corrects EXIF orientation, handles transparency, limits files to 20 MB, resizes to 1,600 px, and rejects images below 128 px.
- YOLO person detection is lazy/optional because the integrated path can use a manually supplied subject box.

### Evidence

- Fresh test run on 2026-11-22: **17 passed, 1 skipped** in 46 seconds.
- Tests cover the complete Streamlit path, adapter integration, persistence/profile isolation, candidate generation, fallback behavior, image validation, and team interface contracts.
- The skipped case is a real Streamlit file-uploader interaction unsupported by AppTest; the same image validation path is covered directly.
- Tests validate integration correctness, not ranking accuracy or photographic quality.

### Senior-engineer resume angles

- Integrated a pairwise preference-learning pipeline from controlled data generation through a regularized Bradley–Terry ranker, candidate generation, blinded baseline comparison, and a stateful Streamlit evaluation workflow.
- Engineered explicit cold-start and model-failure fallbacks, deterministic A/B randomization, finite-score validation, local profile isolation, and robust image normalization; verified the integrated application with 17 passing tests.
- Framed the prototype as a measurable human-in-the-loop experiment, separating system correctness from unproven visual-quality claims.

### Limitations / do not overclaim

- This is a tested academic prototype, not a deployed commercial camera or live multi-camera director.
- Do not claim improved photo quality without user-study metrics.
- Clarify personal contribution inside the team project.

## Cross-project interview narrative

The common thread is not “six unrelated apps.” It is reliable decision systems under imperfect inputs:

1. **Control state explicitly:** JobTrail's forward-only status transitions, Morsy's revisions, PennCloud's epochs/LSNs, and YT Music DJ's persistent queue ownership.
2. **Treat model/provider output as untrusted:** validate, constrain, review, fall back, and retain deterministic behavior.
3. **Design for failure:** worker leases, stale proposal rejection, provider job truthfulness, replica recovery, tiered retrieval, and visible baselines.
4. **Use evidence honestly:** 69 JobTrail tests, 17 AI Camera tests, selected PennCloud subsystem suites, and clear disclosure where tests or product validation are incomplete.

