# Workout Explorer — Features

The product specification and technical design (`../spec/`), cut into features that can each be built and tested on their own in about 1–4 days and end in something that can be demonstrated. Phase 0 (Prototype) and Phase 1 (MVP) are in full detail. Phase 2 is only listed. Later items are not covered.

**How to use this folder**

- Each `F-NN-*.md` file is one feature: goal, scope, out of scope and acceptance criteria. The spec is still the source of truth; requirement IDs link each feature back to it.
- The table order is the build order (mostly by number; F-31 comes before F-24, decided 31 Oct 2026; F-24 deferred to phase 3 and listed last, decided 2 Nov 2026; F-35 first in phase 2, then F-36, then F-34, decided 7 Nov 2026; F-37 after F-34, decided 9 Nov 2026; F-38 after F-37, decided 9 Nov 2026; F-39 then F-40 after F-38, decided 9 Nov 2026; F-41 after F-40, 9 Nov 2026; F-42 after F-41, 9 Nov 2026; F-43 then F-44 after F-42, 11 Nov 2026; F-45 after F-44, 11 Nov 2026; F-46 after F-45, 12 Nov 2026; F-47 after F-46, 12 Nov 2026; F-48 after F-47, 13 Nov 2026; F-49 then F-50 after F-48, 13 Nov 2026, split proposed; F-51 after F-50, 14 Nov 2026, then moved before F-50 by the user the same day; F-52 after F-50 and F-24 discarded, 14 Nov 2026; then F-53, F-58, F-54, F-57, F-55, F-56, 14 Nov 2026 (F-58 before F-54, so its texts are translated once); F-57 moved after F-54 when it became a route download; F-59 before F-52, then F-60 right after F-52, 15 Nov 2026; after F-60: F-58, F-55, F-57, F-56, F-53, F-54, user 19 Nov 2026; F-61 right after F-54, user 20 Nov 2026; F-62 listed last, no build-order position yet, 20 Nov 2026; F-62 next, user 21 Nov 2026; F-63 listed last, no build-order position yet, 22 Nov 2026; F-64 listed last, no build-order position yet, 22 Nov 2026; F-65 listed last, no build-order position yet, 22 Nov 2026; then F-63, F-64, F-65 in that order, user 22 Nov 2026 ("continue"); F-66 listed last, 23 Nov 2026; F-67 listed last, 24 Nov 2026; F-68, F-69, F-70 listed last, no build-order position yet, 24 Nov 2026; then F-69, F-70, F-68 in that order, next after current work, user 24 Nov 2026; F-71, F-72, F-73 listed last in that order, user 25 Nov 2026; F-74 at the top of the build order, listed first, 25 Nov 2026; F-75 right after F-74, before any other feature that adds entry code, user 25 Nov 2026; F-76 listed last, not to be built now, no build-order position yet, 25 Nov 2026; F-76 right after F-75, user 25 Nov 2026; F-77 at the top of the build order, listed first, user 31 Dec 2026). Check **Depends on** before starting. Backend and frontend features without a dependency between them can run in parallel (e.g. F-08–F-12 alongside F-13, F-14 and F-17).
- **Owner** names the agent that builds it: `backend` (senior-backend-engineer), `frontend` (senior-frontend-engineer), or `both`.
- **Status** and **Waiting on** are kept by the main session (orchestrator), not by the requirements engineer. Values: `not started`, `architecture`, `implementation`, `qa rN` (QA round N running or its findings being fixed), `waiting on user` (QA says ready except for conditions only the user can resolve; **Waiting on** names them), `done` (QA ready or conditions met, and committed).
- A feature is done when every acceptance criterion is ticked. Phase 1 starts only after the gate in F-07 has passed.
- Where the spec was silent or ambiguous, the user decided the [Questions for review](#questions-for-review) on 10 Oct 2026; the features and spec follow those decisions.

## Features

| ID | Title | Phase | Owner | Depends on | Status | Waiting on |
| --- | --- | --- | --- | --- | --- | --- |
| [F-77](F-77-climbs.md) | Climbs | — | frontend | F-14, F-16, F-17, F-18, F-40, F-42, F-47, F-50, F-54, F-55, F-56, F-67, F-75 | not started | |
| [F-74](F-74-speed-spike-filter.md) | Speed spike filter and robust chart axis | — | both (backend first) | F-02, F-05, F-08, F-30, F-42, F-47, F-54, F-58, F-67, F-68 | done | Regenerate, leg view, LCP/60 fps unchecked; QA-74-r1-3, r1-6 (Minor, frontend) |
| [F-75](F-75-entry-bundle-trims.md) | Entry bundle trims (ADR-011 T-1 to T-3) | — | frontend | F-74 | ready with conditions (QA r1, 25 Nov 2026), minors fixed | LCP/60 fps on ride-12h unmeasured; minors QA-75-r1-1 to r1-4 fixed (r1-3 accepted, in ADR-011) |
| [F-76](F-76-taller-charts.md) | Taller charts | — | both (frontend first; backend: CSP hash) | F-05, F-14, F-22, F-54, F-73, F-74, F-75 | ready with conditions (QA r1, 25 Nov 2026), minors fixed | User check (German label, real iPad leg switch); 60 fps/LCP at tall size unmeasured; QA-76-r1-2, r1-3 fixed 27 Nov 2026; r1-4 = the real iPad check |
| [F-01](F-01-project-skeleton-and-ci.md) | Project skeleton and CI | 0 | both | — | done | checked by the user 12 Nov; user: GitHub Actions run on a `v*` tag |
| [F-02](F-02-fit-parsing-and-normalisation.md) | FIT parsing and normalisation | 0 | backend | F-01 | done | |
| [F-03](F-03-workout-data-file-writer.md) | Workout data file writer | 0 | backend | F-02 | done | |
| [F-04](F-04-workout-data-file-reader.md) | Workout data file reader | 0 | frontend | F-03 | done | (phone cold median 31 ms, iPhone 13 mini, recorded with F-05) |
| [F-05](F-05-stacked-charts-with-shared-cursor.md) | Stacked charts with shared cursor | 0 | frontend | F-04 | done | |
| [F-06](F-06-route-map-linked-to-cursor.md) | Route map linked to the cursor | 0 | frontend | F-05 | done | |
| [F-07](F-07-prototype-page-and-scrubbing-gate.md) | Prototype page and scrubbing gate | 0 | both | F-03, F-05, F-06 | done | |
| [F-08](F-08-fit-validation-and-recovery.md) | FIT validation, truncated-file recovery and parse limits | 1 | backend | F-02 | done | |
| [F-09](F-09-upload-api-and-storage.md) | Upload API and workout storage | 1 | backend | F-03, F-08 | done | — |
| [F-10](F-10-storage-limit-and-status.md) | Storage limit and status endpoint | 1 | backend | F-09 | done | — |
| [F-11](F-11-upload-page.md) | Upload page | 1 | frontend | F-09, F-10 | done | user: greyed-out drop zone during an upload, by hand |
| [F-12](F-12-owner-api.md) | Owner API: draft data, settings, delete, original download | 1 | backend | F-09 | done | user: tab in description? limits in UP-4? |
| [F-13](F-13-activity-page-layout.md) | Activity page layout and template | 1 | frontend | F-07 | done | user: Lighthouse (AC 7) on a machine with Chromium |
| [F-14](F-14-units-and-theme.md) | Units, pace or speed, and theme | 1 | frontend | F-13 | done | |
| [F-15](F-15-publish-pipeline-and-static-page.md) | Publish pipeline and static page | 1 | backend | F-12, F-13, F-14 | done | QA-15-r2-1 → F-21/F-30 design; r1-3 → F-22 |
| [F-16](F-16-start-and-end-hiding.md) | Start and end hiding | 1 | both | F-15 | done | |
| [F-17](F-17-range-selection-and-axis-toggle.md) | Range selection and x-axis toggle | 1 | both (backend first) | F-13 | done | — (stored-split jump fixed by F-73) |
| [F-18](F-18-laps-and-splits-table.md) | Laps and splits table | 1 | both (backend first) | F-17 | done | |
| [F-19](F-19-edit-page-and-settings.md) | Edit page: draft view and settings panel | 1 | both (backend first) | F-12, F-13 | done | |
| [F-20](F-20-publish-share-delete-controls.md) | Publish, Share and delete controls | 1 | both (backend first) | F-15, F-19 | done | network log check (user) |
| [F-21](F-21-lifetime-and-expiry.md) | Lifetime and automatic expiry | 1 | backend | F-12, F-15 | done | |
| [F-22](F-22-caching-and-security-headers.md) | Caching, fast removal and security headers | 1 | backend | F-16, F-21 | waiting on user | user: browser check through the pinned Caddy 2.11.7 (`build/tools/caddy-2.11.7/caddy`): no CSP errors, map tiles, Copy link and owner download, a published page with Go stopped makes no /api request |
| [F-23](F-23-preview-card-and-indexing.md) | Preview card, Open Graph and indexing | 1 | both (backend first) | F-16 | done | checked by the user 12 Nov |
| [F-31](F-31-server-deploy-and-monitoring.md) | Server, deploy and monitoring | 1 | backend | F-22 | done | checked by the user 12 Nov |
| [F-25](F-25-route-colouring.md) | Route colouring by metric | 1 | frontend | F-06, F-14 | done (rework 8 Nov 2026) | user: AC 5 scrub record on ride-12h (qa r2) fixed |
| [F-26](F-26-fullscreen-map.md) | Fullscreen map | 1 | frontend | F-06, F-13 | done | |
| [F-27](F-27-reports-api-and-operator-delete.md) | Reports API and operator delete command | 1 | backend | F-15 | done | checked by the user 12 Nov |
| [F-28](F-28-report-form.md) | Report form | 1 | frontend | F-13, F-27 | done | checked by the user 12 Nov |
| [F-29](F-29-about-page-and-attributions.md) | About page and attribution list | 1 | both | F-13 | done | checked by the user 11 Nov |
| [F-30](F-30-regenerate-command.md) | Regenerate command | 1 | backend | F-21, F-23, F-31 | done | r1-6 memory overlap accepted by the user 4 Nov; VPS 29 Nov: 3 workouts in 1.4 s (≈ 47 s per 100), exit 0, no OOM; AC 10 with 100 workouts still unmeasured |
| [F-33](F-33-fullscreen-cursor-readout.md) | Cursor readout in the fullscreen map | 1 | frontend | F-26 | done | device check and fullscreen scrub (responsive) confirmed by the user 5 Nov |
| [F-32](F-32-mvp-launch-checks.md) | MVP launch checks | 1 | both | F-08 to F-33 (except F-24) | QA r1 ready (local checks) | user: U-1 to U-10 on the deployed current release (qa r1; U-7c dropped); `parse -original` on one real file per brand |
| [F-35](F-35-zip-upload.md) | Zip upload | 2 | frontend | F-11 | done | zip uploads checked by the user 11 Nov |
| [F-36](F-36-preview-image-with-map-context.md) | Preview image with map context | 2 | both | F-23, F-20, F-30 | done | user: browser, messenger and card look checks (qa r1 list), VPS memory.peak |
| [F-34](F-34-ios-shortcut-upload-link.md) | iOS Shortcut upload link | 2 | both (backend first) | F-29, F-31 | done | user: iPhone Shortcut check (AC 5, qa r1 q1), About look |
| [F-37](F-37-report-notification-links.md) | Report notification links | 2 | both (backend first) | F-27, F-29, F-31 | done | user: lock-screen text shows no key (AC 41; links checked 9 Nov) |
| [F-38](F-38-impressum-page.md) | Impressum page | 2 | both (backend first) | F-29, F-31, F-37 | done | user: /robots.txt check; phone and dark-mode look (page and /api 404 checked 9 Nov) |
| [F-39](F-39-how-to-use.md) | How to use | 2 | frontend | F-14, F-17, F-18, F-26 | done | user: first-visit hint (fresh browser), Android back closes the dialog, blocked site data (qa r1); Esc checked 10 Nov; dialog header, × and iOS scroll lock checked by the user 25 Nov (one unexplained glitch seen once, not reproduced; accepted) |
| [F-40](F-40-shareable-range.md) | Shareable range | 2 | frontend | F-17, F-18, F-39 | done | user: 360 px wrap, plain-HTTP fallback field, Caddy logs free of range= checked on the VPS 29 Nov (qa r1); link round trip and Back checked 10 Nov |
| [F-41](F-41-summary-tints.md) | Summary tints | 2 | frontend | F-13, F-14 | done | checked by the user 10 Nov (both themes) |
| [F-42](F-42-multisport-sections.md) | Multisport sections | 2 | both (backend first) | F-15, F-17, F-18, F-26 | done | checked by the user 11 Nov (charts, map, real triathlon); open: hidden start/end, no-JS, dark mode (qa r1) |
| [F-43](F-43-device-info.md) | Device and sensor info | 2 | both (backend first) | F-15, F-19, F-29 | done | user: hand checks 1–4 (qa r1); minors r1-1..4 fixed |
| [F-44](F-44-pool-summary.md) | Pool length and lengths in the summary | 2 | both (backend first) | F-15, F-19, F-41 | done | user: hand checks 1–4 (qa r1); minors r1-1..4 fixed |
| [F-45](F-45-suggested-title.md) | Suggested title | 2 | both (backend first) | F-16, F-19, F-29, F-42 | done | checked by the user 12 Nov (suggested title) |
| [F-46](F-46-laps-and-splits.md) | Laps and splits: lap triggers and split presets | 2 | both (backend first) | F-18, F-40, F-42, F-44 | done | checked by the user 12 Nov (drop-down, iPhone mini); open: pool splits on a real file, phone scrub trace (AC 41) |
| [F-47](F-47-trim.md) | Trim start and end | 2 | both (backend first) | F-16, F-19, F-20, F-30, F-36, F-42, F-44, F-45, F-46 | done | — (checked by the user 12 Nov) |
| [F-48](F-48-pool-strokes.md) | Pool swims: lengths and stroke type | 2 | both (backend first) | F-44, F-46, F-47 | done | checked by the user 13 Nov; minors r1-1 to r1-4 fixed; a length under 2 samples is not selectable (accepted by the user 13 Nov) |
| [F-49](F-49-zones.md) | Heart-rate and power zones | 2 | both (backend first) | F-15, F-17, F-19, F-42, F-47 | done, checked by the user 14 Nov | — |
| [F-51](F-51-split-comparison-chart.md) | Lap and split comparison chart | 2 | frontend | F-18, F-42, F-46, F-47, F-48, F-49 | done, chart checked by the user 14 Nov (colours, spacing, elevation overlay) | user: theme strip check on iPhone (659c6be); AC 10 timing not measured |
| [F-50](F-50-power-curve-and-best-efforts.md) | Power curve and best efforts | 2 | frontend | F-17, F-18, F-40, F-42, F-47, F-49 | done (QA r1 ready) | user: browser check (tables, curve in both themes, wording, tap a row), curve timing on the phone (QA-50-r1-4); minors r1-1 to r1-3 fixed 21 Nov |
| [F-59](F-59-container-image-and-install-paths.md) | Container image and install paths | — | backend | F-31, F-30, F-37, F-38 | built, QA r1 ready with conditions | real-host checks (qa/F-59-container-image-and-install-paths-r1.md; first tag on GitHub and the operator's rootless Podman install done 18 Nov with v0.9.1; Compose and bare metal wait until another hoster installs them); the Caddy tag restore on a refused patch (QA-59-r1-1 fix; checked only when a real patch is refused) |
| [F-52](F-52-auto-update.md) | Optional automatic updates for hosters | — | backend | F-59, F-31, F-30, F-37 | built, QA r2 ready with conditions | real-host checks (qa/F-52-auto-update-r2.md; first signed release, DNS key and `latest` done 18 Nov with v0.9.1; first nightly update on the operator's Podman host done 20 Nov (v0.9.1 → v0.10.0); VPS 29 Nov: no secret in `ps`, a stopped run logs `none`, `workouts` cannot write /etc or /usr/local; still on that host: no root process, the update unit's sandbox lines; Compose units wait for another hoster; the refused Caddy patch is checked only when a real patch is refused) |
| [F-60](F-60-bare-metal-auto-update.md) | Automatic updates for bare-metal installs | — | backend | F-59, F-52 | built, QA r3 ready with conditions, minors fixed | real Debian 13 host run before the first bare-metal release (qa/F-60-bare-metal-auto-update-r3.md), incl. the section 7 migration with the first release with the `/etc/workout-explorer` layout |
| [F-58](F-58-summary-explained.md) | How the summary is computed | — | both | F-13, F-39 | built, QA r1 ready with conditions, minors fixed | browser checks (qa/F-58-summary-explained-r1.md, "What the user should check by hand") |
| [F-55](F-55-start-end-hiding-radius.md) | Selectable radius for start and end hiding | — | both (backend first) | F-16, F-19, F-36, F-47, F-58 | built, QA r1 ready with conditions, minors fixed | browser checks and a local migration run (qa/F-55-start-end-hiding-radius-r1.md, "What you should check by hand") |
| [F-57](F-57-gpx-route-download.md) | GPX route download | — | both (backend: `Route.Gpx`) | F-16, F-47, F-55, F-56 | built, QA r1 ready with conditions, minors fixed | device checks (qa/F-57-gpx-route-download-r1.md, "What the user should check by hand") |
| [F-56](F-56-map-pins.md) | Map pins | — | both (backend first) | F-16, F-19, F-26, F-47, F-55 | ready with conditions (QA r3, 21 Nov 2026: Add pin at the selected point or range), minors fixed; pin dialog QA r1 24 Nov 2026, ready with conditions, minors fixed, both layouts checked by the user 24 Nov 2026 | user: browser/device checks (pin dialog: fullscreen Esc, Android back, iPhone keyboard and zoom; pin placing, markers, layouts, icons and colours in both themes, 60 fps with 50 pins); local migration v10 plus regenerate before release |
| [F-53](F-53-my-workouts.md) | My workouts on this device | — | frontend | F-20, F-29 | ready with conditions (QA r1, 20 Nov 2026) | user: browser checks (network view, phone portrait, Safari private/blocked storage, JavaScript off) |
| [F-54](F-54-translated-interface.md) | Translated interface: German, Spanish, French | — | both (backend first) | all features with text; F-53 | ready with conditions (QA r2, 20 Nov 2026) | user: native-speaker review, browser/phone checks (network view, German throttled first view, LCP, Safari prefix read, portrait); minors QA-54-r2-1 to r2-3 fixed 21 Nov |
| [F-61](F-61-satellite-map-layer.md) | Satellite map layer | — | frontend (backend: CSP) | F-06, F-14, F-22, F-26, F-29, F-36, F-56, F-54 | done | — |
| [F-62](F-62-show-my-location.md) | Show my location on the map | — | frontend (backend: `Permissions-Policy`) | F-06, F-22, F-26, F-29; F-61 if built after it | ready with conditions (QA r1, 21 Nov 2026), minors fixed | user: phone checks (qa/F-62-show-my-location-r1.md: network log, standing still, pan/follow incl. fullscreen, app switch, dot in both themes and Satellite, 60 fps) |
| [F-63](F-63-ios-shortcut-hint-on-upload-page.md) | iOS Shortcut hint on the upload page | — | both (backend first) | F-34, F-11, F-38, F-54 | ready with conditions (QA r1, 22 Nov 2026), minor fixed | user: iPhone check (light/dark, portrait/landscape, tap opens the Shortcut), network log with the setting on |
| [F-64](F-64-laps-and-splits-per-multisport-leg.md) | Laps and splits per multisport leg | — | both (backend first) | F-42, F-46, F-47, F-48, F-51, F-54 | ready with conditions (QA r1, 22 Nov 2026), minors fixed | user: triathlon in German, both themes, phone and desktop; trimmed triathlon; ride-12h 60 fps, LCP |
| [F-65](F-65-owner-added-laps.md) | Owner-added laps | — | both (backend first) | F-18, F-46, F-47, F-48, F-51, F-54, F-55, F-56; F-64 if built first | ready with conditions (QA r2, 22 Nov 2026; one- and two-column add controls checked by the user 23 Nov 2026) | user: keyboard focus, themes, screen reader, LCP, ride-12h 60 fps with 100 boundaries; local migration v11 plus regenerate (data file v7) before release; minor QA-65-r2-1 (test: focus to the next × after a removal) |
| [F-66](F-66-remove-auto-laps.md) | Remove auto-laps | — | both (backend first) | F-46, F-47, F-48, F-51, F-54, F-64, F-65 | ready with conditions (QA r2, 23 Nov 2026) | user: hand checks (qa/F-66-remove-auto-laps-r2.md: themes, phone, touch, screen reader, LCP, ride-12h 60 fps, no-JS page) |
| [F-67](F-67-multisport-leg-picker.md) | Multisport leg picker | — | frontend | F-17, F-40, F-42, F-54, F-64 | ready with conditions (QA r1, 24 Nov 2026), minors fixed | user: leg switch ≤ 100 ms on a phone, 60 fps scrubbing in a leg view, 360 px in four languages, themes, keyboard and screen reader, map fit incl. hidden ends, no chart jump, edit page (qa/F-67-multisport-leg-picker-r1.md) |
| [F-69](F-69-time-based-splits.md) | Time-based splits | — | frontend | F-46, F-48, F-51, F-54, F-64 | ready with conditions (QA r1, 24 Nov 2026), minors fixed | user: 360 px light/dark, ride-12h 1 min (no chart, 60 fps), stop row elapsed vs moving, triathlon legs (no pool group), DE/ES/FR keep preset (qa/F-69-time-based-splits-r1.md) |
| [F-70](F-70-report-notification-services.md) | Report notifications through other services | — | backend | F-27, F-29, F-37, F-52, F-59, F-60 | ready with conditions (QA r2, 24 Nov 2026), minors fixed | user: real ntfy message on phone incl. delete button on iOS (F70-V1), no link on lock screen; About with ntfy in four languages (sentence only with ntfy); one updater failure alert arrives once (qa/F-70-report-notification-services-r2.md) |
| [F-68](F-68-extra-sensor-streams.md) | Extra sensor streams | — | both (backend first) | F-02, F-03, F-04, F-05, F-17, F-47, F-49, F-50, F-54 | ready with conditions (QA r1, 24 Nov 2026), minors fixed | F68-Q1: Stryd field strings unverified (needs someone with a Stryd file); user: 360 px portrait/landscape in DE/ES/FR (no jump, labels fit), both themes, imperial units, 60 fps scrub with all ten charts (qa/F-68-extra-sensor-streams-r1.md) |
| [F-71](F-71-comparison-chart-asymmetric-axis.md) | Comparison chart: non-symmetric value axis | — | frontend | F-51; F-64, F-69 | built (small lane, 25 Nov 2026) | user: browser check of the comparison chart on an interval run and on ride-12h (median line, band, break marks, edge labels; median label left the axis, it is in the header) |
| [F-72](F-72-swim-distance-in-yards.md) | Swim distance in yards | — | frontend | F-14, F-44, F-46, F-48, F-54, F-56, F-64, F-65, F-67, F-69 | ready with conditions (QA r1, 25 Nov 2026), minors fixed (QA-72-r1-2 not applied: costs entry bytes) | Playwright 25 Nov: checks 1–3, 5–7 pass (Chromium, WebKit); pins and added laps in yd and the fullscreen strip covered by `f72-open-water.pw.mjs` (leg unit fix 27 Nov 2026); open: 60 fps scrub (qa/F-72-swim-distance-in-yards-r1.md); accepted: a draft trimmed to only its swim shows yd in the summary, mi elsewhere until published (YD-2a) |
| [F-73](F-73-remembered-split-without-layout-jump.md) | Remembered map split without a layout jump | — | both (frontend first; backend: CSP hash) | F-13, F-17, F-22, F-54 | done | done: stored split checked by the user 25 Nov; hand checks 1–6 run with Playwright (Chromium, WebKit, Firefox) 25 Nov, all pass |

Phase 0: 7 features. Phase 1: 25 features. Phase 2: 18 features (F-35, F-36, F-34, F-37, F-38, F-39, F-40, F-41, F-42, F-43, F-44, F-45, F-46, F-47, F-48, F-49, F-50, F-51, detailed). F-24 discarded 14 Nov 2026 (see [Discarded ideas](#discarded-ideas)). New features have no phase (backlog scheme, 14 Nov 2026): F-52 to F-77.

## Backlog

Since 14 Nov 2026 (past the MVP) the backlog has three categories:

- **Planned:** will be built. Has a feature file and a row in the table above, in build order.
- **Idea:** worth keeping, no commitment, no order. One line in [Ideas](#ideas), no feature file. When the user says "build idea X", it gets a feature file with the next F-number and becomes Planned.
- **Fix:** bugs and QA minors. Kept in the feature's Waiting on column, no separate list.

Requirement IDs stay. Priority (Must/Should/Could) and phase stay on existing entries but are not set on new ones.

### Ideas

- Compare two workouts on charts and map, aligned by distance or time (notes: decision log, 6 Nov 2026; conflicts with the 30-day lifetime)

### Discarded ideas

- F-24 viewer download of the published data (SH-8 viewer part): discarded 14 Nov 2026, minimal use, not worth the risks and effort. Feature file kept, marked discarded; the parked branch `wip/f-24-export` can be deleted.
- Privacy zones around chosen places (SH-3): discarded 14 Nov 2026; start and end hiding with a selectable radius covers the need (F-55).
- Photos on pins (PIN-3): discarded 14 Nov 2026; stores people's images, against "store as little as possible".
- Share target / PWA (share a FIT file from another app): discarded 14 Nov 2026; browser storage differs between Safari and a home-screen app, which would confuse users. The iOS Shortcut (INF-5) and zip upload stay.
- Keyboard control of charts: discarded 14 Nov 2026; accessibility is not a goal.
- GPS dropouts drawn as gaps on the map: discarded 14 Nov 2026; dashed segments (14 Oct 2026) already show them.
- GPX and TCX upload: discarded 14 Nov 2026; FIT files are the only way in (non-goals).
- Browser fullscreen API for the fullscreen map (OQ-100): discarded 14 Nov 2026; the CSS overlay stays.
- "Revisit if a real file shows it" risks (bad first or last GPS fix, SH-4; truncated file inside a transition, OQ-39): discarded 14 Nov 2026; accepted as they are.

## Requirement coverage

Every requirement with priority Must or Should is in the MVP: the scope table marks the Should items (AP-9, AP-15, SH-4, SH-8 owner download, DS-4) as MVP; the SH-8 viewer download was dropped on 14 Nov 2026, UP-11 is Should within phase 2 (F-35); and the Must items not named in it (e.g. UP-2, UP-4, SH-1, SH-2, SH-6, AC-1, AC-4, AC-5, INF-3) are treated as MVP by their priority.

| Requirement | Priority | Covered by |
| --- | --- | --- |
| UP-1 Upload, two links | Must | F-09, F-11 |
| UP-2 Validation, unsupported types | Must | F-08, F-09, F-11 |
| UP-3 Truncated-file recovery and notice | Must | F-08, F-19 |
| UP-4 Preview before publishing; same page edits | Must | F-12, F-15, F-19, F-20 |
| UP-7 Lifetime and expiry | Must | F-09, F-12, F-13, F-19, F-21 |
| UP-8 Storage limit and notice | Must | F-10, F-11 |
| UP-9 Identifying data removed on upload | Must | F-09, F-12, F-29 |
| UP-10 Upload messages | Must | F-09, F-11 |
| UP-11 Zip archive opened in the browser | Should (phase 2) | F-35 (phase 2) |
| UP-12 Speed spike filter | — (planned) | F-74 |
| UP-5 Suggested title (sport, time of day, nearest town) | Could (phase 2) | F-45 (phase 2) |
| UP-6 Trim start and end | Could (phase 2) | F-47 (phase 2) |
| AP-1 Header | Must | F-13 |
| AP-2 Summary strip | Must | F-02, F-08, F-13; totals after a trim: F-47 (phase 2); max speed without removed spikes: F-74 (planned) |
| AP-3 Map, no-location hint | Must | F-06, F-16 |
| AP-4 Stacked charts | Must | F-04, F-05; extra sensor streams: F-68 (planned) |
| AP-5 Time/distance axis | Must | F-17 |
| AP-6 Linked cursor | Must | F-05, F-06; readout in the leg's unit on multisport workouts: F-67 (planned) |
| AP-7 Range selection | Must | F-17 |
| AP-8 Laps and splits | Must | F-18; lap triggers, splits only without laps: F-46 (phase 2); stroke column, lengths view: F-48 (phase 2); laps and splits per multisport leg: F-64 (planned); owner-added laps: F-65 (planned); remove auto-laps: F-66 (planned) |
| AP-9 Route colouring | Should | F-25 |
| AP-15 Fullscreen map (MVP part) | Should | F-26 (pins in fullscreen: phase 2) |
| AP-17 Two columns on wide screens | Must | F-13, F-17 (splitter), F-19; remembered split without a layout jump: F-73 (planned) |
| AP-18 Pinned map on a phone | Must | F-13, F-19, F-26 |
| AP-21 Cursor readout in the fullscreen map | Must | F-33 |
| AP-19 Range in the link | Could (phase 2) | F-40 (phase 2) |
| AP-20 Split distance presets per sport | Could (phase 2) | F-46 (phase 2); per multisport leg: F-64 (planned); time presets: F-69 (planned) |
| AP-22 How to use, first-visit range hint | Could (phase 2) | F-39 (phase 2) |
| AP-12 Multisport legs as sections | Could (phase 2) | F-08 (MVP: one workout, sport, transitions); F-42 (phase 2); laps and splits per leg: F-64 (planned); leg picker: F-67 (planned) |
| AP-14 Device and sensor info | Could (phase 2) | F-43 (phase 2) |
| AP-13 Pool swims: lengths and stroke type | Could (phase 2) | F-48 (phase 2) |
| AP-16 Pool length and lengths in the summary | Could (phase 2) | F-44 (phase 2) |
| AP-10 Heart-rate and power zones | Could (phase 2) | F-49 (phase 2) |
| AP-11 Power curve and best efforts | Could (phase 2) | F-50 (phase 2) |
| AP-23 Lap and split comparison chart | Could (phase 2) | F-51 (phase 2); non-symmetric value axis: F-71 (planned) |
| AP-24 How the summary is computed (dialog) | — (planned) | F-58 |
| AP-25 Show my location on the map (opt-in, kept in the browser) | — (planned) | F-62 |
| AP-26 Robust chart axis: far outliers drawn clipped | — (planned) | F-74 |
| AP-27 Climbs: found automatically, listed, marked on the elevation chart and map | — (planned) | F-77 |
| SH-1 Unguessable URL | Must | F-09, F-15 |
| SH-2 Draft / published (unlisted), no unpublish | Must | F-09, F-12, F-15, F-19 |
| SH-4 Start and end hiding | Should | F-16, F-19 |
| SH-5 Preview card | Must | F-23, F-32; F-36 in phase 2 |
| SH-12 Preview image with map context, made in the browser | Could | F-36 (phase 2) |
| SH-6 Share and copy-link buttons | Must | F-13, F-20 |
| SH-8 Owner download of the original (viewer download dropped 14 Nov 2026) | Should | F-12, F-20 |
| SH-9 Privacy notice | Must | F-13 |
| SH-10 Fast removal, recall notice | Must | F-15, F-16, F-20, F-21, F-22, F-30; F-47 in phase 2 |
| AC-1 Edit link shown only on the published page | Must | F-09, F-11, F-20 |
| AC-2, AC-3 | Removed | — (removed in the spec) |
| SH-7 iframe embed | Removed | — (removed in the spec, 11 Nov 2026) |
| AC-4 Delete removes everything | Must | F-12, F-20, F-21 |
| AC-5 Owner changes everything (MVP fields) | Must | F-12, F-19; trim: F-47 (phase 2); pins: phase 2 |
| AC-6 Published page with both links | Must | F-20, F-22 |
| AC-7 My workouts page on this device (drafts included) | — (planned) | F-53 |
| DS-1 Units, drop-down | Must | F-14, F-18; F-46 (phase 2) |
| DS-2 Sport-specific pace/speed | Must | F-14, F-25; swim distance in yards on imperial pages: F-72 (planned) |
| DS-3 English | Must | F-11, F-13, F-14, F-28 |
| DS-4 Light and dark theme | Should | F-14, F-15, F-29; F-38 (Impressum page, phase 2) |
| DS-5 Summary tints | Could (phase 2) | F-41 (phase 2) |
| DS-6 Translated interface (German, Spanish, French) | — (planned) | F-54 |
| DS-7 Map / Satellite toggle (Esri imagery, remembered in the browser) | — (planned) | F-61 |
| DS-8 Chart size: taller charts toggle, remembered in the browser | — (planned) | F-76 |
| SH-3 Privacy zones | Removed (14 Nov 2026) | — (selectable radius for SH-4 instead: F-55) |
| SH-4 Radius per end, two sliders (extension) | — (planned) | F-55 |
| PIN-1 to PIN-8 Map pins | within pins | F-56; "Add pin" inside the "+" menu: F-65 (planned) |
| PIN-9 public pins in the GPX route download | — (planned) | F-57 |
| SH-13 GPX route download | — (planned) | F-57 |
| INF-1 About page | Must | F-29 |
| INF-2 Report form, stored reports | Must | F-27, F-28 |
| INF-3 Operator delete | Must | F-27 |
| INF-4 Report notifications (Pushover, opt-in) | Must | F-27; viewing link and readable reason: F-37 (phase 2); other services (ntfy, HTTP callback): F-70 (planned) |
| INF-5 iOS Shortcut upload link (opt-in) | Could | F-34 (phase 2); hint on the upload page: F-63 (planned) |
| INF-6 Single-use delete link in the notification | Should (phase 2, assumed) | F-37 (phase 2) |
| INF-7 Impressum page (opt-in, text loaded by JavaScript, noindex) | Should (phase 2) | F-38 (phase 2) |
| INF-8 Automatic updates for hosters (opt-in, signed, latest release) | — (planned) | F-52; bare metal: F-60 |
| INF-9 Install paths: published image (Docker Compose, rootless Podman), bare metal (systemd) | — (planned) | F-59 |
| NFR Performance: LCP under 2.5 s | — | F-13, F-32 |
| NFR Performance: 60 fps on 12-hour workout | — | F-05, F-06, F-07, F-25, F-32 |
| NFR Performance: data file under 500 KB | — | F-03, F-07, F-32 |
| NFR Privacy: GDPR (EU hosting, policy, record, deletion) | — | F-12, F-29, F-31, F-32 |
| NFR Privacy: store as little as possible | — | F-09, F-11, F-27, F-31 |
| NFR Privacy: no tracking cookies | — | F-22, F-29 |
| NFR Privacy: `noindex` | — | F-15, F-23; F-38 (Impressum, `robots.txt`) |
| NFR Security: 128-bit IDs, hashed tokens | — | F-09, F-12; delete keys: F-37 |
| NFR Security: upload size, rate, uploads at once, parse limits; zip never reaches the server | — | F-08, F-09, F-11, F-31; F-35 in phase 2 |
| NFR Security: originals never public | — | F-12, F-22 |
| NFR Privacy: no data outlives its workout | — | F-12, F-21, F-27 |
| NFR Accessibility | — | **Deliberately not covered**: not a goal. Only Esc to leave fullscreen (F-26). |
| NFR Compatibility | — | F-11, F-13, F-26, F-32; F-35 in phase 2 |
| NFR Reliability | — | Guiding principle, not a target: edge-case criteria in every feature; corpus in F-02, F-08; end-to-end sweep in F-32 |
| NFR Operations: parser errors logged with device model | — | F-08, F-30, F-31 |

## Phase 2 (not broken down)

- Heart-rate and power zones; power curve and best efforts — AP-10, AP-11: detailed in [F-49](F-49-zones.md) and [F-50](F-50-power-curve-and-best-efforts.md).
- Privacy zones of 200 m to 1 km — SH-3: discarded 14 Nov 2026; a selectable radius for start and end hiding is planned as [F-55](F-55-start-end-hiding-radius.md).
- Map pins (types, sections, list, legend, hidden-section check, owner edits), including pins in the fullscreen map — PIN-1 to PIN-8, AP-15, AC-5: planned as [F-56](F-56-map-pins.md). PIN-9 (GPX export with pins) removed 14 Nov 2026; the route download is SH-13, [F-57](F-57-gpx-route-download.md), which since 21 Nov 2026 also holds the public pins as waypoints (PIN-9 reinstated).
- Shareable range — AP-19: detailed in [F-40](F-40-shareable-range.md).
- Summary colours — DS-5: detailed in [F-41](F-41-summary-tints.md).
- Multisport legs and transitions as sections — AP-12: detailed in [F-42](F-42-multisport-sections.md).
- Device and sensor info — AP-14: detailed in [F-43](F-43-device-info.md).
- Pool length and number of lengths in the summary — AP-16: detailed in [F-44](F-44-pool-summary.md).
- Suggested title from sport, time of day and nearest town (GeoNames attribution added to About) — UP-5, INF-1: detailed in [F-45](F-45-suggested-title.md).
- Lap triggers, splits only without device laps, split presets per sport — AP-8, AP-20: detailed in [F-46](F-46-laps-and-splits.md).
- Trim start and end, with totals recomputed — UP-6, AP-2, SH-8, AC-5: detailed in [F-47](F-47-trim.md).
- Pool swims: lengths and stroke type — AP-13: detailed in [F-48](F-48-pool-strokes.md).
- Lap and split comparison chart — AP-23: detailed in [F-51](F-51-split-comparison-chart.md).

## Questions for review

**Decided on 10 Oct 2026.** Every assumption below was accepted as stated, with these answers and changes:

- **1, 4:** fixed in the technical design and the backend agent (expiry job every minute; `robots.txt` does not block `/w/`).
- **2:** wording "This workout has expired or is not available."
- **12:** multi-session and chained files show **"Multisport"** as the sport (not the first session's sport). Narrowed on 15 Oct 2026 (OQ-36, below): only when the sessions have more than one sport.
- **25:** the About page names the operator and a contact address, as **placeholders** to be filled in before launch.
- **29:** cut order if time runs short: SH-8 viewer download, DS-4 dark theme, AP-15 fullscreen map, AP-9 route colouring. SH-4 is not cut.
- **Test corpus (added the same day, from F-02 architecture):** real FIT files are never committed, because they contain the route, times and the device serial number. Only generated synthetic FIT files are in the repo; real files and their expected output stay on the operator's machine, where F-02 AC 1's real part is verified. Broken-file samples (F-08) derive from synthetic files.

**Decided on 14 Oct 2026:**

- **MapLibre size (OQ-20, ADR-013):** the deferred MapLibre budget is "as shipped; 6.14: about 435 KB gzip (JS + worker + CSS)"; an increase of more than 10 % on a MapLibre upgrade is reported to the user (technical design, Performance budgets).
- **GPS dropouts dashed (AP-3):** the straight segment across a GPS dropout (samples without position) or a time gap (5 s or more between consecutive positioned samples) is dashed, so it doesn't look like recorded track (F-06 design v1.4; terms as in the technical design's Glossary). Updated: AP-3, technical design (Front end, step 4), F-06 scope and AC 4, F-25 (new AC: dropouts stay dashed when colouring is on).
- **Dropouts uncoloured (AP-9, F-25):** when the route is coloured by a metric, dashed segments across dropouts and gaps stay dashed and uncoloured; they have no recorded position, so colouring them would suggest data that isn't real.
- **Map start-up pause (OQ-21, F-06):** a single start-up pause of up to 300 ms per page load on the phone, when the map loads, is accepted.

**Decided on 15 Oct 2026** (F-07 metric questions; settles the spec's "Metric definitions" open question and question 5, 10 and 32 below):

- **Reference device (OQ-27):** iPhone 13 mini, iOS 27, Orion, Low Power Mode off, portrait, production build, synthetic `ride-12h` with the map in view; the in-page scrub record counts as the performance trace; desktop reference Firefox on Linux; Android checked in F-32. Reason: a mid-range phone representative of many devices (spec NFR Performance, F-07, F-32). Orion is not in the spec's Compatibility list; accepted, as it is WebKit-based like Safari.
- **Load failure (OQ-10):** "The workout data could not be loaded.", plus "Reload the page." for an unsupported format version; no technical detail (F-13).
- **Summary metrics (OQ-22):** no per-sport list; every AP-2 metric the workout has, missing ones hidden; the sport decides only pace or speed and the cadence unit; device totals, server-computed values where the device recorded none (AP-2, F-13).
- **Range panel (OQ-23), provisional:** distance, elapsed and moving time, gain, average speed or pace (distance ÷ moving time), average heart rate, power, cadence and temperature; missing samples left out, pauses add nothing; power averages include zeros, cadence averages exclude them. Review once visible (AP-7, F-17).
- **Whole-workout range (OQ-24):** may differ from the device totals in the summary; no note (AP-7, F-17).
- **Time axis (OQ-25), provisional:** elapsed time, pauses as breaks of their real width; the distance axis is the compact alternative (AP-5, F-17).
- **Self-crossing route (OQ-26):** nearest sample wins; on a tie within 3 px, the earliest (AP-6, F-06).
- **Laps and splits columns (OQ-28), provisional:** number, time, distance, average speed or pace, gain, average heart rate, power and cadence; device lap values where recorded; splits the same columns, computed (AP-8, F-18).
- **Preview card (OQ-28), the user's own choice:** workout name (truncated), moving time (elapsed time without GPS), distance and average heart rate when available. Replaces question 10's assumption (distance, moving time, gain) (SH-5, F-23).
- **Real long file (OQ-29):** the user provides one for information only; the gate stays on synthetic `ride-12h`; real files are never committed.

**Decided on 15 Oct 2026** (F-08 multi-session questions):

- **Elapsed time across sessions (OQ-35):** elapsed time is tracked across the entire workout. The summary's elapsed time is the time from the workout start to the last record, including transitions and gaps between sessions, not the sum of the sessions; the time axis and cursor count from the workout start across all legs (a swim of 1 h then 30 min of riding shows 1:30:00). Other additive totals stay summed over sessions (AP-2, AP-5, AP-6, F-08).
- **Sport of a multi-session file (OQ-36):** two or more sessions of one sport show that sport (e.g. cycling); "Multisport" only when the sessions have more than one sport. Narrows decision 12 (AP-12, F-08).
- **Anchor of the multi-session elapsed time (OQ-37):** the summary's elapsed time runs from the workout start, as on the time axis and cursor, not from the first record; it equals the cursor's elapsed time at the last record. They differ only when a session or lap starts before the first record. Decided by the user's OQ-35 answer, 15 Oct 2026 (AP-2, AP-5, F-08).
- **Transitions keep only position, distance, heart rate, elevation and temperature (OQ-38):** only sessions with sport "transition" (T1, T2) are transitions. During them, position (the route), distance, heart rate, elevation and temperature are kept and shown; every other per-sample value (speed or pace, cadence, power and the like) is dropped on the server, because changing outfit makes it meaningless. The user's words: "Let's keep the transitions simple. I want gps, heart rate and elevation." Follow-ups settled the same day: transition distance counts toward the total and the distance axis; transition time counts toward moving time ("triathlon counts the total time as result time"); summary average and max speed or pace, cadence and power leave transitions out (device or computed), heart rate includes them; ranges, laps and splits count transition distance and time; route colouring by speed, power or gradient draws transitions in the plain route colour, by heart rate as usual; a transition session counts as a sport, so ride, transition, ride stays "Multisport" (the sharer can edit the title) (AP-2, AP-4, AP-6, AP-7, AP-8, AP-9, AP-12, F-08).
- **File cut inside a transition (OQ-39):** accepted as built. A truncated file whose break lies inside a transition loses that transition's session, so its tail is not treated as a transition and keeps speed, cadence and power. The user's words: "damaged files are a bonus not a must-have". Revisit only if a real truncated file shows tail values the user calls wrong (AP-4, UP-3, F-08 design v1.4).

**Decided on 16 Oct 2026** (F-09 review and architecture questions OQ-40 to OQ-45):

- **Serial numbers removed on upload (UP-9):** the server blanks every serial-number field in the uploaded file, of the recording device and every sensor listed, before storing it as `original.fit`. They are not relevant to the workout, and storing them goes against "store as little as possible". The owner's download is the stored file, not a byte-identical copy. Updated: UP-9 (new), SH-8, INF-1, NFR Privacy, the spec's decided question "Keep the original FIT file?", technical design (Publish 2, Files on disk, Originals), F-09, F-12, F-20, F-24, F-29.
- **Other identifying fields (UP-9, INF-1), the user's answers to the six follow-up questions:** (1) ANT+ device numbers in `device_info` and ANT IDs in profile messages are blanked like serial numbers; (2) the user profile's name, gender, age, height and weight are blanked, resting and maximum heart rate kept; (3) `location` messages (saved places) are removed; (4) segment leaderboard entries are removed; (5) user-chosen names (sport profiles, devices) and developer fields are kept for now, to revisit when extra sensor streams (Later) are planned; (6) the About page lists everything removed, concretely. Updated: UP-9, SH-8, INF-1, NFR Privacy, scope table row, the spec's decided questions "Keep the original FIT file?" and "Other identifying fields in FIT files", technical design (Publish 2, Files on disk, Originals), F-09 (scope, AC on the synthetic file), F-12, F-20, F-29.
- **UP-9 revised and OQ-46 to OQ-48 (F-09 architecture):** the whole `user_profile` message is removed on upload, like saved locations and leaderboard entries; nothing from it is kept, including resting and maximum heart rate (replaces answer 2's "keep resting and max HR"), because the app never reads it and to store as little as possible; AP-10 (phase 2) zones come from zone messages in the file or from the sharer. OQ-46: ANT transmission-type fields are kept (with the device number blank, their 4 bits identify nobody). OQ-47: no longer applies. OQ-48: besides the UP-9 changes, the stored file may differ only in its framing (CRCs repaired, trailing non-FIT bytes and an incomplete last record dropped); the workout data is identical. Updated: UP-9, AP-10, INF-1, NFR Privacy, the spec's decided questions "Keep the original FIT file?" and "Other identifying fields in FIT files", technical design (Publish 2), F-09 (scope, synthetic-file AC, new framing AC, decisions), F-29.
- **OQ-49 and OQ-50 (F-09 architecture):** OQ-49: a truncated file is stored marked as unfinished, the FIT way (data size 0, header CRC 0, no file CRC), so it keeps the UP-3 notice and F-30 can rebuild it; F-09's framing AC now reads "with correct CRCs, or, for a truncated file, marked as unfinished without CRCs". OQ-50: `zones_target` and `time_in_zone` messages are stored as uploaded, including max, resting and threshold heart rate and threshold power; they identify no person or device, and AP-10 names zone messages as its source. Updated: UP-9, the spec's decided question "Other identifying fields in FIT files", technical design (Publish 2), F-09 (scope, synthetic-file AC, framing AC, decisions).
- **QA-09-r1 Q1 (UP-9 ANT IDs literal):** "every ANT+ device number of every sensor" is meant literally; F-09 had narrowed it to `device_info` and the sensor profiles. Also blanked: `ant_channel_id.device_number`, `segment_id.device_id`, and `segment_file.leader_activity_id` (another person's activity ID, consistent with removing leaderboard entries). Removed: the whole `ant_rx` and `ant_tx` messages (raw radio data that can contain sensor IDs; never used). Updated: UP-9, INF-1, technical design (Publish 2), F-09 (scope, AC 6, decisions), F-29.
- **VPS memory (OQ-51):** the server runs on a VPS with at least 2 GB RAM; the concurrent-upload default stays 4; F-31 caps the service's memory with systemd `MemoryMax`, based on the measured worst case with 4 uploads at once (QA measured 620–861 MB). Updated: NFR Operations (new row), technical design (Hosting, Server), F-31 (scope, two new ACs).
- **Segment account keys (OQ-52) and literal-reading additions:** blanked on upload: `user_profile_primary_key` in `segment_id` (148/4) and `segment_file` (151/4) and `leader_group_primary_key` in `segment_file` (151/8), because they point to people and the app never reads them; confirmed under the literal reading of UP-9, also blanked: `segment_file.leader_activity_id_string` (151/10, the leaders' activity IDs as text) and the dive-tank `sensor` fields in `tank_update` (319/0) and `tank_summary` (323/0), which hold an ANT channel ID and so a device number. Full list: `architect/ADR-023` item 4. Updated: UP-9, INF-1, technical design (Publish 2), F-09 (scope, AC 6, decisions), F-29.
- **Damaged record cuts the stored file (QA-09-r2-1, option a, decided 21 Oct 2026):** if the parser stops reading a FIT sequence early because of a damaged record (e.g. a definition with an invalid base type), the stored file ends at that record, like any truncated file; nothing after it is kept. The workout and the UP-3 "file was incomplete" notice are unchanged. Added to UP-9's allowed framing differences next to the OQ-48 items. Updated: UP-9, technical design (Publish 2), F-09 (scope, AC 7, decisions).
- **No long-term storage across upgrades (OQ-53, decided 21 Oct 2026):** (refined by follow-up 1 and OQ-55 below) the app does not store workouts long term. If a future FIT library version reads a stored original differently, or not at all, the workout is lost, and that is accepted. For `regenerate`: the deploy is never stopped to protect old workouts; a workout that regenerates shorter is accepted as is; a workout whose regeneration fails is deleted with everything stored for it, as on expiry (AC-4, UP-7). Replaces the technical design's "keeps its old files and the old bundle stays until the next successful run". Updated: UP-7, spec decided question "Workouts after an app upgrade", technical design (Versioning), F-30 (scope, AC 3, new AC), F-31 (deploy scope and AC, which kept the old bundle on failure).
- **Acceptance rule for malformed or crafted uploads (decided 21 Oct 2026, F-09 v1.9):** on malformed or crafted input, the upload may refuse a file that F-08's parser would accept, with "This file could not be read.". Privacy (UP-9) stays strict. ("Files from real devices are always accepted" was part of this rule until 22 Oct 2026, see below.) **OQ-54** (a compressed timestamp that depends on a removed message) is refused under this rule and closed. Updated: spec decided question "Malformed or crafted uploads", F-09 (requirements line, scope, new AC 14, decisions), coverage row UP-2.
- **Regenerate deletes only rejected files (OQ-53 follow-up 1, decided 21 Oct 2026):** `regenerate` deletes a workout only when the new version rejects its file. On a server-side failure, an interrupted run or a time limit, the workout is kept unchanged for the next run. Refines OQ-53. Updated: UP-7, spec decided question "Workouts after an app upgrade", technical design (Versioning, with a note on OQ-55), F-30 (requirements line, scope, new AC). OQ-55 was decided on 22 Oct 2026 (entry below).
- **Kept workouts and old bundles (OQ-55, decided 22 Oct 2026, the architect's suggestion):** `regenerate` deletes an old app bundle only once no kept workout refers to it. A workout kept after a server-side failure, an interrupted run or a time limit serves its previous files until a later run rebuilds it. The deploy reports kept workouts as well as deleted ones. A run stopped part-way leaves the unprocessed workouts unchanged; the next run rebuilds them. Updated: technical design (Versioning, note removed; Hosting, Deploys), F-30 (goal, scope, AC 1, two new ACs), F-31 (deploy scope, AC 2).
- **"Files from real devices are always accepted" removed (22 Oct 2026):** dropped from the acceptance rule for malformed or crafted uploads, because which errors a device may produce cannot be planned for. The rest of the rule stands, and UP-2 now states it: "A malformed or crafted file that cannot be stored with UP-9 applied may be refused with 'This file could not be read.'" Updated: UP-2, spec decided question "Malformed or crafted uploads", F-09 (scope, decisions).
- **About-page sentence (OQ-53 follow-up 2, decided 21 Oct 2026):** the About page says, exactly, "Workouts are not archived: after an app update, a damaged file may show less than before or be removed." Updated: INF-1, F-29 (scope, AC 2).
- **Parse time limit as a setting (decided 22 Oct 2026; ADR-017 rev. 7, `architect/F-09` D-30):** `WORKOUT_EXPLORER_PARSE_TIMEOUT`, whole seconds, default 10, range 5 to 60; an invalid value stops the server at start. `regenerate` uses the same limit (one `EnvironmentFile=` for the unit and the deploy); Caddy's `/api/*` timeouts stay at or above 120 s + 6·T. Updated: NFR Security, F-09 (scope, AC, decisions), F-30 (scope), F-31 (scope, AC). The technical design already had it (Configuration; Security and privacy, Uploads).
- **Default storage cap 1 GB (decided 23 Oct 2026, F-10 S-1):** when `WORKOUT_EXPLORER_STORAGE_LIMIT_MB` is unset, the cap is 1,000 MB (1 GB), not 10 GB; better safe than sorry, and the operator raises it with the setting. Range unchanged (1 to 1,000,000 MB). Updated: technical design (Configuration), `architect/F-10` S-1.
- **Upload page (F-11 design OQ-56 to OQ-58, and several files dropped, decided 23 Oct 2026):** (OQ-56) F-11 AC 1 is met when the browser opens the new draft's edit link; rendering the edit page is F-19's job (F-19 AC 1). (OQ-57) no Android phone is available now, so the Android Chrome part of F-11 AC 1 is checked in F-32 with the other Android checks. (OQ-58) the page texts suggested in the F-11 design are accepted for now; refined wording can come later. If several files are dropped at once, only the first is uploaded, with no message; while an upload is running, the drop zone and the file picker are disabled, so no second upload starts until the first ends (success or error). Updated: F-11 (scope, AC 1, new AC on the disabled state), F-32 (scope, new AC); technical design (Repository layout, Front end implementation notes: upload page in plain TypeScript, ADR-024).
- **Owner API (F-12 design OQ-59, OQ-60, title and description limits, token only in the header, decided 23 Oct 2026):** (OQ-59) the owner's original download is named `workout-YYYY-MM-DD.fit`, from the local start date, or `workout.fit` when there is no start time; the name is ASCII only and never uses the title. (OQ-60) F-12 AC 5 and AC 6 are ticked for what exists with F-12: the row, `private/{id}/`, the owner endpoints, and the check that no URL served by the Go process returns a private file; the public folder moves to F-15's ACs (gone after delete; no file under `public/` matches `original.fit` or `draft.bin`), reports to F-27's (deleted with the workout); F-22's Caddy AC stays as it is. Title at most 100 characters after trimming leading and trailing white space, description at most 1,000, both counted as Unicode code points; replaces question 17's assumed limits. Owner API calls accept the edit token only in the `Authorization: Bearer` header, and an owner API request with any query string gets the not-found response even when the header is valid (ADR-025, stricter than ADR-020 item 9); the edit link stays `/edit/{public_id}#{token}`, with the token in the fragment, so reloading a tab still works. Updated: F-12 (scope, AC 1, 4, 5, 6, new AC 7), F-15 (scope, publish path, two new ACs), F-27 (scope, new AC); technical design (Publish and view flow 4 and 5, Code structure: Lifecycle row and repository layout, Security and privacy: Private and draft workouts, IDs and tokens, Originals; Glossary: owner API, not-found response).
- **Uploads processed at once (OQ-44):** at most N uploads are processed at once, N a server setting from an environment variable, default 4; the next one gets "Too many uploads right now. Please try again in a minute." Updated: NFR Security, technical design (Uploads), F-09, F-11, F-31.
- **Messages (OQ-40), settles question 20:** too large "This file is larger than 20 MB."; rate limit "Too many uploads. Please try again later."; too many at once "Too many uploads right now. Please try again in a minute."; unreadable upload "The upload could not be read. Please try again."; server error "Something went wrong on the server. Please try again later." (UP-10, F-09, F-11).
- **Refused uploads count (OQ-41):** toward the 60 per hour (NFR Security, F-09).
- **IPv6 (OQ-42):** "per IP address" means per /64 prefix (NFR Security, F-09).
- **20 MB (OQ-43):** 20,000,000 bytes (UP-1, NFR Security, F-09, F-11).
- **Connection drop after storing (OQ-45):** the draft stays until it expires (AC-1, F-09).
- **"At upload" (UP-7, SH-8):** met by the draft edit page that opens right after upload; the upload request carries only the file (UP-7, SH-8, technical design Publish 1, F-09).

**Decided on 24 Oct 2026** (F-12 QA Q1 and the F-13 design questions OQ-61 to OQ-64):

- **Owner API text rules (F-12 QA r1 Q1, limits in the spec):** a tab in the description stays refused; line feed is the only control character allowed, as built. The title limit (100 characters after trimming leading and trailing white space) and the description limit (1,000 characters), counted in Unicode code points, are now in UP-4, with the control-character rule. The edit panel must not send a tab (F-19). Updated: UP-4, F-19 (scope).
- **Activity page (F-13 design OQ-61 to OQ-64, and the two breaks with the technical design):** (OQ-61) yes: the summary shows maximums for heart rate, power, cadence and temperature wherever the summary has them, as a second value in the same cell as the average. (OQ-62) the expiry is shown as "Expires in …", relative, so it depends on no time zone, computed in the browser from the UTC `expires_at`; a date, wherever one is shown, uses the browser's time-zone preference; with JavaScript off the static page cannot know "now", so the markup carries the expiry date as the fallback, in the workout's own time zone or in UTC when the workout has none, marked as an estimate ("Expires around 30 Oct 2026"; refined the same day, replacing a plain UTC date). Replaces the design's suggestion (the workout's own zone) for the JavaScript view; the fallback keeps it. (OQ-63) the engineer proposes the page's own texts, and the user reviews them once they are visible, as OQ-58 did. (OQ-64) the Lighthouse check waits until the user has a machine with Chromium; F-13 AC 7 stays as it is and is ticked later. Both breaks with the technical design are accepted: **no inline critical CSS** (one stylesheet from the site, no inline CSS or script) and **no Svelte hydration** (server markup adopted, Svelte only in empty slots; ADR-026). Updated: AP-2, UP-7, the spec's module list (header), F-13 (requirements line, scope, AC 1), F-18 (scope), F-19 (scope: expiry date in the browser's zone); technical design (Front end, Load order step 1; Published language; Repository layout; Dependency rules; Open technical questions, template row; Glossary: "Prototype page" replaced by "Page view model" and "Sample page / sample view model"). The F-13 design D-7 (expiry in the workout's zone) and D-4 (max values) follow in the architect's next revision.
- **F-13 page texts (OQ-63, follow-up):** the page texts the engineer proposed, as listed in the F-13 architecture document and the code, are accepted for now; review again when needed. No document changed.
- **Pool length and lengths in the summary (new request, for later):** pool swims show the pool length and the number of lengths swum in the summary. Added as AP-16 (Could, phase 2, provisional), next to AP-13 in the phase 2 list; no feature file, as phase 2 is not broken down, and no MVP feature (F-13, F-14, F-18) changes. Assumed, open in the spec: the device's session values (active lengths, rest lengths left out), labelled "lengths"; the pool length in the pool's own unit; hidden when not recorded, never computed. **Needs a workout data file format change** (backend and frontend): the session `pool_length`, `pool_length_unit` and `num_active_lengths` are read by neither F-02 normalisation nor the data file today (ADR-005 metadata is a closed schema; a new field bumps the version, item 9). Updated: spec (viewer story 9, scope table, AP-16, Open questions, Roadmap phase 2), Phase 2 list.
- **Activity page layout (new request, built as an F-13 follow-up before F-14):** on wide screens (desktop) the page has two columns: the map (or the no-location hint) on the left; the summary with the privacy notice, the charts, the range panel and the laps on the right; the header on top across the full width. The switch width is left to the design, as the spec sets no breakpoints elsewhere. On a phone (one column), a toggle button on the map keeps the map at the top of the screen while scrolling; off by default, smaller while kept at the top, not stored (like the units). Assumed: "smaller" means at most 40 % of the screen height; the toggle survives the fullscreen map (AP-15). Added as AP-17 and AP-18 (Must). Updated: spec (viewer stories 10 and 11, scope table, module list intro, AP-17, AP-18), F-13 (requirements line, scope, AC 11 and 12), F-26 (requirements line, scope), requirement coverage. F-17 and F-18 have no conflicting layout wording. Follow-up the same day (F-13 design v1.1, D-17 to D-20, OQ-65): the pinned map is at most 40 % of the screen height; an indoor workout, or one with no visible route, uses one column at every width (replacing the hint in the left column); on desktop the map stays in view (sticky) while the right column scrolls; on the phone the pinned map stays pinned until the end of the laps table; leaving fullscreen keeps the pinned state; the edit page (F-19) uses the same layout and toggle. Two columns start at 1024 px when there is a map. Updated: spec (module list intro, scope table, AP-17, AP-18), F-13 (scope, AC 7, 8, 11, 12), F-19 (requirements line, scope, AC), requirement coverage, technical design glossary ("Pinned map"). Later the same day, from trying the build (F-13 D-10, D-17 to D-19): on desktop the header and footer sit in the right column, the map is sticky, full window height and flush with the edges, the columns are 1:1, and the map credits sit at the top; on the phone the pinned map is 35 % of the screen height (a fixed small height on short landscape screens), the button reads "Pin map" / "Unpin map" (this drops the rule that the label avoids the word "pin"), the map credits are shown for 5 s or until the first touch on the map, then collapse to the "ⓘ" button, and the cursor readout is a card. QA-13-r2-2: the pinned map is not capped and need not be smaller than the unpinned map (on a tablet it may be larger; the user tries it first); the 40 % limit stays. Updated: spec (AP-17, AP-18), F-13 (scope, AC 11, 12).
- **Units, pace and theme (F-14 design OQ-66 to OQ-68, the suggestions, decided 24 Oct 2026):** (OQ-66) the pace sports (running, walking, hiking, swimming, rowing) show pace in the chart and the cursor readout too, with the axis flipped so faster is up and stops clipped at a slowest pace; the frontend engineer proposes that value and the user reviews it on screen. (OQ-67) swim distance is in kilometres or miles in the MVP, like every sport; yards come later with pool lengths (AP-13, AP-16, phase 2). (OQ-68) the upload page gets the same CSS-only light and dark theme in F-14; the About page gets it in F-29. Updated: DS-2, DS-4, F-14 (scope, out of scope, ACs), F-29 (requirements, scope, AC), coverage row DS-4, technical design (dependency rules, glossary "Units store"). Follow-ups, same day: imperial swims show miles and pace per 100 yd in the MVP, aligned when yards come with AP-13/AP-16; the generic "expired or not available" page gets the same CSS-only theme in F-15; route colouring by speed shows pace for the pace sports. Updated: DS-2, DS-4, AP-9, F-15 (depends on, requirements, scope, AC), F-25 (scope, AC), coverage rows DS-2, DS-4. Follow-up, 25 Oct 2026 (changes OQ-66): in the pace chart, stops (speed at or near 0) are gaps in the line and the cursor readout shows "–"; only moving stretches slower than the slowest pace are clipped to it. Changed again, 25 Oct 2026: no fixed per-sport slowest pace; the pace axis range comes from the workout's own data, slow outliers clip to the axis edge, stops stay gaps. Updated: DS-2, F-14 (scope, pace AC).

**Decided on 25 Oct 2026** (F-15 design questions OQ-69 and OQ-70):

- **Nothing private under `public/` (OQ-69):** the "same bytes as `draft.bin`" check was a stand-in for "nothing private leaks"; with hiding off, the public data file may equal `draft.bin`. Replaced by two checks: (a) no file under `public/` has the bytes of `original.fit`, after publish and after a regeneration (F-15); (b) with hiding on, no public file contains hidden data (F-16). Updated: F-15 (AC 10), F-16 (AC 1). F-12 AC 6 and the spec's NFR Privacy did not carry the check; unchanged.
- **Caddy checks for F-15 (OQ-70):** QA downloads a Caddy release binary locally (never committed) and runs it once with `deploy/Caddyfile` to tick F-15 AC 1, 5 and 6; automated Caddy checks stay in F-22. Updated: F-15 (note under the ACs).

**Decided on 26 Oct 2026** (F-16 design questions OQ-15 and OQ-71):

- **Fully hidden route (OQ-15):** when hiding removes every position of a workout that has location data, the public page says so in place of the map: "The entire route has been hidden by the uploader." Indoor workouts keep "No location data in this workout." This knowingly reveals hiding for a fully hidden route only; SH-9 notes the exception. The sharer still gets no warning. The wording names the uploader so viewers know the route was hidden on purpose, not lost by a fault (user, 26 Oct). A route that comes back within 300 m of the start later in the workout stays visible there; accepted, privacy zones (SH-3, phase 2) cover it. Updated: AP-3, SH-9, spec module list; F-16 (scope, AC 5, new ACs), F-06, F-13, F-19, F-23, F-25, F-26.
- **Bad first or last fix (F-16 QA-16-r1, decided 26 Oct 2026):** a stale or coarse first or last GPS fix more than 300 m from the real start or end moves the SH-4 circle, so the real start or end can stay public. Risk accepted for the MVP; revisit if a real recording shows it. No document changed.
- **How the 300 m is measured (OQ-71):** the start section runs until the track first leaves a 300 m circle (straight line) around the first position; the end section likewise around the last. A route that stays near its start or end is hidden more, or entirely. Updated: SH-4; F-16 (goal, scope, AC 1, AC 6, new ACs), F-19; assumption 14 below.
- **Range panel placement and clearing (OQ-72 to OQ-74, F-17 design, decided 26 Oct 2026):** the panel is hidden on every device until a range is selected; a one-line hint under the charts says how to select (drag; on touch, long-press then drag). In the one-column layout (phones) the panel sticks to the bottom of the screen while a range is selected. Only a tap on a chart outside the shaded part clears the range (besides the panel's clear control); taps on the map or elsewhere, and scrolls, never clear. With the design: range moving time and gain come from cumulative streams the server writes in data file format version 2 (ADR-029), so F-17 is owned by both, backend first. Updated: spec (module list, AP-7, AP-17, AP-18); F-17 (owner, requirements line, scope, ACs); technical design (stream table, size, range-stats note, glossary "Range", "Selection store"). F-13 unchanged.

**Decided on 29 Oct 2026** (viewer preferences):

- **Units remembered on the device (DS-1, F-14):** viewer preferences are remembered in the viewer's browser in `localStorage`, never in a cookie, and the server never sees them. The units choice is stored when the viewer uses the drop-down; it applies to every workout and edit page in that browser and wins over the browser-language default; broken or unavailable storage falls back silently to the default. Replaces "the choice is not stored" (DS-1, and "like the units" in the 24 Oct layout entry). The other viewer settings are decided in the next entry. Updated: spec (viewer story 7, DS-1, AP-18 wording, INF-1, NFR Privacy "no data outlives its workout"), F-14 (requirements line, scope, ACs), F-29 (scope, AC), technical design (Front end implementation notes).
- **Other viewer settings (same day, the suggestions):** the x-axis choice (AP-5) and the map/content splitter (AP-17) are remembered in `localStorage` like the units. A workout without distance shows time without overwriting the stored axis. The splitter, built as an F-17 follow-up on 28 Oct 2026, is now in AP-17: both two-column layouts, 30–70 %, on desktop also limited by the column minimums, double click or double tap restores the default and clears the stored split. Assumed: the split is stored separately for wide and short landscape screens, as their defaults differ. Not stored: the pinned map (AP-18) and the route colouring metric (AP-9, question 27). ~~Theme (DS-4) follows the OS, nothing to store.~~ Superseded 3 Nov 2026 (theme drop-down, entry below). Pin legend visibility (PIN-6) is decided with the phase-2 pin details. Updated: spec (AP-5, AP-17, INF-1), F-17 (requirements line, scope, ACs), F-29 (scope, AC), coverage row AP-17.
- **Layout jump with a remembered split (AP-17, 29 Oct 2026):** when a stored map/content split differs from the default, the layout may jump while the page loads, also on a cached reload; accepted for now. Possible later fix: an inline head script allowed by a CSP hash.

**Decided on 27 Oct 2026** (F-17 layout follow-up):

- **Range panel on desktop:** in two columns from 1024 px the panel sits in the page above the laps and splits table, not sticky; the laps move down when it appears (accepted). F-18 checks that the browser keeps a tapped lap row in place.
- **Phones in landscape:** a short landscape screen (under about 500 px tall) uses two columns when there is a map, split about 40 % map, 60 % content: map sticky on the left, range panel sticky at the bottom of the right column, no pin toggle. Phones in portrait keep one column with the pin toggle; desktop rules unchanged. The fixed small pinned-map height for short landscape screens is dropped (no toggle there). Built with F-17. Updated: spec (viewer story 11, scope table rows AP-17 and AP-18, module list intro, AP-7, AP-17, AP-18); F-13 (requirements line, scope, AC 11 to 13); F-17 (scope, ACs); F-18 (scope note).

**Decided on 29 Oct 2026** (F-18 design questions OQ-75 to OQ-80, every suggestion accepted):

- **Tapped row stays in place (OQ-75):** when a lap or split row tap makes the range panel appear, the tapped row stays in place on screen, in all layouts; this replaces "check the browser's scroll anchoring and report" (27 Oct 2026). A chart drag may still move the table down.
- **Laps or splits not remembered (OQ-76):** every page starts on laps.
- **No device laps (OQ-77):** with distance but no device laps the laps section is shown with "No laps recorded." and the switch offers splits; without laps and distance there is no section.
- **Transition laps (OQ-78):** a lap that starts in a transition gets no computed speed, cadence or power; it shows "–", as in the summary (AP-2, AP-4).
- **Panel vs lap row (OQ-79):** after a lap tap the panel's range values may differ from the device's row values; no note, as OQ-24.
- **Panel on a phone in portrait (OQ-80):** after a row tap the panel may be above the screen, as AP-7 places it; accepted.

Updated: spec (AP-7, AP-8); F-18 (owner both, backend first; scope; ACs).

**Decided on 29 Oct 2026** (F-19 design questions OQ-81 and OQ-82, both suggestions accepted):

- **Edit panel place (OQ-81):** at the top of the content column, above the header, always open: above everything in one column, at the top of the right column in two.
- **Saving (OQ-82):** one Save button with a clear saved or error state; unsaved changes are lost on leaving the page, with no warning.
- **Copy link on a draft (F-19):** the edit page hides "Copy link" while the workout is a draft; it appears once F-20's Share publishes the workout.
- **Stale lifetime option (QA-19-r1-2, accepted):** the lifetime options are computed once when the page opens; an option that became stale in a long-open tab is refused by the server (400). No fix.

Updated: F-19 (owner both, backend first, for ADR-030's stored to-be-hidden ranges); technical design (Data model, Repository layout, Dependency rules).

**Decided on 30 Oct 2026** (F-20 design questions OQ-83 to OQ-85, every suggestion accepted):

- ~~**Share while private (OQ-83):** Share and the header Copy link are hidden while the workout is private, as on a draft.~~ Superseded 30 Oct 2026 (private removed): hidden only on a draft.
- ~~**First-open notice (OQ-84):** no close button; it stays for the whole visit and never shows again after a reload or later open.~~ Superseded the same day by the published page (below).
- **Publish with unsaved changes (OQ-85):** Publish saves the changes first and publishes only if the save succeeds; otherwise it shows the error and does not publish.
- **Publish server error (F-20, accepted edge case):** if publish fails with a server error, a reload may show the workout as published with no page until the next saved change or the next deploy. No fix.

**Decided on 30 Oct 2026** (user, edit link after upload and abandoned drafts; replaces the first-open notice, OQ-84 superseded):

- **Draft shows no links:** upload opens `/edit/{public_id}#{token}` with settings and draft preview; no viewing link, no edit-link notice (UP-4, AC-1).
- **Published page (AC-6):** only a successful publish (unsaved changes saved first, OQ-85) opens `/published/{public_id}#{token}`, token in the fragment only. It shows the viewing link and the edit link, each with Copy, a big warning that the edit link is the only way to change or delete the workout and cannot be recovered, and "Back to edit". A reload shows it again; it can be opened later whenever the workout is not a draft; on a draft it sends the owner to the edit page.
- **Edit page Share:** stays after publishing (OQ-83; revised below).
- **Abandoned drafts (UP-7, SH-2):** a workout never published is deleted 48 hours after upload (hours, not calendar days), or at the end of its lifetime if earlier, by the expiry sweep (F-21), only to free space early. Once published, the chosen lifetime counts from upload, unchanged.
- **`&new` marker:** no longer needed (architecture hand-off: ADR-020 rev. 1, F-11, F-19 E-3, F-20 C-5).
- ~~**Open:** the published page while private (spec Open questions; assumed: viewing link hidden, edit link shown).~~ Superseded 30 Oct 2026: no private state.

Updated: spec (UP-1, UP-4, UP-7, SH-2, SH-6, AC-1, new AC-6, scope table, open questions); technical design (Publish 4, 6, 7; Lifetime; glossary); F-11, F-19, F-20, F-21, F-22.

**Decided on 30 Oct 2026** (user, private state removed; supersedes assumption 19 and the private parts of OQ-83):

- **Two states (SH-2):** draft or published (unlisted). Publishing cannot be undone; the owner can still change settings and delete. No visibility control on the edit page.
- **Share and Copy link (OQ-83 revised):** hidden only on a draft.
- **Published page (AC-6):** shown whenever the workout is published; on a draft it sends the owner to the edit page. The open question about it while private is dropped.
- **Draft line (UP-7, F-20; main session, suggestion accepted pending user objection):** on a draft the edit page shows "Unpublished drafts are deleted 48 hours after upload."
- **Open:** confirm before publishing, now that it cannot be undone (spec Open questions; assumed: no confirmation).
- **Built behaviour to remove (architect hand-off):** `private` in the schema (F-09, ADR-019), the owner `PATCH` visibility field (F-12 O-6), the unlisted ↔ private path (F-15, ADR-028), the visibility control (F-19), private handling of Share and the published page (F-20 C-3, C-4, OQ-83).

Updated: spec (stories 4, scope table, UP-4, UP-7, SH-2, SH-5, SH-6, SH-10, AC-5, AC-6, open questions); technical design (Publish 4, Data model, Security and privacy, Open technical questions, glossary); F-09, F-12, F-15, F-19, F-20, F-21, F-22, F-23, F-27, F-32.

**Decided on 30 Oct 2026** (user, F-20 design OQ-86 and the F-21 hand-off, suggestions accepted):

- **Show links (OQ-86, AC-6):** once published, the edit page's Share block has a "Show links" button that opens the published page (`/published/{public_id}#{token}`).
- **Overdue draft (F-21):** the owner API treats a draft past `created_at` + 48 h that the sweep has not yet removed as not found, like an expired workout.

Updated: F-20 (scope, AC), F-21 (AC), F-20 design (OQ-86).

**Decided on 31 Oct 2026** (user, F-21 design OQ-87 and F-31 deployment):

- **Expiry while Go is down (OQ-87, SH-10):** accepted as suggested. While the Go server is down, Caddy may keep serving published pages whose lifetime ended meanwhile; SH-10's 60 s holds only while Go runs. On restart the overdue workout is deleted before Go serves again. Updated: F-21 (AC 6), F-21 design (OQ-87).
- **Deployment (F-31):** Go and Caddy run together in one Docker setup (e.g. compose), so they start and stop together. The Go + Caddy split may be reworked later. Replaces "Go binary under systemd" in F-31 and the technical design (Hosting and operations); that text is flagged for the architect. Updated: F-31 (scope).
- **Remembered map split (OQ-88):** not now. The accepted layout jump stays; no inline `<head>` script in F-22 (ADR-032 item 3 keeps the later fix to one script and one hash). Updated: F-22 design (H-4).
- **Not in search engines (OQ-89):** `X-Robots-Tag: noindex, nofollow, noarchive` on every response of the site, in F-22; F-23 keeps the robots meta and `robots.txt`. Updated: F-22 (scope, AC), F-23 (scope, AC), F-22 design (H-8), technical design (Headers).
- **Caddy in `make ci` (OQ-90):** the F-22 check needs a pinned, downloaded Caddy binary; without it the check fails, not skips. Updated: F-22 design (H-12).
- **Warning card on edit links (SH-11):** `/edit/{id}` and `/published/{id}` carry fixed, workout-independent OG/Twitter tags, "Edit link: do not share" plus one short sentence, optionally a static warning image, so messengers warn when an edit link is pasted. The token stays in the fragment; the tags reveal nothing about the workout. Updated: spec (SH-5, new SH-11, scope table), F-23 (requirements, scope, AC); technical design (Indexing and preview cards) flagged for the architect.
- **Preview card look and name length (OQ-91):** resolved with changes. The card shows a sport icon (simple drawn icons: run, ride, swim, walk/hike, generic) in front of the name; below it distance and duration (moving time, elapsed without GPS); elevation gain only when altitude was recorded and gain > 0; pace for run/walk/hike (min/km), speed for rides (km/h), pace per 100 m for swims; average heart rate when present. Name cut at 40 characters stays. Updated: spec (SH-5), F-23 (scope, AC), F-23 design (PC-3, PC-4, OQ-91).
- **Undrawable name characters (OQ-92):** accepted as suggested. Characters the Go fonts cannot draw are dropped in the image only; if nothing drawable remains, the image shows the default title (sport and date). `og:title` keeps the full name. Updated: F-23 design (PC-4).
- **F-23 hand-offs (design):** no `robots.txt`; edit-link card has no image (PC-9); new required setting `WORKOUT_EXPLORER_BASE_URL`; owner both, backend first. Updated: F-23 (owner, scope, AC 5), technical design (Tech stack, Configuration, Indexing and preview cards).

**Decided on 31 Oct 2026, later** (user, build order and deployment):

- **Build order:** F-31 first, then F-24 to F-30 by number. F-31 depends only on F-22; F-30 now depends on F-31 too, as it adds a deploy step.
- **Deploy without `regenerate`:** F-31 ships without the `workout-explorer regenerate` step; F-30 adds it. Until then a deploy keeps old bundles, and old workouts may break (accepted, OQ-53: no compatibility promise).
- **Launch condition:** the first deployment is for the operator's own testing (messenger preview checks, F-23 AC 8 and 9). Links are shared with friends only after F-29 (privacy policy, attributions). Not a technical block.
- **Docker Compose (refines the Deployment entry above):** Go server and Caddy in one Docker Compose setup, started and stopped together, with Docker restart policies instead of systemd units; Caddy version from `deploy/caddy.env` (pinned 2.11.7); settings from one env file read by Compose. A brief outage when a deploy changes the Caddy version is accepted. The site name comes from that env file: `WORKOUT_EXPLORER_BASE_URL` and Caddy's site address (`WX_SITE`) are set together and must match.

Updated: F-30 (depends on, scope, out of scope, AC), F-31 (depends on, scope, out of scope, AC), technical design (Repository layout, Configuration, Hosting and operations: Server, Deploys, Logs), feature index (order, F-30 and F-31 rows).

**Decided on 1 Nov 2026** (user, F-31 design v0.2 OQ-93, OQ-94 and client addresses):

- **Caddy restart on deploy (OQ-93):** a brief page outage whenever a deploy recreates Caddy (version, service definition or settings change) is accepted.
- **Uptime monitoring (OQ-94):** not part of F-31 for now. The operator runs their own monitor (e.g. Uptime Kuma) later; `/api/health` and `/` stay suitable targets.
- **Upload limit per IP:** becomes a server setting, default 60 per hour (NFR Security, ADR-021 item 7), so an operator who cannot change Docker's daemon settings can raise it.
- **Docker daemon settings:** *Superseded by the F-31 design v0.3 hand-offs below (DP-1d): no runbook duty.* F-31's operator README (`deploy/RUNBOOK.md`) tells the operator to set `"userland-proxy": false` and keep `ip6tables` on. Without them, visitors arriving through `docker-proxy` (at least all IPv6 visitors) appear under one address and share one upload limit; an operator who cannot set them raises the per-IP limit instead.
- **Open (later, not F-31):** how the operator learns about new reports (INF-2). Until decided, the operator checks the `reports` table (technical design, Reports).

Updated: spec (NFR Security), F-31 (goal, scope, out of scope, AC), technical design (Configuration, Hosting and operations: Deploys, Monitoring; Repository layout; Open technical questions).

**Decided on 1 Nov 2026, later** (user, F-31 deployment mode and client addresses; refines the entries above):

- **Deployment mode:** only "behind an existing reverse proxy" for now. Caddy stays the file server and header layer (ADR-032 headers, caching, `.br`, published pages served while Go is down) but listens on a plain HTTP port only; the operator's own reverse proxy does TLS and forwards to it. No ACME, no ports 80/443 in our setup. A standalone mode (Caddy with TLS on 80/443) may come later; out of scope now.
- **Client address:** Caddy trusts the forwarded client address only from the operator's proxy (a setting); Go keeps trusting only Caddy. The Docker daemon duty above (`"userland-proxy": false`, `ip6tables` on) is dropped (DP-1d).
- **Upload limit per IP, split:** two settings replace `WORKOUT_EXPLORER_UPLOAD_RATE_LIMIT`: one for IPv4, counted per address, and one for IPv6, counted per /64 prefix. Default 60 per hour each unless the F-31 design sets otherwise.
- **Operator notes:** the Docker and proxy notes go in `deploy/RUNBOOK.md`, linked from the repository's `README.md`.
- **Open:** whether the report form's per-IP limit (INF-2, F-27) follows the two upload settings or stays fixed (question 21's 60 per hour).

Updated: spec (NFR Security), F-31 (scope, out of scope, AC), technical design (Tech stack, Configuration, Hosting and operations: TLS and static files, Uploads).

**Decided on 1 Nov 2026, F-31 design v0.3** (user; closes the open points above):

- **Proxy location:** the operator's reverse proxy runs on the same server (host process or container); a proxy on another machine is not supported for now.
- **Report limit (INF-2, F-27):** stays fixed at 60 reports per hour per IP address, not a setting and not tied to the upload settings. Closes the open point above and question 21.
- **How the operator learns about reports (INF-2), later idea, not in any feature's scope:** configurable HTTP callbacks (e.g. Pushover) notify the operator of new reports. Until then the operator checks the `reports` table.
- **F-31 design v0.3 hand-offs:** the upload limit settings are `WORKOUT_EXPLORER_UPLOADS_PER_HOUR_IPV4` (per address) and `WORKOUT_EXPLORER_UPLOADS_PER_HOUR_IPV6` (per /64), default 60, range 1–240 (DP-1c). The site name lives only in `WORKOUT_EXPLORER_BASE_URL`; there is no Caddy site address, so the 31 Oct 2026 "must match" holds with one key (DP-6). Docker's `"userland-proxy"` and `ip6tables` settings are not needed (DP-1d).

Updated: F-31 (scope), technical design (Configuration, Hosting and operations: Reports).

**Decided on 1 Nov 2026, Dockerfile** (user, F-31):

- **Self-built image:** the repository gets a multi-stage Dockerfile (Go server and web build) so self-hosters can build the app image themselves and use it with the Compose setup (`docker compose build`).
- **Nothing is published:** no image registry, no CI push. *Refined 2 Nov 2026: operator binaries come from GitHub Releases (below).*
- **Operator's deploy (settled by the architect, F-31 design v0.4):** the operator keeps release binaries (2 Nov 2026 entry; DP-18) mounted read-only on a pinned base image (DP-2); self-hosters use `deploy/Dockerfile` with `deploy/compose.build.yaml` (DP-16; ADR-034, ADR-035).

Updated: F-31 (scope, out of scope, AC), technical design (Repository layout, Hosting and operations: Deploys).

**Decided on 1 Nov 2026, F-31 design v0.4** (user, OQ-95, OQ-96):

- **Image platform (OQ-95):** the self-hoster image is linux/amd64 only until a self-hoster asks for another.
- **Self-hoster upgrade (OQ-96):** pages published before an upgrade lose their styles and scripts until F-30's `regenerate` runs; accepted, no compatibility promise (OQ-53).

Updated: nothing else; the F-31 design status line (DP-16 open on OQ-95, OQ-96) is for the architect to close.

**Decided on 2 Nov 2026, operator deploy from GitHub Releases** (user, F-31; refines "Nothing is published" of 1 Nov 2026):

- **Releases instead of CI run artefacts:** pushing a version tag (`vX.Y.Z`) runs CI and, only when it is green, creates a GitHub Release with the binary and web build attached. `deploy.sh` deploys a given release tag; there is no 14-day expiry, and the deployed version is the tag.
- **Visibility:** ~~the repository is private, so releases are visible only to collaborators.~~ Superseded 2 Nov 2026: the repository is public; releases are public downloads (entry below).
- **Still not published:** no public registry or image; CI holds no server credentials. Self-hosters still build the image themselves (`deploy/Dockerfile`).
- **Left to the architect:** workflow layout, permissions, version string.

Updated: F-31 (scope, out of scope, AC 1), technical design (Hosting and operations: Deploys). ADR-035 and the F-31 design (DP-2) follow in the architect's next revision.

**Decided on 2 Nov 2026, CI triggers** (user, F-01):

- **GitHub CI runs only on `v*` tag pushes and on manual runs (`workflow_dispatch`)**, not on every push. Local `make ci` is the gate before each commit.

Updated: F-01 (AC 2), technical design (Build and CI).

**Decided on 2 Nov 2026, public repository** (user, F-31; supersedes "Visibility" above):

- **The repository becomes public, licensed AGPL-3.0.**
- **Releases are public downloads.** Self-hosters either build the image (`deploy/Dockerfile`, `docker compose build`) or download a release.

Updated: F-31 (scope), technical design (Hosting and operations: Deploys).

**Recorded on 2 Nov 2026, shareable range** (new request from the user, phase 2; not yet decided in detail):

- **Range in the link (AP-19, Could, phase 2):** the range selected on the viewing page is kept in the link's fragment, so a shared link opens with it selected. Fixed by the request: fragment only (never sent to the server or logged, works with cached static pages); viewing page only, not the edit or published page with their token fragment; time positions, never coordinates; cut to the published data, revealing nothing a viewer could not select; invalid values ignored silently.
- **Open, with suggestions in the spec's open question "Range in the link":** elapsed seconds rather than sample numbers; live link update plus the copy-link button (SH-6) rather than a separate "copy link to this selection" button; cursor position and x axis not included; no scroll or map zoom on opening.

Updated: spec (viewer story 12, scope table, AP-19, Open questions, Roadmap phase 2), Phase 2 list (with acceptance criteria). No MVP feature changes. Technical design: link formats (ADR-020) gain the viewing-page fragment once phase 2 is designed.

**Recorded on 2 Nov 2026, summary colours** (new request from the user, phase 2; not yet decided in detail):

- **Summary colours (DS-5, Could, phase 2):** each summary cell whose metric has a chart line gets a background tint, a muted version of that line's colour; cells without a chart line (distance, times, calories) stay plain. Fixed by the request: follows the light and dark theme; text contrast kept (at least 4.5:1, an exception to accessibility not being a goal, NFR Accessibility).
- **Open, with suggestions in the spec's open question "Summary colours":** one tint strength for all metrics, reviewed on screen; summary strip only, not range panel or laps; chart line colours changed only where contrast requires it.

Updated: spec (viewer story 13, scope table, DS-5, Open questions, Roadmap phase 2), Phase 2 list (with acceptance criteria). No MVP feature changes. Later, 9 Nov 2026: F-41 (new, OQ-135 to OQ-137 open), acceptance criteria moved there from the Phase 2 list.

**Decided on 2 Nov 2026, viewer download deferred** (user, F-24):

- **The viewer download (SH-8 viewer part, F-24) moves to phase 3 (Later).** The owner's download of the original stays in the MVP (F-12, F-20). The F-24 feature file, design and ADR-036 are kept as written for phase 3.
- **Build order:** F-24 leaves phase 1 and is listed last; F-30 no longer depends on it; F-32 covers F-08 to F-31 except F-24. The MVP cut order for Should items no longer names SH-8.

Updated: spec (scope table, SH-8, Should cut order), technical design (Publish 4 and 5, public files, Publishing module, glossary: export marked phase 3), F-24 (phase), F-30 and F-32 (depends on), feature index (order, F-24 row, counts, coverage, Phase 2 list).

**Decided on 3 Nov 2026, theme drop-down** (user, F-14):

- **Theme drop-down on the activity and edit pages:** in the header's control row, next to the units drop-down and Copy link; a small drop-down like the units one with System, Light and Dark; System is the default.
- **Remembered** in `localStorage` like the units choice and applied before first paint, so the page does not flash.
- **Upload, About and generic "expired" pages** stay CSS-only and follow the system setting.

Updated: spec (DS-4), F-14 (requirements line, goal, scope, ACs), "Other viewer settings" entry (theme now stored). Technical design unchanged (it does not tie the theme to the system setting).

**Recorded on 3 Nov 2026, split distance** (new request from the user, phase 3; not yet decided in detail):

- **Split distance (AP-20, Could, phase 3):** the splits view (AP-8, F-18) gets a drop-down of preset split distances per sport, with today's default (1 km or 1 mi) preselected. In the user's words: "We currently have splits but no way to choose the 'chunk size'. The defaults are fine but I think users will want to set them explicitly (based on a combobox with preselected distances for each sport)."
- **Open, with suggestions in the spec's open question "Split distance":** the viewer chooses per visit, no sharer default; not remembered; presets per sport in the current unit system, back to the default on a units switch; no server needed, since splits are computed in the browser (F-18 L-4).

Updated: spec (viewer story 14, scope table, AP-20, Open questions, Roadmap phase 3). No feature file (Later items are not broken down). No MVP feature changes.

**Decided on 3 Nov 2026, fullscreen map keeps route colouring** (user, OQ-99, F-26):

- **In fullscreen (AP-15), the route colour drop-down and its legend stay visible** while colouring is available, since a coloured route cannot be read without its legend.

Updated: architect/INDEX.md (OQ-99 resolved); F-26 design to follow.

**Decided on 3 Nov 2026, fullscreen bars** (user, OQ-100, F-26):

- **Address and system bars stay visible in fullscreen** on Android Chrome and desktop (CSS overlay, ADR-038); accepted. The browser Fullscreen API may be added later as an extra layer.

**Decided on 3 Nov 2026, report retention and notifications** (user, F-27):

- **Reports are kept for 30 days**, so they survive the operator's long holiday, then deleted automatically.
- **Pushover notifications on a new report are in the MVP** (replaces "HTTP callbacks later" for Pushover; other callback targets stay later). The application token and user key are set by env; unset means no notifications. This is an operator-only, opt-in exception to "no external services"; the app container gets outbound access only for it (F-27 design).

**Decided on 3 Nov 2026, F-27 open questions** (user, OQ-101, OQ-102):

- **No auto-hiding of reported workouts.** There is no general fixed EU takedown deadline for reports (DSA: timely handling, expeditious removal of clearly illegal content); the operator acts on the Pushover notification with the delete command. Revisit if a fixed deadline applies.
- **(OQ-101)** An 11th report on one workout is answered `204` and not stored.
- **(OQ-102)** Reports never outlive their workout; the 30-day rule is a ceiling (no data outlives its workout, INF-2).
- **Notification content:** report number and reason only, no link or public id.

**Decided on 3 Nov 2026, report form** (user, OQ-103, OQ-104, F-28):

- **(OQ-103)** Without JavaScript the Report button is not shown, with no "needs JavaScript" note (INF-2's "on every workout page" holds with JavaScript).
- **(OQ-104)** The dialog texts are the F-28 design's RF-8 set; the user reviews them on screen.

**Decided on 4 Nov 2026, About page** (user, OQ-105, OQ-106, F-29):

- **(OQ-105)** The theme choice is listed on the About page among what the viewer's browser keeps.
- **(OQ-106)** FE-1 drafts the privacy text from F-29 PT-1 to PT-17; the user edits it on screen before launch. (a) Legal basis: GDPR Art. 6(1)(b) for workouts and settings, Art. 6(1)(f) for reports, rate limiting, logs and map tiles. (b) withdrawn: the page makes no access-log claim; the proxy's logging is stated in the operator file. (c) Hosting provider as a category: "a hosting provider in an EU data centre". (d) The general right to complain to a supervisory authority, no named authority.
- **Page split:** the About page has an app part (committed template, true for every deployment) and an operator part from a file supplied per deployment (`WORKOUT_EXPLORER_OPERATOR_FILE`); the repository ships only `deploy/operator.example.txt`. The operator name and contact settings are dropped.
- **(OQ-5)** The FIT Protocol licence gets an entry in the attribution list.

Updated: spec (INF-1), technical design (Hosting: About page; Configuration: `WORKOUT_EXPLORER_OPERATOR_FILE`; Repository layout: `about.html`, `tools/attributions`, `deploy/operator.example.txt`), F-29 (scope, ACs), F-32 (AC), F-29 design (Status, PT-14, open questions), architect index.

**Decided on 4 Nov 2026, regenerate partial states** (user, F-30):

- **(a)** A workout whose rebuild fails after its first write stays partly on the new version until the next run finishes it. F-30 AC 6 "kept unchanged" holds only when the first write fails.
- **(b)** Viewers with a page open while old bundles are removed lose lazily loaded parts until they reload.

Updated: F-30 (AC 6, open points), technical design (code tree, Binary row, settings' "Read by").

**Decided on 4 Nov 2026, fullscreen readout and iOS Shortcut** (user):

- **Cursor readout in fullscreen (AP-21, F-33):** the cursor readout stays visible in the fullscreen map as a compact strip at the bottom, on phone and desktop, hidden without a cursor. The range panel stays hidden in fullscreen.
- **iOS Shortcut link (INF-5, F-34):** an optional https setting links the hoster's own Shortcut from the About page ("Upload from your iPhone"); unset means no section, a non-https value refuses startup (exit 2). The Shortcut uses the existing upload API and opens the edit link only. Build instructions go in the documentation for every hoster. Not the Later "mobile share sheet" (a share target built into the app).
- **Build order:** F-33 before F-32; F-34 after F-32 (phase 2).
- **Priorities:** AP-21 is Must. INF-5 is nice to have: Could, so phase 2 in the scope table; F-34 keeps its detailed file. The Should cut order (question 29) is unchanged.

Updated: spec (stories, scope table, AP-15, AP-21 Must, INF-5 Could and phase 2), F-33, F-34 (phase 2), F-32 (depends on), feature index (order, counts, coverage, Should list).

**Decided on 5 Nov 2026, expiry check local only** (user, F-32 AC 8, from `qa/F-32-mvp-launch-checks-r1.md`):

- **Expiry (UP-7, SH-10):** checked locally only; QA r1's local measurement (expiry 7.6 s, worst case about 30 s by the expiry interval; draft past 48 h 29.1 s) and `make caddy-check`'s expiry test stand in for the live check. A live check needs at least a one-day wait, and the runbook forbids editing the database by hand. Delete and hiding-on stay live checks.

Updated: F-32 (AC 8).

**Recorded on 6 Nov 2026, compare two workouts** (user; requested by a friend of the operator; phase 3 idea, picked up after gate 1; no feature file yet):

- **Compare two workouts (Later):** show two workouts together on charts and map, aligned by distance or by time, e.g. start vs end of season.
- **Conflicts with the maximum lifetime of 30 days (UP-7):** the season case is not possible with two live links. Longer lifetimes are not wanted (store as little as possible).
- **Variant "two live viewing links":** client only, loads both public data files, no new server storage; hidden ends stay protected because only public data is used (SH-4); limited to workouts at most 30 days apart.
- **Variant "live workout vs a FIT file opened locally in the browser, never uploaded":** covers the season case without storage, but needs FIT parsing in the browser (cost).
- **Bundle budget is near its limit:** compare would be a separate lazily loaded chunk.

Updated: spec (scope table row, Roadmap phase 3). No requirement ID or feature file yet. No MVP feature changes.

**Decided on 7 Nov 2026, zip upload** (user, phase 2, UP-11, F-35):

- **Browser only:** the upload page takes the FIT file out of a zip archive; the server never receives an archive and is unchanged. The upload API and the iOS Shortcut (F-34) stay FIT only, so a malicious archive never reaches the backend. A file counts as an archive by its content, whatever its name.
- **One root FIT file:** accepted only when the archive root holds exactly one entry ending in `.fit` (case-insensitive); FIT files in folders don't count, other entries are ignored. None, or two or more: refused, each with its own message.
- **Formats:** stored (0) and deflate (8) entries; an encrypted FIT entry, other methods, split or multi-disk archives and Zip64 are refused with a message.
- **Zip-bomb guard:** the existing 20,000,000-byte upload limit applies to the archive and to the extracted file; decompression stops once the output would exceed it, and the archive is refused.
- **Browser without `DecompressionStream`:** zip refused with a message; FIT upload unaffected. Android and iOS share-to-browser is not in scope.
- **Build order:** F-35 first in phase 2, before F-34. Owner frontend.

Updated: spec (sharer story 12, scope table, UP-1, new UP-11, NFR Security, Roadmap phase 2), F-35 (new), feature index (order, counts, coverage). Technical design: front-end implementation notes to mention zip reading on the upload page (architect).

**Decided on 7 Nov 2026, route colouring rework** (user, OQ-107, F-25 design v0.2, ADR-037 rev. 1):

- **(OQ-107) accepted:** speed or pace, heart rate and power in 12 workout-relative equal-share classes; gradient in 11 fixed classes, "flat" one neutral middle class; three colours, colour-blind safe in light and dark. A steady ride showing small differences strongly is accepted; the user iterates later if needed.

Updated: F-25 (scope, two new acceptance criteria appended; AC 3 to 7 unchanged). Spec unchanged (AP-9 states no class count or palette).

**Decided on 7 Nov 2026, zip upload details** (user, UP-11, F-35):

- **Confirmed:** archive limit 20,000,000 bytes; zip detected by content, not name; encryption and method checked on the FIT entry only, Zip64 and split archives refused as a whole; message wording reviewed on screen.
- **Priority:** UP-11 raised from Could to Should within phase 2.

Updated: spec (UP-11), F-35 (priority, scope, one acceptance criterion for unchecked other entries, user check of messages), feature index (coverage).

**Decided on 7 Nov 2026, preview image with map context** (user, phase 2, new SH-12, F-36):

- **Made in the browser at publish:** the edit page renders the public route (hidden ends excluded, frame fitted to the public route only) on OpenFreeMap tiles with SH-5's headline numbers into a 1200 × 630 PNG and sends it with the publish request or an edit-token request (architect decides). Map attribution in the image.
- **Trust boundary:** size cap, must decode as a PNG of the expected size, re-encoded; the received bytes are never served. Stored instead of the server-made image.
- **Fallback** to the server-made image when WebGL is missing or anything fails. `regenerate` keeps a browser-made image only while it fits the current public route. A change of hidden ends or route after publish drops or replaces it; F-36 also counts a name change, since the name is in the image.
- **No new server calls to external services.** Privacy note on About: the preview shows where the route is, as the public page already does.
- **Build order:** after F-35, before F-34. Owner both. Priority assumed Could (phase 2).

Updated: spec (viewer story 15, scope table, SH-5 pointer, new SH-12, open question "Preview image with map context", Roadmap phase 2), F-36 (new), F-23 (out of scope pointer), feature index (order, counts, coverage). Technical design: preview images, publish request and `regenerate` to be updated (architect).

**Decided on 8 Nov 2026, map controls** (user, F-13 D-19, F-25 C-6):

- **Pin map (AP-18):** icon-only pin button in the map's top-right control stack under fullscreen; accessible name "Pin map", state via `aria-pressed`, visibly filled when pressed. Replaces the "Pin map" / "Unpin map" text.
- **Route colouring control (AP-9):** at the map's top-left in every layout.

Updated: spec (AP-18), F-13 (scope, AC).

**Decided on 9 Nov 2026, zip upload open questions** (user, OQ-108 to OQ-111, UP-11, F-35):

- **OQ-108:** split archives are never accepted. The first part is refused in the browser ("could not be opened"); later parts and self-extracting archives don't look like a ZIP archive, are sent and refused by the server as not a FIT file.
- **OQ-109:** root entries whose name starts with `._` (macOS metadata) are ignored when looking for the FIT file.
- **OQ-110:** the picker has no file-type filter (a filter can grey out `.fit` in phone pickers); that meets "accepts `.fit` and `.zip`".
- **OQ-111:** a root `.fit` entry that is itself a zip archive is refused as damaged; nothing is sent.

Updated: spec (UP-11), F-35 (scope, acceptance criteria).

**Decided on 9 Nov 2026, preview image with map context** (user, OQ-112, OQ-113, SH-12, F-36):

- **OQ-112:** publishing itself never waits for the image; the edit page may delay opening the published page by at most 10 s so a link copied there already has the map card (F-36 MC-8(a)).
- **OQ-113:** the browser renders and sends only the basemap; the server composes route, sport icon, name, values and attribution (F-36 MC-1, ADR-041).

Updated: spec (SH-12, SH-5 pointer, scope table row), F-36 (scope; ACs unchanged).

**Decided on 9 Nov 2026, report notification links** (user, INF-4, new INF-6, F-37; critical lane):

- **Viewing link and readable reason:** the Pushover notification opens the reported workout's viewing link (Pushover's `url` field) and names the reason in words ("Personal data", not `personal_data`). Reverses "Pushover learns only the report number and reason" (3 Nov 2026, ADR-039 item 2): the link is unlisted and the reporter had it anyway; harm accepted as negligible. Pushover still never gets the reporter's message or the title.
- **Delete link:** the notification carries a per-report delete key in the link's fragment: valid only for that report's workout, single use, expires (30 days suggested, the architect may shorten), stored only hashed, never logged. Opening it shows a confirmation page (noindex, no referrer) with enough to decide; only an explicit confirm (`POST`) deletes, exactly like the operator delete command (F-27 R-8, SH-10, same log line without the key). Used, expired and unknown keys and a gone workout are handled clearly. Only when Pushover is configured.
- **About page** states that the notification contains a viewing link and a single-use delete link.
- **Build order:** after F-34. Owner both, backend first.
- **OQ-114:** one plain "link no longer valid" message for used, expired and unknown keys and a gone workout; nothing extra stored.
- **OQ-115:** reports folded into `(+N more)` get no delete link of their own; the architect may create keys only when a notification is sent.
- **OQ-116:** the confirmation page does not show the reporter's message.
- **OQ-117:** key lifetime 30 days; the architect may shorten it.
- **OQ-118:** INF-6 is Should within phase 2.
- **OQ-119:** anyone with the operator's Pushover account or unlocked phone can delete reported workouts: accepted; stated on the About page.

Updated: spec (scope table row, INF-1, INF-4, new INF-6, NFR Privacy Pushover line, NFR Security, Roadmap phase 2), F-37 (new, OQ-114 to OQ-119 resolved), feature index (order, row, counts, coverage). Technical design and ADR-039 to be updated by the architect.

**Decided on 9 Nov 2026, Impressum page** (user, new INF-7, F-38):

- **Need:** the hoster can set an Impressum (German legal notice) holding personal data, hard to crawl. Rejected: a scrambling font (screen readers, copy and paste, legibility risk, trivially decoded).
- **Page:** its own page `/impressum`, heading "Impressum / Legal notice", `noindex` (meta and `X-Robots-Tag`) and disallowed in `robots.txt`. The HTML holds no text; the page's script loads it from an address that is also `noindex` and disallowed. Readers without JavaScript see a short note that JavaScript is needed. No external service, no consent needed.
- **Text:** an optional file on the server next to the operator file, following the operator-file pattern (F-29 AB-8: one setting, size cap, plain text with the three-rule format, read at start, invalid exits 2); never in the repository. Unset: no page (not found) and no footer link.
- **Footer:** an "Impressum" link on every page when set.
- Whether an Impressum is legally required is the hoster's call (out of scope).
- **Hardening:** the text loads only after a click on "Show Impressum"; the text address answers only same-origin requests and at most 30 per rolling hour per address (IPv4 or IPv6 /64), at most 1,000 addresses tracked, new addresses refused while full (decided 9 Nov 2026, following architect IM-6). Only raises the effort for scrapers.
- **Design (9 Nov 2026, user):** page shells in `{data}/site/` (ADR-043) accepted; the user accepts the legal risk of a click-to-load, JavaScript-only Impressum.
- **F-23:** `robots.txt` is no longer 404; F-23 scope and AC follow F-38 IM-8 (always served, disallows only `/impressum` and `/api/impressum`, never `/w/`).
- **Details (OQ-120 to OQ-124, as suggested):** static published pages follow the setting after `regenerate`; one static `robots.txt`, always served; operator-file format and limits, missing or invalid file exits 2; Should within phase 2; load-failure wording "The Impressum could not be loaded. Reload the page."
- **Build order:** after F-37. Owner both, backend first.

Updated: spec (viewer story 16, scope table row, footer line under Activity page, DS-4, new INF-7, open question "Impressum details", Roadmap phase 2), F-38 (new), feature index (order, row, counts, coverage DS-4, INF-7, NFR `noindex`). Technical design (Configuration, Hosting, Indexing: `robots.txt` now exists, Repository layout, footer) to be updated by the architect. Later the same day: F-38 rate limit, spec INF-7, F-23 (`robots.txt`).

**Decided on 9 Nov 2026, How to use and shareable range** (user, new AP-22, AP-19, F-39, F-40):

- **How to use (AP-22, Could, phase 2):** viewing page only; a text button "How to use" with an icon in the header's control row, visible on phones, not a bare "?"; emphasised until first opened on the device, then plain; a dialog of one line per section (cursor, range, lap and split rows, fullscreen map, units and theme, sharing a range once F-40 ships), worded for touch or mouse, loaded only when opened.
- **First-visit range hint:** the AP-7 hint on the viewing page shows until the first range selection on the device or until dismissed. Both flags are kept in browser storage like the units choice (no cookie, nothing to the server; works without storage).
- **Shareable range (AP-19):** the range panel gets a "Copy link to this selection" button.
- **Details (later the same day):** OQ-126, OQ-127, OQ-129 to OQ-132 as suggested (OQ-129 button look superseded 10 Nov 2026, below): button only, address bar not updated live, Copy link (SH-6) stays plain, cursor position never in the link. OQ-128 rejected: no lines are left out; every workout shows the same dialog, the map lines worded "On workouts with GPS, ...".
- **Build order:** F-39, then F-40, after F-38. Both frontend.

Updated: spec (viewer story 17, scope table row, AP-7, AP-19, new AP-22, open questions "Range in the link" and "How to use details", Roadmap phase 2), F-39 and F-40 (new, OQ-126 to OQ-132 open), feature index (order, rows, counts, coverage AP-19, AP-22), Phase 2 list (shareable range moved to F-40). Technical design (`lib/prefs` keys, ADR-011 shares, ADR-020 fragment) to be updated by the architect. Later the same day: OQ-126 to OQ-132 resolved in F-39, F-40, spec AP-19, AP-22 and open questions.

**Decided on 9 Nov 2026, F-39 design questions** (user, AP-22): OQ-133 accepted (*largely superseded 10 Nov 2026: the button left the control row, below*): on phones narrower than about 440 px the header control row wraps (one row taller on every load, space reserved, no shift), checked on the 360 px phone. OQ-134 accepted: Android browsers close the dialog on the back gesture; F-39 AC 4 now says only that opening the dialog adds no history entry. Updated: F-39 scope and AC 4, architect F-39 and INDEX. Spec unchanged (it made no back-gesture claim).

**Decided on 9 Nov 2026, multisport sections shown** (user, AP-12, phase 2 idea, no feature file): charts get a vertical line at each leg boundary with the sport labelled on top; the laps table a separator row with the leg's name before each leg; the map a marker at each leg start. Updated: spec AP-12, Phase 2 list. Later the same day: F-42 (new, OQ-138 to OQ-143 open), feature index (order, row, counts, coverage AP-12), Phase 2 list (moved to F-42).

The original questions follow for reference.

**Contradictions**

1. **Expiry job frequency vs SH-10.** The technical design runs expiry hourly; SH-10 requires expired content to stop being served within 60 s. *Assumed:* the job runs every minute and at startup (F-21). The technical design needs updating.
2. **"This workout has expired" vs "the page does not exist".** UP-7 wants an expired page with that text; SH-2 wants draft and private to look like a missing page. Once a workout is deleted nothing is left, so the server cannot tell expired, deleted, draft, private and unknown IDs apart without keeping data. *Assumed:* one generic page for all of them, with no title, numbers or Open Graph data (F-15, F-21). **Which wording?** Proposed: "This workout has expired or is not available."
3. **"Generic card" (SH-5) vs "no Open Graph data" (technical design).** *Assumed:* no OG tags at all for draft, private and expired links, so messengers show a plain link (F-23). Alternative: a site-wide card (site name, generic image, no numbers).
4. **Backend agent file says "`robots.txt` disallows `/w/`"**; the technical design says it must not. *Assumed:* the technical design is right (F-23). The agent file should be corrected (outside this folder, not changed).

**Gaps and ambiguities**

5. **Metric definitions** (open question in the spec). Needed before F-13, F-17, F-18 and F-23 are finished; F-07 asks for them to be settled. Until then, *assumed* placeholders: the summary shows every metric the device recorded; range averages use all recorded samples in the range; the time axis is elapsed time with pauses drawn as breaks; hovering a self-crossing route picks the nearest sample, and the earliest one on a tie.
6. **Touch gestures.** AP-6 says touch-drag moves the cursor; AP-7 says drag selects a range; the page also has to scroll on a phone. *Assumed:* horizontal drag scrubs, vertical swipe scrolls, long-press then drag selects a range on touch; on desktop, hover moves the cursor and click-drag selects (F-05, F-17).
7. **Units on the static page.** The summary and laps are pre-rendered in the HTML at publish, but units depend on the viewer's browser. *Assumed:* pre-rendered in metric; the bundle re-renders them for imperial viewers (a brief switch on first paint is accepted). The preview image and `og:description` are always metric (F-13, F-14, F-23).
8. **Browser language → units.** *Assumed:* imperial for US English (`en-US`) and other US-region locales; metric for everything else, including `en-GB` (F-14).
9. **Rowing in imperial.** *Assumed:* pace stays per 500 m in both unit systems; swimming switches to per 100 yd (F-14).
10. **Three headline numbers** on the preview card (SH-5) are not named. *Assumed:* distance, moving time and elevation gain; for workouts without one of them, the next metric the sport has (e.g. average heart rate). Without positions, the card shows numbers only (F-23).
11. **Truncated files.** Device totals (AP-2) don't exist when the file ends before its session message. *Assumed:* totals are computed from the recovered records (F-08). For "data after hh:mm:ss is missing", *assumed:* hh:mm:ss is the elapsed time since start. The notice is shown only to the owner on the edit page (F-19).
12. **Multi-session and chained files in the MVP** (sections per leg are phase 2). *Assumed:* shown as one workout with streams on one time axis, additive totals summed over sessions, and the sport of the first session (F-08). Alternative: show "Multisport" as the sport.
13. **Local time zone.** "Local time at the start position" needs a time zone source. *Assumed:* the offset from the file's local timestamp; if missing, show UTC labelled as such (F-02, F-13).
14. **How the 300 m is measured (SH-4).** *Decided 26 Oct 2026 (OQ-71), replacing "along the GPS track":* from the first and last positioned sample, until the track first leaves a 300 m circle around it; not the device distance stream, so a late GPS fix still hides the start of the visible route. Lap and start/finish markers in hidden sections are not published (F-16).
15. **Does the owner see what will be hidden?** *Assumed:* the edit page shows the full track with the to-be-hidden start and end marked (F-19). Alternative: a "view as viewer" toggle.
16. **"Shown once" edit link (AC-1).** *Superseded 30 Oct 2026 by the published page (AC-6, decision log).* *Assumed:* after upload the browser opens the edit link; on that first open only, a notice shows the edit link with a copy button and warns that it cannot be recovered. The server never returns the token again (F-11, F-20).
17. **Title and description.** The spec gives no limits and no default title before UP-5. **Decided 23 Oct 2026 (decision log, Owner API):** title up to 100 characters after trimming, description up to 1,000, both counted as Unicode code points, both plain text. *Assumed:* an empty title shows the sport and date (e.g. "Ride, 9 Oct 2026") (F-12, F-13, F-19).
18. **Lifetime picker.** *Assumed:* whole days, 1 to 30 from upload; a lifetime that has already ended is not offered (delete instead); shortening is allowed (F-12, F-19).
19. **Publish target.** *Assumed:* Publish makes the workout unlisted; ~~private is only reachable after publishing; private can switch back to unlisted;~~ a published workout cannot return to draft (F-15, F-19). *Superseded in part 30 Oct 2026: no private state (decision log).*
20. **Error texts** for not FIT, no readable records, too large and rate limit are not worded in the spec (only "Unsupported FIT file type." and the storage-full text are). *Assumed:* short plain messages chosen during F-08/F-09; review the wording.
21. **Report rate limit and placement.** *Rate limit decided 1 Nov 2026: fixed at 60 per hour per IP (decision log).* *Assumed:* 60 reports per hour per IP (like uploads); the Report link appears on published workout pages only, not on the edit page (F-27, F-28).
22. **Storage cap semantics (UP-8).** *Assumed:* uploads are refused once the total reaches the cap; one accepted upload may go slightly over; publish, edits, regeneration and deletes are never refused (F-10).
23. **Viewer download contents (SH-8).** *Assumed:* the export contains only what the page shows (file type, manufacturer and product, session totals, laps, public records), with no device serial number or sensor list (F-24).
24. **Uptime check "on one workout page".** Every workout expires within 30 days, so there is no permanent page to monitor. *Assumed:* monitor the About page and the API health endpoint (F-31).
25. **Operator identity on the About page.** GDPR privacy information normally names the controller and a contact; INF-1 doesn't mention it. *Assumed:* the About page names the operator and gives a contact address; please confirm (F-29).
26. **GeoNames attribution.** INF-1 asks for the place-name data source, but place names (UP-5) arrive in phase 2. *Assumed:* GeoNames is listed only once UP-5 ships (F-29).
27. **Route colouring default (AP-9).** *Assumed:* plain single-colour route until the viewer picks a metric; the choice is not stored (F-25).
28. **Dark map (DS-4).** *Assumed:* in dark theme the map uses a dark OpenFreeMap style if one is available; otherwise it stays light (F-14).
29. **"Should" items under time pressure.** All five Should items are planned for the MVP. *Assumed:* if time runs short, they are cut in this order: AP-9, AP-15, DS-4, SH-8. SH-4 is cut last because it is the only privacy control in the MVP.
30. **Who owns the page template.** The summary and laps are rendered by Go (static page) and by Svelte (edit page and unit switching), so formatting exists twice. *Assumed:* the frontend writes the HTML template and CSS; the backend fills it from a documented view model; a test checks that both renderers give the same numbers for the corpus (F-13, F-15).
31. **API endpoints not in the technical design.** Only upload, publish, status and reports are named. *Assumed:* the backend defines and documents the owner endpoints (read draft, update settings, delete, original download) and the edit-link path in F-09/F-12. This is a technical gap, not a product decision.
32. **Phase 0 test conditions.** The reference phone and test conditions are still open. *Assumed:* the operator's own phone, with a performance trace of a 10 s scrub; the gate passes at 60 fps in the trace and when the operator judges it smooth (F-07).
33. **Pool swims in the MVP** (lengths are phase 2). *Assumed:* handled like any indoor workout: no map, charts for the streams present, no lengths table (F-02, F-13).

**Decided on 9 Nov 2026, F-42 questions** (user, AP-12): OQ-138 to OQ-143 accepted as suggested: sections only for "Multisport" workouts; leg names are sport names, transitions T1, T2, …, names in the top chart only; a separator row tap selects the leg as a range; a leg marker replaces a lap marker at the same sample and stays in fullscreen; splits without separators, lap columns by workout sport; normal lane. Updated: F-42 (scope, AC, decisions), spec AP-8, AP-15.

**Decided on 10 Nov 2026, F-42 leg names** (user, AP-12): partly reverses OQ-139: leg names appear in every chart, not only the top chart; the first leg's name also shows at the start of the plot (no line at x=0). Names that don't fit their section stay left out. Updated: F-42 (scope, AC), spec AP-12.

**Decided on 10 Nov 2026, F-42 design questions** (user, AP-12, AP-15): OQ-144 accepted: the leg marker sits only at the leg's first sample and only if it has a position (lap-marker rule, AC 38); F-42 scope line reworded. OQ-145 accepted: section lines and separator-row taps appear shortly after the charts (lazy chunk). Updated: F-42 scope, architect F-42 and INDEX.

**Decided on 10 Nov 2026, F-41 questions** (user, DS-5): OQ-135: tints stand out: the strongest strength at which all cell text keeps 4.5:1 in both themes (about 25 %, may differ per theme), the same for every metric, tuned by the user on screen. OQ-136: the edit page's summary is tinted too. OQ-137: small lane, frontend engineer only; the user's on-screen check in both themes is the acceptance. Updated: F-41 (lane, scope, AC). Spec unchanged (DS-5 states no strength).

**Decided on 10 Nov 2026, F-39 How to use button** (user, AP-22): the button moves out of the header's control row into its own full-width row under the header row, above the map and summary, styled like an info alert (accent tint, thin border, rounded, info icon, "How to use this page"; the whole box is the button), one line of about 40 px, space reserved from first paint. Accent until first opened, then neutral grey (same flag). Supersedes the OQ-129 look and most of OQ-133's wrap concern. Small lane; the user's on-screen check is the acceptance. Updated: F-39 scope and AC 1, 2; spec AP-22.

**Decided on 10 Nov 2026, F-39 range hint** (user, AP-7, AP-22): on the viewing page the first-visit range hint is styled as the accent info box like "How to use this page"; the edit page keeps the plain line. Reverses part of OQ-127: when the hint goes away during a visit (× or first range selection), its box and space collapse at once; the layout jump (laps table moves up) is accepted, the space is preferred. Later loads unchanged (no space from first paint). Updated: F-39 scope and AC. Spec unchanged (it made no no-jump claim).

**Decided on 10 Nov 2026, summary order** (user, AP-2, DS-5): Calories moves to right after Elapsed time, so the untinted cells come first, then the tinted ones (F-41). Updated: spec AP-2.

**Decided on 11 Nov 2026, device info and pool summary** (user, AP-14, AP-16): AP-14 device name falls back from the full model name to the manufacturer to no device name; only sensors of a recognised type are listed, unknown ones left out; only names and types are shown, never identifiers (UP-9); a workout built before F-43 may show no device line. AP-16 cells are hidden without pool data, the summary as today; a data file format change may break or lose older workouts, no compatibility work. Open: OQ-146 to OQ-150 (F-43, F-44). Updated: F-43, F-44 (new), spec AP-14.

**Decided on 11 Nov 2026, OQ-146 to OQ-150** (user, AP-14, AP-16): suggestions accepted. Model name from the recorded product name (cut to 40 characters), else the Garmin profile name; app-written product names accepted as risk. Manufacturer from the profile name; `development`, `unknown` not known. Seven recognised sensor types in fixed order; sensors shown alone without a device name. Pool cells only for lap-swimming sessions; pool length in whole metres or yards, rounded to nearest. Updated: F-43, F-44, spec AP-14, AP-16.

**Decided on 11 Nov 2026, iframe embed dropped** (user, SH-7): SH-7 (iframe embed with a compact layout, Could, phase 2) is removed; workouts are short-lived, so embedding them in other pages makes no sense. The `frame-ancestors 'none'` header stays. Updated: spec SH-7 (removed), scope table and roadmap phase 2 row.

**Decided on 11 Nov 2026, OQ-151 to OQ-153** (user, AP-14, AP-16): device name includes the brand ("Wahoo Fitness ELEMNT BOLT", "Garmin Edge 530"); backend engineer checks local real files for sensor `source_type`, a missing one counts as ANT+ if sensors are lost; "Lengths" hidden when any pool swim lacks a lengths count. Updated: F-43, F-44.

**Decided on 11 Nov 2026, F-43 follow-ups** (user, AP-14): OQ-152 outcome: devices that record sensors without source type and device type (e.g. some Wahoo files) show the device name without sensors; accepted, nothing can be done. An empty-after-cleaning first recording-device product name no longer blocks a later valid one in the same file; the first non-empty name after cleaning is used. Updated: none.

**Decided on 11 Nov 2026, OQ-154 to OQ-161** (user, UP-5, F-45): suggestions accepted, except the town spelling. OQ-154: the suggestion is the empty-title fallback (replacing sport and date, item 17) and the field placeholder, never prefilled. OQ-155: rebuilt with the page, so it follows hiding and trim. OQ-156: no position, no "near …". OQ-157: "triathlon" for swim, bike, run in order, else "multisport". OQ-158: morning 05–12, afternoon 12–17, evening 17–21, night 21–05, workout offset, else UTC. OQ-159: no "near …" beyond 25 km. OQ-160: "<Time of day> <sport> near <town>", English words, town from the GeoNames `name` field (local spelling, "Köln"), not the ASCII name. OQ-161: no start time, no time-of-day word. Later the same day (architect suggestions, accepted): OQ-162: city districts (GeoNames feature code PPLX) are dropped from the vendored town table; OQ-163: the operator's delete confirmation keeps sport and date for an empty title, no suggested title there; about 1 MB of GeoNames data is vendored in the public repo (ADR-045). Updated: spec UP-4, UP-5, open questions; technical design (suggested title); F-45.

**Decided on 11 Nov 2026, tinted summary order** (user, AP-2, DS-5): the tinted cells run speed or pace, heart rate, power, cadence, elevation gain, temperature. Updated: spec AP-2.

**Decided on 11–12 Nov 2026, laps and splits** (user, AP-8, AP-20, F-46): every device lap stays a lap, auto laps never filtered. Without device laps only the splits (no laps view, no "No laps recorded.", no switch); with laps the page opens on laps. Trigger column from `lap_trigger`: Button, Time, Distance, Position (all position triggers merged), Stop, Equipment; unknown empty; shown only when a lap has a known trigger; none for splits; data file format version 4, old workouts rebuilt by `regenerate`, losses accepted. AP-20 moves to phase 2: a lazy drop-down of metric presets per sport ("metric it is"), defaults running 1 km, rowing 500 m, cycling 5 km, open water 100 m, pool 100 m (whole lengths, 33 m pool as 33⅓ m, yard pools in yards, labelled by target), other and multisport 1 km; not remembered, not in the range link, range kept. Later: time-based splits (1, 5, 10, 15, 30, 60 min) and splits per multisport leg. Open: OQ-164 imperial default and distance column (assumed: metric lists and defaults, 1 mi gone, distance column in the units setting, choice kept on a units switch); OQ-165 pools that don't fit the target or lack one pool length (assumed: nearest whole number of lengths, actual distance shown when more than 1 % off, open-water list without one pool length); OQ-166 details (assumed: column header "Trigger", no section without laps and JavaScript, every preset offered). Updated: spec (viewer stories 14, 18, scope table, AP-8, AP-20, open questions, roadmap); F-46 (new).

**Decided on 12 Nov 2026, OQ-164 to OQ-166** (user, AP-8, AP-20, F-46): OQ-164 and OQ-165 as suggested: imperial pages get the metric lists and defaults (labels metric, distance column in the units setting, choice kept on a units switch); nearest whole number of lengths, at least 1, the actual distance shown when more than 1 % off the target, the open-water list without one shared pool length. OQ-166: column heading "Trigger"; with JavaScript off no laps and splits section when there are no device laps; presets longer than the workout's distance are hidden, the sport's default always offered. Also: a recorded pool length shown as 33 m or 33 yd (32.5 up to but not including 33.5, the AP-16 rounding) is computed as exactly 33⅓, so 3 lengths make 100; it is always shown as 33. Updated: spec AP-8, AP-20, open questions; F-46.

**Decided on 12 Nov 2026, OQ-169 to OQ-177** (user, UP-6, F-47): OQ-169: the owner trims with one slider with two handles (start and end) on the edit page, not the range selection. Non-destructive: the original stays unchanged; a trim can always be moved or removed. OQ-171: the trim cuts anywhere (across laps and legs) and creates nothing new: totals recomputed from the remaining part; calories, pool length and lengths dropped; laps wholly trimmed away disappear; a lap the trim cuts through keeps only its remaining part, values computed as for a range, trigger kept (a forgotten stop leaves the last lap unfinished; trimming it to its intended length is what the user expects); laps renumbered from 1. OQ-170, OQ-172 to OQ-177 as suggested: the edit page shows the full recording with trimmed parts shaded; the workout starts at the trim start; trim first, then hiding; legs wholly trimmed away disappear, sport, sections and title follow the remaining legs; at least 60 s remain, "No location data in this workout." when no positions remain; no extra warning on a published page, old range links may open shifted; SH-9 wording kept. Updated: spec UP-6, AP-3, SH-4, open questions; F-47.

**Decided on 12 Nov 2026, OQ-178 and OQ-179** (user, UP-6, F-47 design): OQ-178: on the edit page with a trim set, only the summary shows trimmed values; header, laps, sections and time axis show the full recording, trimmed parts shaded. OQ-179 (changes OQ-171 and F-44 PS-8): a trim keeps the pool length and drops only the number of lengths; calories stay dropped; pool splits by whole lengths keep working. Updated: spec UP-6, open questions; technical design (`trim_start_at`, `trim_end_at`; `summary_json` untrimmed; public transform order); F-47.

**Decided on 13 Nov 2026, pool lengths and strokes** (user, AP-13, F-48): a "Stroke" column in the laps view and a summary "Stroke" cell when the whole swim used one stroke; a third view "Lengths" next to Laps and Splits, one row per length (number, stroke, time, pace, strokes); rest (idle) lengths shown as "Rest" rows, never counted; a SWOLF column (time in whole seconds plus stroke count) when stroke counts exist; nothing extra in place of the map (pool swims show the no-location hint, AP-3); a trim drops trimmed lengths and keeps the rest, as laps do; data file format version 5, `regenerate` rebuilds old workouts, losses accepted. Open: OQ-180 to OQ-184 (F-48). Updated: spec (viewer story 19, AP-8, AP-13, open questions); F-48 (new).

**Decided on 13 Nov 2026, F-48 open questions** (user, OQ-180 to OQ-184, as suggested): a length the trim cuts through is dropped; after a trim the summary "Lengths" counts the remaining whole active lengths, dropped only without `length` messages (replaces OQ-179's dropped count); strokes for lap-swimming sessions only; Lengths view details as in F-48; swim distance in yards moves to Later. Updated: spec (UP-6, AP-13, AP-16, DS-2, scope table, open questions, roadmap); F-48; F-47 (AC note).

**Decided on 13 Nov 2026, zones, power curve and best efforts** (user, AP-10, AP-11, F-49, F-50, OQ-186 to OQ-194): split into F-49 (zones) then F-50 (power curve and best efforts); all suggestions accepted. OQ-186 refined after a check of real files (Apple: `time_in_zone` in % of a configured max; Wahoo: `hr_zone`, `power_zone`, `session.threshold_power`; Garmin Edge: none; no `zones_target`): zone sources in order sharer's values, the file's zone boundaries (`time_in_zone` of the first session that has them, then `hr_zone`/`power_zone`), thresholds (`time_in_zone.max_heart_rate`, `zones_target`, `session.threshold_power`) with the default model, none; `session.max_heart_rate` is never a basis; resting heart rate not used and not copied (it stays in the stored file only, OQ-50); time in zone from samples. Updated: spec AP-10, AP-11, open questions; F-49; F-50.

**Decided on 14 Nov 2026, zones after the browser check** (user, AP-10, AP-22, F-49, F-39): zones listed highest first; a source line under each table ("Estimated from max heart rate 180 bpm" / "Estimated from threshold power 240 W", or "Zones as recorded by the device (max heart rate 171 bpm)", number omitted when the file has none); the edit fields show the file's value as a grey placeholder, empty keeps the device's zones, a typed value is the sharer's even when equal; one Zones line in the how-to dialog and a reworded note next to the edit fields; the public data file states the device's configured max heart rate and threshold power (accepted). Updated: spec AP-10, AP-22; F-49; F-39.

**Decided on 14 Nov 2026, lap and split comparison chart** (user, AP-23, F-51, OQ-196 to OQ-209): all suggestions accepted, except OQ-206 colours: as the zones' intensity scale, faster bars red (zone-5 colour), slower bars blue (zone-1 colour), on pace grey; overlay line in its chart line colour. Updated: F-51 (ready for architecture after F-50), spec AP-23 and open questions.

**Decided on 14 Nov 2026, comparison chart scale** (user, AP-23, F-51, QA-51-r1-1): the half-range is capped at 3× the 75th-percentile deviation of the bars, and in pace sports at half the reference pace (edge limit, so every axis label is a real value); a bar beyond is drawn clipped with a break mark at its end; its value stays in the table; median and best unchanged. Accepted (QA-51-r2-1): recovery laps of interval runs slower than reference/1.5 are clipped ("recovery is less important than consistent pace"). Updated: F-51 architecture SC-11 (v0.3).

**Decided on 14 Nov 2026, backlog categories** (user): the app is past the MVP; the backlog is Planned (feature file, build order), Idea (one line in [Ideas](#ideas), no feature file, no order; "build idea X" promotes it to a feature file with the next F-number) or Fix (bugs and QA minors, in the Waiting on column). Requirement IDs stay; priority and phase are kept on existing entries, not set on new ones. First idea: the non-symmetric pace axis for the F-51 chart. Existing Later and not-broken-down items are not yet reclassified. Updated: this file ([Backlog](#backlog)).

**Decided on 14 Nov 2026, viewer download discarded** (user, SH-8, F-24): the viewer download is dropped entirely ("minimal use not worth the risks and effort"). F-24 leaves the feature table and goes to [Discarded ideas](#discarded-ideas); its file stays, marked discarded. SH-8 keeps only the owner's download of the original. Fix (frontend and backend, small lane): the edit page's hidden download toggle and the `allow_download` setting have no purpose now and are to be removed. Updated: spec (goals, sharer story 7, scope table, UP-4, SH-8, AC-5, roadmap phase 3); F-24; this file (table, counts, coverage SH-8, SH-10, NFR Security, Phase 2 list). Technical design still to update (engineering): Publish 4 and 5, public files (`export.{hash}.fit`), `workouts` table, hides-more glossary; ADR-036 to mark superseded.

**Decided on 14 Nov 2026, automatic updates for hosters** (user, new INF-8, F-52; critical lane, owner backend; built after F-50): opt-in, off by default, installed by the hoster; signed releases verified on the server against a key kept outside GitHub (the release's SHA256SUMS alone is not authenticity); (same-minor rule changed the same day, entry below); a failed update (deploy exit 1, 3 or 4) alerts through Pushover when set up and stops further automatic updates until a manual deploy; no more privilege than `deploy.sh` needs; no inbound endpoint. Open: OQ-210 to OQ-217 (F-52). Updated: spec (non-goals, scope table, INF-8, NFR Privacy); F-52 (new); this file (table, coverage).

**Decided on 14 Nov 2026, F-52 open questions** (user, INF-8, OQ-210 to OQ-217): accepted as suggested (minisign key held offline, hoster pins the public key; one signed manifest with the tag; the operator signs locally; daily check at night; release layout only; About-page line when on; key loss handled by hand), and the release host as a second opt-in external service and the docker-group risk accepted, **except OQ-214**: the updater always installs the latest signed release, any version; no same-minor rule, no notify-only case. F-52 ready for architecture (after F-50). Updated: spec INF-8, scope table; F-52 (status, goal, scope, out of scope, AC, decisions).

**Decided on 15 Nov 2026, F-52 architecture points** (user, INF-8): P-1 every release deploy runs through `update.sh` and needs `minisign` and the pinned key; P-2 releases stay drafts until the operator signs them with a local script; P-3 a failed manual deploy also stops automatic updates, and the hoster must be told (how: open); P-4 no back-port releases; P-5 systemd timer only. The public key's second place (OQ-210) is a DNS TXT record on the operator's domain. The user wants Docker images for releases too; order and P-6 (Podman) open. Updated: F-52 (decisions); F-52 architecture, ADR-051 (key check).

**Decided on 15 Nov 2026, container image and install paths** (user, new INF-9, F-59, F-60; INF-8): Docker and rootless Podman become first-class install paths: CI builds one image per `vX.Y.Z` tag from `deploy/Dockerfile` (the self-build Dockerfile becomes the release build) and pushes it to ghcr.io, public. It replaces the release-tarball install, the operator's own deploy included. Reverses ADR-034 item 4 ("nobody publishes an image") and the decision "nothing published" (1 Nov 2026, F-31 out of scope). A bare-metal install (Go binary and Caddy as systemd services on the host, from the release tarball) stays supported. Order: F-59 (critical lane, owner backend) before F-52; F-52's design is revised afterwards. Automatic updates cover Docker and Podman first (F-52, which closes P-6); bare metal is updated by hand until F-60, a planned feature built right after F-52. Still open: P-3 (F-52; suggested: a terminal line from the deploy plus a Pushover alert), OQ-261 (F-59), OQ-262 and OQ-263 (F-60). Updated: spec (scope table, new INF-9); F-59, F-60 (new); F-52 (depends on, status note, out of scope, decisions); F-31 (out-of-scope note); this file (table and order, coverage).

**Decided on 15 Nov 2026, image details and open points** (user, INF-9, INF-8, F-59, F-60, F-52): besides `vX.Y.Z`, a `latest` tag is published for hosters who want the newest release; the F-52 updater never uses it and pulls by the digest in the signed manifest. Our ghcr.io image holds only the app (Go binary and web build); Caddy runs from the official Caddy image, pinned by digest in the deploy files at the `caddy.env` version; ghcr.io carries no Caddy. So the web assets reach Caddy through the data directory, the Caddyfile comes from the deploy files, the licence point shrinks to the base image, and the hardening (non-root, read-only, no capabilities) also holds for the Caddy container (how: architect). P-3: a terminal line plus a Pushover alert when set up. OQ-261: bare metal installs the pinned Caddy with `fetch-caddy.sh`'s checksum check. OQ-262: on bare metal a dedicated deploy user may only restart the two units through polkit or one narrow sudoers line, never root (bare-metal-only exception to F-52's "no sudo"). OQ-263: unit files are in the signed release, installed only when changed; missing rights stop the update with an alert. F-60 decided. Updated: F-59, F-60, F-52 (decisions); this file (F-60 row).

**Decided on 15 Nov 2026, Caddy versions** (user, INF-9, F-59, F-52): Docker and Podman pin the official Caddy image to its minor tag only (`caddy:2.11`); patches float, and every manual deploy and automatic update pulls the newest patch; minor bumps come only through our release, checked before every release (CLAUDE.md, Releases). The release signature covers the tag name, not Caddy's bytes; trust in Docker's official-image pipeline accepted. Replaces "pinned by digest" of the entry above. Bare metal: OQ-261 reversed, Caddy from Caddy's signed apt repository, patches through normal package updates. No local Caddy override. Updated: F-59 (scope, AC, decisions); F-52 (decisions).

**Decided on 15 Nov 2026, F-59 architecture points** (user, INF-9): OQ-264 `latest` is published, but the runbook never uses it for Compose or Podman (new app with old deploy files can break pages); OQ-265 the official Caddy keeps `NET_BIND_SERVICE` in the bounding set while the process holds no capability, accepted as meeting AC 8; OQ-266 a hoster's own apt Caddy is held at our minor too, the runbook says so. Updated: F-59 architecture, `architect/INDEX.md`.

**Decided on 16 Nov 2026, F-59 QA r1** (user, INF-9): Caddy keeps an empty bounding set (no capability at all; replaces the `cap_add` of OQ-265), guarded on every pull route so a patch that needs the capability again is refused before anything changes; on bare metal the app reaching loopback services with notifications off is inside AC 8; the four QA r1 minors are fixed now, before the first tag.

**Decided on 16 Nov 2026, F-52 design v0.2 points** (user, INF-8, INF-9): P-7 on rootless Podman the deploy files, units and `workout-explorer-ctl` belong to the service user, which runs the updater from a user timer and the control script without sudo (ADR-054); on Podman, "writes only where a manual deploy writes" includes the user's unit directory and image storage. P-8 the image's `latest` tag moves when the operator publishes the signed release, not at CI time. Updated: F-52 architecture, ADR-054, `architect/INDEX.md`.

**Decided on 18 Nov 2026, F-52 P-9** (user, INF-8): the operator's signature vouches for the deploy files, checked against the local tag; the image and the tarball binary are trusted from CI without a local rebuild. The user's words: "I trust the CI". Updated: F-52 architecture, `architect/INDEX.md`.

**Decided on 18 Nov 2026, comparison chart elevation overlay** (user, AP-23, F-51): the Elevation overlay shows each row's elevation gain (as the range panel shows for that row) instead of the net elevation change. The user's words: "After using it for some time the net is kind of useless". Updated: AP-23, F-51 feature file and architecture.

**Decided on 18 Nov 2026, F-60 acceptance criteria** (user, INF-8, INF-9; the requirements engineer's assumptions confirmed): Caddy on bare metal is never updated by the updater (apt repository); a changed `caddy.pref`, `workout-explorer-run` or installed drop-in is a root-only change under OQ-263 (the update stops before anything changes, the running version keeps serving, alert; the hoster installs the file by hand, then `update.sh vX.Y.Z`); manual bare-metal updates go through `update.sh vX.Y.Z` (P-1 extended). OQ-267: the same narrow polkit or sudoers rule also lets the deploy user start `regenerate` as the app user through a fixed unit, never `delete`, `parse` or any other command. Updated: F-60 (status, scope, AC, decisions).

**Decided on 18 Nov 2026, F-60 P-10 and full removal** (user, INF-8, INF-9): turning the bare-metal updater off removes the timer and turns the switch off; the polkit rule, the deploy user and `update.sh` stay, as they are the manual update path. BAREMETAL.md also gets instructions to remove the whole bare-metal install without trace (the user's words: "how to remove everything without trace"). Updated: F-60 AC 35, F-60 architecture, `architect/INDEX.md`.

**Decided on 19 Nov 2026, build order after F-60** (user): F-58, F-55, F-57, F-56, F-53, F-54 (was F-53, F-58, F-54, F-57, F-55, F-56). Updated: this file (table order).

**Decided on 19 Nov 2026, F-58 P-11** (user, AP-24): on the edit page, "which totals were recomputed" (OQ-256) means the totals recomputed or dropped after a trim (UP-6); untrimmed workouts list none; no per-metric device-or-computed flag. Updated: F-58 architecture, `architect/INDEX.md`.

**Decided on 19 Nov 2026, OQ-268 to OQ-281** (user, SH-4, SH-13, INF-1, PIN-1, PIN-3, PIN-4, PIN-5, PIN-8, AC-7, DS-6; F-55, F-57, F-56, F-53, F-54): OQ-268 changed: with imperial units the start and end hiding values show in imperial units; assumed (main session; user may change): stored value and 50 m steps stay metric, labels and the edit-page dialog's radius text in feet below 0.1 mi (rounded to 10 ft), in miles with two decimals from 0.1 mi; F-58's radius text already follows the units setting. OQ-269 changed: a prominent "Download route (GPX)" button above the summary stat cells, not a map control, only where the GPX is offered. OQ-270: one segment, joined across dropouts and pauses. OQ-271: the edit-page line and the About sentence also say it is the track only (no times, heart rate or other data). OQ-272 to OQ-281 as suggested. The F-57 target of a 12-hour ride in under 2 s stays (main session). Updated: spec (SH-4, SH-13, INF-1, PIN-1, PIN-3, PIN-4, PIN-5, PIN-8, AC-7, DS-6); F-53 to F-57.

**Decided on 20 Nov 2026, pins after a trim or a raised radius** (user, PIN-7, UP-6, SH-4; F-56; changes OQ-236, OQ-237): pins in a trimmed-away part are deleted on the edit page's Save, and the edit page says how many; undoing the trim does not restore them. Pins hidden by a raised start or end radius are kept stored, shown dimmed on the edit page (editable, deletable), never published, and public again when the radius is lowered. Adding or moving a pin into a hidden or trimmed part stays refused. Updated: F-56 (AC 36, AC 42, decisions); architecture already done (`architect/F-56-map-pins.md` v0.2, ADR-057 rev. 1). The spec (PIN-7) did not state the old rule and is unchanged.

**Decided on 20 Nov 2026, satellite map layer** (user, new DS-7, F-61; AP-15, SH-12, INF-1): a Map / Satellite toggle on the route map of the viewing and edit pages, remembered in this browser like the theme; OpenFreeMap stays the default. Satellite is Esri World Imagery, keyless, with Esri's required attribution; the licensing grey area is accepted for a friends-only app, MapTiler (free key) is the fallback. Esri becomes a second third party for the viewer's browser, contacted only after the viewer chose Satellite: TD I-6, ADR-014, the CSP, the no-referrer and no-credentials rules, the About page (privacy and licence text) and the attribution change accordingly (architect). The SH-12 preview image stays on OpenFreeMap. Normal lane, QA at effort high; owner frontend, small backend CSP change; build order right after F-54. Open: OQ-282 to OQ-284. Updated: spec (viewer story 21, scope table, new DS-7, AP-15, SH-12, INF-1); F-61 (new); this file (table and order, coverage).

**Recorded on 20 Nov 2026, show my location** (user idea "for the future", new AP-25, F-62): on the viewing page a viewer can opt in, by an explicit tap and the browser's permission prompt, to show their own position on the map; it stays in the browser (never sent to the server, stored, put in a link or a preview image). Planned, no build-order position yet; critical lane when built. Open: OQ-285 to OQ-290 (follow or once, pan and the tile hosts, edit page, fullscreen, `Permissions-Policy`, screenshots). Updated: spec (viewer story 22, scope table, new AP-25, AP-15, INF-1); F-62 (new); this file (table, coverage).

**Decided on 20 Nov 2026, OQ-282 to OQ-290** (user, DS-7, AP-25, AP-15, INF-1; F-61, F-62): OQ-282: the Satellite toggle is an icon button in the map's top-right controls, also in fullscreen; Map is the default. OQ-283 changed: street and place names from the OpenFreeMap vector tiles already in use are drawn over the imagery with a halo; no further host (Esri imagery plus the existing OpenFreeMap host); Esri's own label layers are not used; the OpenFreeMap attribution is shown with Esri's while Satellite is on. OQ-284 as suggested. OQ-285 changed: two buttons; location turns the dot on and off and, when turned on, starts follow mode (map kept centred on the position); any pan, drag or zoom stops follow mode while the dot keeps updating; a follow button, shown only while location is on, re-centres and resumes follow mode. OQ-286 changed: the map centres on the position when location is turned on and on every follow tap, the viewer's own choice; the About page says the tile hosts then see that area; no automatic centring otherwise. OQ-287 to OQ-290 as suggested (viewing page only, also fullscreen, `Permissions-Policy: geolocation=(self)`, no on-page screenshot hint). Updated: spec (DS-7, AP-25, AP-15, INF-1); F-61, F-62; this file (table).

**Decided on 20 Nov 2026, F-53 P-12, P-13 and F-54 language-file trace** (user, AC-7, DS-6, INF-1; F-53, F-54): P-12 accepted: a not-found answer on the edit page removes a My workouts entry only when the entry's stored edit token matches the one in the address. P-13 accepted: the entry is written by the edit page after it loads, not by the upload page; QA checks F-53 AC 42 after the edit page has loaded. DS-6 accepted: fetching only the chosen language's file tells the server which language was chosen (the request is not logged, TD I-7); DS-6 now says no cookie, link or request parameter carries the language, instead of "never sent to the server". Updated: spec (DS-6, INF-1); F-53 (status, scope, assumptions, AC 42, AC 48, decisions); F-54 (status, scope, assumption, AC 37, decisions).

**Recorded on 20 Nov 2026, F-54 P-14** (F-54 design default, built as suggested unless the user objects; UP-10, DS-6; F-54): the API codes whose several developer-facing sentences only a broken or outdated client can trigger (`invalid_settings`, `invalid_report`, `bad_request`, `invalid_image`, `stale`) show one general sentence per code in the browser, in all four languages, English included; the server keeps its sentences for other clients. Updated: technical design (published language: API error codes).

**Decided on 20 Nov 2026, F-11 AC 8 language exception** (user, DS-6, NFR Privacy; F-11, F-54): the upload page may write the language choice `wx.lang` to browser storage; it is the only exception to F-11 AC 8 ("stores nothing in browser storage"), as in [U-10](../architect/F-11-upload-page.md). Updated: F-11 (AC 8); this file (F-54 Waiting on).

**Decided on 21 Nov 2026, F-61 About text, F-62 next, release** (user; F-61, F-62, INF-1): the F-61 About text on Esri is approved as written; F-62 is built next; the next release follows the user's hand checks. Updated: this file (build order, F-61 and F-62 rows); F-62 (Status).

**Decided on 21 Nov 2026, F-62 About sentence** (user; F-62, INF-1): the About sentence on the own location is approved as built (commit 878c16e). Updated: this file (F-62 Waiting on).

**Decided on 21 Nov 2026, OQ-272 changed: pins at the cursor** (user; PIN-1, PIN-4, PIN-7; F-56): pins only on the route; "Add pin" places a point pin at the cursor (map or chart) and opens its form, or a section pin over a selected range (AP-7), replacing the form's "Section" option; no "next tap places" mode. Disabled without a cursor point and when the cursor or range lies in a hidden start or end (current radius) or a trimmed part; refusal rule unchanged. Updated: spec (PIN-1); F-56 (Status, Scope, AC 33 and 34, decisions). Then also `architect/F-56-map-pins.md` PN-12.

**Decided on 21 Nov 2026, public pins in the GPX** (user; SH-13, PIN-9, INF-1; F-57, F-56): reverses F-57's "no pins": the route GPX also holds the public pins (exactly those viewers see; never in hidden or trimmed parts) as `<wpt>`: name = title (type name if empty), `<sym>`/`<type>` = pin type, `<desc>` = note when present; a section pin gives two waypoints, "Title (start)" and "Title (end)". No times, no other data; without public pins the file is unchanged. F-57 now depends on F-56 (table Depends on updated). Edit-page line and About sentence now say "the track and its public pins" (requirements engineer; user may change). Updated: spec (SH-13, PIN-9 reinstated, INF-1, pin open question); F-57 (Status, Requirements, Depends on, Scope, Out of scope, AC, decisions); F-56 (Out of scope); this file (coverage, Phase 2 list).

**Decided on 21 Nov 2026, GPX kept as built; F-56 reason text** (user; PIN-9, SH-13; F-57, F-56): pin type written only as `<type>`, no `<sym>` (QA-57-r2-1); AC 7 allows the lazy pins-file fetch on click (QA-57-r2-4); "There is a pin here already." approved as written. Updated: spec (PIN-9); F-57 (Scope, AC 4 and 7, decisions); F-56 (decisions).

**Recorded on 22 Nov 2026, iOS Shortcut hint on the upload page** (user idea "in the future", INF-5 extended, F-63): when the hoster sets the existing `WORKOUT_EXPLORER_IOS_SHORTCUT_URL` (F-34), the upload page also shows a short hint with the link to the hoster's Shortcut; unset, the page is unchanged. Filled by `serve` at start like the Impressum footer link (F-38 IM-7, ADR-043), so no script, no extra request, no CSP or budget change; four languages (DS-6); nothing is fetched from Apple before the tap. The Shortcut itself stays the hoster's job. Planned, no build-order position yet. Open: OQ-291 to OQ-295 (who sees it, stricter URL check, same setting, placement and states, link target and About sentence). Updated: spec (sharer story 11, scope table, INF-5); F-63 (new); this file (table, order note, coverage, feature count).

**Decided on 22 Nov 2026, OQ-291 to OQ-295** (user, INF-5, UP-8; F-63): all as suggested. Everyone sees the hint ("On an iPhone or iPad? …"), no device detection; F-34's any-`https://` rule stays; `WORKOUT_EXPLORER_IOS_SHORTCUT_URL` turns on both the About section and the hint; one line below the drop zone, hidden while an upload runs and while uploads are paused, always shown without JavaScript; the hint links straight to the Shortcut plus "More" to the About section, and the About section gets one sentence that Apple's iCloud site sees the IP address after the tap. F-63 keeps no build-order position. Updated: F-63; this file (table).

**Recorded on 22 Nov 2026, laps and splits per multisport leg** (user, idea "Splits per multisport leg" promoted to Planned, AP-8, AP-12, AP-20, AP-23; F-64): for "Multisport" workouts the laps view and the splits view each show one table per sport leg ("comparing swim times with bike times makes no sense"); replaces the laps table with separator rows (F-42) and the one splits table across legs (F-46, OQ-142). Each leg's splits end with their own partial split; laps tables stay server-rendered. No data file change; nothing new stored. Planned, no build-order position yet. OQ-298 (laps view) decided by this. Open: OQ-296 (drop-down per table), OQ-297 (transitions), OQ-299 (F-51 chart per table), OQ-300 (speed or pace by leg sport). Updated: spec (scope table, AP-8, AP-12, AP-20, roadmap); F-64 (new); this file (table, order note, Ideas, coverage, feature count).

**Recorded on 22 Nov 2026, owner-added laps** (user idea "for the future", AP-8, PIN-1; F-65): on the edit page the owner adds lap boundaries after uploading; "Add pin" becomes a "+" button in the same place that opens a menu with "Add lap" and "Add pin". Markers are stored as sample instants only (no coordinates), allowed in a hidden start or end (no map marker there, as device laps), refused and deleted on Save in trimmed parts, at most 100; changes reach the public page on Save without re-uploading (as PIN-8). A workout without device laps gets a laps view with its first marker. Planned, no build-order position yet. Open: OQ-301 (merge with or replace device laps), OQ-302 (what can be changed), OQ-303 (trigger word), OQ-304 (range selected), OQ-305 (placement without a visible route). Updated: spec (sharer story 13, scope table, AP-8, PIN-1); F-65 (new); this file (table, order note, coverage, feature count).

**Decided on 22 Nov 2026, OQ-296, OQ-297, OQ-299, OQ-300** (user, AP-8, AP-20, AP-23; F-64): all as suggested. One split distance drop-down in each leg's splits table with that sport's AP-20 list and default, legs set independently; transitions are a table like any leg in the laps view and a one-line heading ("T1 · 1:12") that selects the transition in the splits view; one F-51 chart under each leg's table, none for transitions; each table shows speed or pace by its leg's sport, replacing OQ-142's workout sport for "Multisport" workouts. F-64 keeps no build-order position. Updated: F-64; this file (table).

**Decided on 22 Nov 2026, OQ-301 to OQ-305** (user, AP-8, PIN-1; F-65): all as suggested. Merge: device laps all stay, a marker splits the lap it falls in; only added markers can be deleted (× on their row in the edit page's laps table), device boundaries stay fixed, moving is delete and add; trigger word "Added"; with a range selected, boundaries at both ends; without a visible route "+" sits below the no-location hint with only "Add lap". F-65 keeps no build-order position. Updated: F-65; this file (table).

**Decided on 23 Nov 2026, summary bar and "+" layout** (user, AP-22, AP-24, AP-8, PIN-1; F-58, F-65; already built): F-58's trigger is no longer the ⓘ in the summary strip's corner but a one-line bar styled exactly like the How to use bar (ⓘ + "How these numbers are computed", no highlight), directly under the How to use bar on the viewing page and directly above the strip on the edit page; the How to use dialog's line points to it (OQ-251, OQ-252 changed). F-65's "+" menu exists only in the two-column layout, on the map, items without a box, a short open animation (none under reduced motion); in one column there is no "+": a full-width muted box below the map has two rows, "[+ Lap] reason" and "[+ Pin] reason", and without a visible route a plain "Add lap" sits below the no-location hint (OQ-305 changed). Updated: spec AP-22, AP-24, AP-8, PIN-1, scope table; F-58 (scope, AC 1, OQ-251, OQ-252); F-65 (Owner, scope, AC 1 split in two).

**Recorded on 23 Nov 2026, remove auto-laps** (user request, AP-8; F-66): on the edit page the owner removes all automatic device laps in one go (Apple Watch exports write one every 1,000 m with no trigger): laps with a distance, time, position or missing trigger lose their end boundary and merge with the next lap; button, stop, equipment and added (F-65) laps stay. Narrows AP-8's "automatic laps are never filtered out" and F-65 OQ-302's "device lap boundaries stay fixed" for this action. Planned, listed last in the build order. Open: OQ-306 to OQ-314 (reversible setting, splits fallback, shown only when it applies, confirm, viewing page and GPX, placement, added boundary on a restored one, trigger set, multisport legs). Updated: spec (sharer story 14, scope table, AP-8); F-66 (new); this file (table, order note, coverage, feature count).

**Decided on 23 Nov 2026, edit page add controls** (user, from [architect/UI-edit-page-add-controls.md](../architect/UI-edit-page-add-controls.md); AP-8, AP-22, AP-24, PIN-1; F-65, F-56; already built): the "+" is a control in MapLibre's top-right stack, its own group below the other map buttons (moved from bottom-left the same day, user), shown only on touch (coarse-pointer) devices; with a mouse it is hidden and a right-click on the map opens a themed menu with the same items, also in fullscreen. An enabled item's reason slot shows where it acts ("at 12.4 km"). One column shows "Select a point or range first" when nothing is selected (replaces the 22 Nov "no hint"). The edit page gets the "How to use this page" bar, above the "How these numbers are computed" bar. After Add pin the pin form scrolls into view with Title focused (replaced the same day by the pin dialog, below). Add controls and the lap row × are at least 44 px on touch. Updated: spec AP-8, AP-22, AP-24, PIN-1, scope table; F-65 (Owner, scope, AC, decisions); F-56 (AC 1, decisions).

**Decided on 23 Nov 2026, OQ-306 to OQ-314** (user, AP-8; F-66): all as suggested. Reversible on/off setting stored with the workout, no confirmation; offered only when a removable auto-lap boundary exists (or while on), as one line under the edit page's laps table with the count; all removed and no added laps falls back to splits only; viewing page shows merged laps after Save, GPX and preview image unchanged; an added boundary on a restored device boundary is dropped on the next Save; auto = distance, time, position, missing/unknown trigger; leg boundaries always stay. Updated: spec AP-8, scope table; F-66 (status, decisions, open questions); this file (table).

**Recorded on 24 Nov 2026, multisport leg picker** (user request, AP-12, AP-6; F-67): on a "Multisport" workout the speed chart is one km/h line across all legs, so swim, bike and run are not comparable and swim and run are not shown as pace; heart rate and power make sense across the whole workout, and speed and heart rate stay visible together (no split charts). A picker above the charts, "Whole workout" and each leg as the page names it (F-42, F-64), zooms every chart to the chosen leg, and the speed chart shows that leg's sport unit (DS-2, units setting DS-1); "Whole workout" is today's view. In the whole-workout view the cursor readout shows speed in the unit of the leg under the cursor (still applicable: the readout uses the workout sport). Frontend; no data file change, nothing stored. Listed last in the build order. Open: OQ-315 to OQ-325 (transitions, leg view or range, map, laps tables, range together with a leg, URL and history, whole-view axis, range panel unit, axis origin, repeated sports, edit page). Updated: spec (viewer story 23, scope table, AP-12); F-67 (new); this file (table, order note, coverage, feature count).

**Decided on 24 Nov 2026, OQ-315 to OQ-325** (user, AP-12; F-67): all as suggested. Transitions not in the picker; picking a leg is a view, not a range; the map fits the leg once; laps and splits tables unchanged; an existing range stays, a range outside the leg switches to "Whole workout"; nothing stored, not in the link; whole-view speed axis as today; range panel in the leg's unit inside one leg; axis origin at the workout start; repeated sports numbered in the picker; the edit page gets the picker too. Updated: F-67 (status, decisions, open questions).

**Recorded on 24 Nov 2026, three ideas planned** (user: "build idea X"; listed last in the build order, no position yet):
- **Extra sensor streams** (AP-4, UP-9; F-68, both, critical lane: developer fields can carry anything): running dynamics as charts with readout and range average, developer fields only from a fixed allowlist (Stryd power first), never names or app IDs; data file version 8. Open: OQ-326 to OQ-332 (streams, allowlist, Stryd vs native power, where shown, chart space, UP-9, loading).
- **Time-based splits** (AP-20, AP-8; F-69, frontend, normal lane): 1, 5, 10, 15, 30 and 60 min in the split drop-down, per leg on multisport workouts. Open: OQ-333 to OQ-337 (clock, placement, pool swims, workouts without distance, default).
- **Report notifications through other services** (INF-4, INF-6; F-70, backend, critical lane: delete links are credentials): ntfy and an HTTPS callback besides Pushover, operator-configured only, same content and limits. Open: OQ-338 to OQ-345 (services, one or several, settings and URLs, failures, secrets, updater alerts, revocation, callback body).
Updated: spec (non-goals, scope table, AP-4, AP-20, INF-4, NFR Privacy); F-68, F-69, F-70 (new); this file (table, order note, Ideas, coverage, feature count).

**Decided on 24 Nov 2026, OQ-326 to OQ-345** (user, AP-4, UP-9, AP-20, AP-8, INF-4, INF-6, INF-8; F-68, F-69, F-70): all as suggested except OQ-333. F-69 counts time splits in moving time (alternative chosen, was elapsed time): pauses and stops add nothing and lie inside the split they happen in, rows no longer line up with the chart's time axis; on multisport workouts each leg's clock starts at the leg start and transitions count toward no split; no time presets for pool swims (OQ-335). F-68: running dynamics (four streams), Stryd power only when no native power, UP-9 unchanged. F-70: ntfy or HTTPS callback, exactly one service, the updater alerts through it too, revocation as today (OQ-344; changed the same day by F70-Q1, see below). Build order: F-69, F-70, F-68, next after current work. Updated: spec AP-4, AP-20, INF-4, INF-8; F-68, F-69, F-70 (status, scope, AC, open questions); this file (table and order, order note).

**Decided on 24 Nov 2026, F70-Q1 and F70-Q2** (user, INF-4, INF-6; F-70): OQ-344 changed: every delete key is revoked automatically at the first start after the notification service, URL or token changes (salted hash of the settings in a file in the data directory; the first start after the upgrade revokes outstanding links once). Plain `http` only to a literal loopback or private IP, no host names, not 100.64.0.0/10. Acknowledged: a failed send revokes that report's delete key, Pushover included (replaces F-37 DK-3's "a failed send keeps the key"). Updated: F-70 (Scope "Configuration", "Failure handling", "Revocation", AC 49, OQ-344); architect/INDEX.md (F70-Q1, F70-Q2).

**Decided on 24 Nov 2026, F70-Q3** (user, INF-1, INF-4, INF-6; F-70; QA-70-r1-6): ntfy requests do not send `Firebase: no`; a public ntfy server such as ntfy.sh may pass messages, viewing and delete links included, to Google (FCM) and Apple (APNs) for fast delivery. Accepted ("reacting fast matters more than a malicious actor at Google deleting workouts") on condition that the About page discloses it whenever ntfy is configured and the RUNBOOK explains it, including that a self-hosted ntfy with `upstream-base-url` sends only a poll request; `Firebase: no` is not offered as an option. Updated: spec INF-1, NFR Privacy; F-70 (Scope "ntfy and push providers", new AC); architect/INDEX.md (F70-Q3).

**Decided on 25 Nov 2026, three ideas planned** (user: "build ideas 1, 3 and 4"; listed last in the build order, F-71, F-72, F-73 in that order):
- **Comparison chart: non-symmetric value axis** (AP-23; F-71, frontend, small lane): the median line is no longer centred; on one scale the space above is sized to the fastest bar and below to the slowest, so recovery laps are drawn whole. Replaces the 14 Nov 2026 percentile cap (comparison chart scale entry, QA-51-r2-1); edge limits stay. Assumed: OQ-346 (cap dropped), OQ-347 (fast edge ≤ 2× reference speed in every sport, slow edge in pace sports ≤ 3× reference pace).
- **Swim distance in yards** (DS-2; F-72, frontend, normal lane): replaces DS-2's "yards Later" (13 Nov 2026). Assumed: OQ-348 (every swim on an imperial page; metric pages unchanged), OQ-349 (units drop-down unchanged), OQ-350 (metric swims stay in km), OQ-351 (multisport: only the swim leg's tables and leg view).
  - F-72 design points F72-Q1 to F72-Q4 decided as suggested: pool splits keep the pool's unit, only the laps column switches (Q1); a range in the swim leg in the whole view stays in miles (Q2); de/es/fr group as `Intl` does (Q3); the viewing page's pins list switches too (Q4).
- **Remembered split without a layout jump** (AP-17; F-73, both, normal lane): the existing head script applies the stored split before the first paint, new CSP hash under ADR-032 item 3; ends the accepted jump (decision log 29 Oct 2026, F-13 D-10 exception) and settles OQ-88's "not now" (31 Oct 2026). No open product question.
Updated: spec (scope table, AP-17, AP-23, DS-2, roadmap); F-71, F-72, F-73 (new); this file (table, order note, Ideas, coverage, feature count).

**Recorded on 25 Nov 2026, speed spike filter** (user request, new UP-12 and AP-26, AP-2; F-74, both, normal lane): GPS glitches (the device catching up on missed distance after a tunnel) make 1-s speed spikes that set the speed chart's scale. Decided by the user: filtered on the server during normalisation by comparison with neighbouring samples, only spikes of 5 s or less that return to the surrounding level; removed samples become gaps, not interpolated; max speed (best pace) and every figure from speed samples ignore them; other streams and total distance unchanged; (the chart mark of this entry was replaced the same day by a robust axis, see below); existing workouts through `regenerate`. Thresholds: architect and engineer. At the top of the build order. Open: OQ-352 to OQ-358 (dips, which speed, max speed source, moving time, owner switch, distance catch-up in best efforts, explanation). Updated: spec (viewer story 24, scope table, AP-2, new UP-12, new AP-26); F-74 (new); this file (table and order note, coverage, feature count).

**Decided on 25 Nov 2026, F-74 chart axis and OQ-352 to OQ-358** (user, UP-12, AP-2, AP-24, AP-26; F-74): no marker where a spike was removed. AP-26 is now a robust value axis for every line chart (viewing and edit page, whole and leg views): the axis reaches the true maximum, unless it exceeds 1.5 × the 99.5th percentile of the shown samples; then the top is that percentile plus 15 % and the few samples above are drawn clipped, none removed, no marker. The requirements engineer mirrored the rule for the bottom of axes not anchored at 0 (pace: applied to pace values as drawn). OQ-352 to OQ-357 as suggested: only upward spikes; only legs with positions; max speed from the highest remaining sample where a spike was removed, device value elsewhere; moving time unchanged; always on; distance catch-up accepted. OQ-358: no hover text; one general line in the AP-24 dialog, in all four languages. Updated: spec (viewer story 24, scope table, AP-24, AP-26); F-74 (title, scope, AC, decisions); this file (F-74 row, coverage).

**Decided on 25 Nov 2026, F74-Q1 to F74-Q3** (user, AP-24, AP-26; F-74, from [architect/F-74-speed-spike-filter.md](../architect/F-74-speed-spike-filter.md)): all as suggested. Q1: the axis rule is part of chart drawing, which is in the viewing entry, so AP-26 may add at most 150 bytes gzip from the ~260-byte reserve (replaces "nothing in the entry bundle"). Q2: AP-26 offset-free: speed, power and cadence measured from 0, every other metric from the 0.5th percentile, top and bottom; heart-rate example top 154.5 bpm. Q3: the AP-24 line shows whenever the summary has a speed or pace, indoor workouts included. Updated: spec AP-24, AP-26; F-74 (scope, AC, decisions).

**Decided on 25 Nov 2026, entry bundle size review** (user, [ADR-011](../architect/ADR-011-activity-page-bundle-allocation.md) revision 17, decisions 5 and 7; NFR Performance): the entry trims T-1 to T-3 (range panel lazy, map-only glue and route-colouring tokens into the map chunk) are one frontend task, F-75, built right after F-74 and before any other feature that adds entry code. Reserve policy: while the reserve is below 1,000 bytes gzip, a feature's entry bytes must be net zero; an exception needs the user's acceptance per feature (as F-74's 150 bytes). The budget stays 62,000. Updated: F-75 (new); this file (table and order note, feature count).

**Recorded on 25 Nov 2026, taller charts** (user idea, AP-4, DS-1; F-76, frontend): on small phones the stacked charts (120 px plot each) are small; the viewer gets an option to make them taller. Noted for later: feature file with problem and rough scope, listed last, not to be built now, no build-order position. Entry share must be net zero (ADR-011 decision 5, reserve about 110 bytes). Open: OQ-359 to OQ-366 (control, sizes, where offered, remembered, first paint, edit page, pinned map, requirement ID). Updated: F-76 (new); this file (table, order note, feature count).

**Decided on 25 Nov 2026, OQ-359 to OQ-366** (user, AP-4, AP-17, AP-18, DS-1, INF-1; F-76): all as suggested. One "Taller charts" toggle in the chart stack's header row; two sizes, 120 px (today) and 200 px plot; every layout, capped on short landscape screens so one chart fits; remembered in this browser like the units, listed on the About page, never sent or in the link; read when the charts mount, no head-script or CSP change; edit page too; allowed with the pinned map; DS-8 written when F-76 is scheduled, texts in de, es, fr. F-76 stays unscheduled. Updated: F-76 (status, decisions).

**Decided on 25 Nov 2026, F-76 scheduled** (user, new DS-8; F-76): built now, right after F-75 (entry trims, built first). DS-8 "Chart size" written per OQ-359 to OQ-366; texts in de, es, fr. The user asked for no layout jump on load with a remembered size; this conflicts with OQ-363 (read at chart mount, no head-script change), because the charts' space is reserved in CSS at today's size before any script runs. Open: OQ-367. Updated: spec (scope table, new DS-8); F-76 (status, scope, AC, OQ-367); this file (table and order note, coverage).

**Decided on 25 Nov 2026, OQ-367** (user, DS-8; F-76): as suggested; replaces OQ-363. The existing inline head script (F-73) also reads the stored chart size and sets a class before the first paint, so the CSS reserves the tall chart space; new CSP hash (ADR-032 item 3), no entry bytes, no jump on load. F-76 owner becomes both (backend: CSP hash). Updated: spec DS-8; F-76 (owner, dependencies, scope, AC, decisions).

**Recorded on 31 Dec 2026, climbs** (user approved the idea, new AP-27; F-77, frontend, normal lane): climbs found automatically from the recorded elevation and listed with start, length, height, average gradient, moving time and VAM, shaded on the elevation chart and marked on the map at their top; a row tap selects the climb as a range. Settled by existing rules: computed in the browser from the public data after the trim, whole workout, within one leg (AP-11, F-50 pattern); one smoothing for barometric and GPS altitude (F-02 R-8); no external elevation data (non-goals); row taps select and clear (14 Nov 2026 entry); hidden parts show no position (AP-19); nothing stored; lazy chunk, only the load condition in the entry (ADR-011). At the top of the build order. Open: OQ-368 (rule and starting values), OQ-369 (sports), OQ-370 (climbs in a hidden start or end), OQ-371 (owner setting). Updated: spec (viewer story 25, scope table, AP-15, new AP-27); F-77 (new); this file (table and order note, coverage, feature count).

**Recorded on 2 Jan 2027, dive privacy** (user, questions 1 to 3 of `qa/dep-upgrade-fit-0.28.8-r1.md`, finding QA-DEP-r1-5; UP-9, INF-1; critical lane): names of other divers recorded by a dive buoy (`tsb_diver_config.diver_name`, 366/1) and the opponent's name in the workout summary (`session.opponent_name`, 18/84) are blanked, under a new UP-9 rule (6) for names of other people the file records; dive buoy sonar messages (`tsb_sonar_message_event`, 364) are removed completely, like raw ANT radio messages (UP-9 (5)), because they can contain other divers' IDs, positions and heart rate. The engineer mirrors the new wording in the About list (`src/web/about.html` and its translations). Updated: spec (UP-9, INF-1).

**Decided on 14 Nov 2026, backlog classified** (user): Planned, with draft feature files: AC-7 my workouts on this device (F-53), DS-3 widened to a translated interface in German, Spanish and French (new DS-6, F-54), SH-3 privacy zones (F-55), PIN-1 to PIN-8 map pins (F-56), PIN-9 GPX export with pins (F-57), built after F-52 in that order. Ideas: extra sensor streams, compare two workouts, time-based splits, splits per multisport leg, swim yards, no split jump on load, report notifications through other services. Discarded: photos on pins, share target / PWA (browser storage differs between Safari and a home-screen app, which would confuse users), keyboard chart control, GPS dropouts as gaps, GPX/TCX upload, browser fullscreen API (OQ-100), the "revisit if seen" risks. Closed as built: confirm before publishing (no confirmation); the provisional OQ-23, OQ-25, OQ-28 are final. Fixes done: spec questions DS-5 and SH-12 ticked; OQ-4, OQ-167, OQ-168, OQ-185, OQ-195 accepted as built; open user checks moved from `CONTINUE.md` into Waiting on (F-01, F-11, F-13, F-17, F-32); F-22 and F-32 Waiting on reworded. Updated: spec (scope table, SH-3, PIN-3, AC-3, new AC-7, DS-3, new DS-6, open questions); F-53 to F-57 (new); `architect/INDEX.md`, F-02, F-46, F-48, F-49 architecture docs; F-09, F-12 (`allow_download` removed); `CONTINUE.md`; this file (table, Ideas, Discarded ideas, coverage, Phase 2 list).

**Decided on 14 Nov 2026, F-53, F-54, F-56, F-57 questions** (user, OQ-218 to OQ-244; F-55's OQ-229 to OQ-233 still open): build order stays F-53, F-54 before the rest. F-53: every uploaded workout is listed, drafts included (changes OQ-219); a dedicated My workouts page with a table (workout, sport, date, status, expires, links, forget), linked from the upload page (changes OQ-220); OQ-218, OQ-221, OQ-222 as suggested. F-54: OQ-223 to OQ-228 as suggested; the language choice is remembered in browser storage like the units and listed in the About page's "In your browser" paragraph. F-56: OQ-234 to OQ-240 as suggested; their privacy-zone parts apply only with F-55, hidden start and end and the trim apply in any case. F-57 reworked into a GPX download of the visible route only (positions from the public, privacy-applied data; no times, pins, heart rate or other data), for any published workout with a route, no owner setting, none for multisport workouts; it no longer depends on F-56 and moves right after F-54 (it is small); OQ-241 to OQ-244 replaced; OQ-245 elevation open (suggested: include it). The F-24 discard reason still holds for a FIT export; the route GPX uses only data the page already shows. Updated: spec (scope table, SH-8, new SH-13, PIN-9 removed, AC-7, INF-1); F-53, F-54, F-56; F-57 (renamed `F-57-gpx-route-download.md`); this file (table and order, coverage, Phase 2 list).

**Decided on 14 Nov 2026, privacy zones replaced by a selectable hiding radius** (user, SH-3, SH-4, F-55, F-56, F-57): F-55 becomes "Selectable radius for start and end hiding": the sharer picks the radius of the existing start and end hiding on the edit page, 200 m, 300 m (default, today's value), 500 m or 1 km, one value for both ends; critical lane; build order unchanged. Privacy zones around chosen places (SH-3) are discarded: start and end hiding with a selectable radius covers the need. OQ-229 to OQ-233 superseded; new OQ-246 to OQ-250 open (F-55). F-56: the privacy-zone parts now mean the hidden start and end at the chosen radius; PIN-7 no longer depends on F-55. F-57: OQ-245 decided, elevation is included in the GPX. Updated: spec (sharer story 3, scope table, AP-2, AP-3, AP-19, SH-3 removed, SH-4, SH-12, SH-13, PIN-7, open question on pins, roadmap phase 2); F-55 (renamed `F-55-start-end-hiding-radius.md`), F-56, F-57; this file (table, coverage, Phase 2 list, Discarded ideas).

**Decided on 14 Nov 2026, F-55 two sliders** (user, SH-4, F-55): the start and end hiding toggle is replaced by two sliders on the edit page, Start and End, each 0 to 2 km in 50 m steps with nothing between 0 and 200 m (0, 200, 250, … 2,000 m); 0 = that end not hidden, so one end can be hidden alone; default 0 for both; the value is shown while dragging ("Start: hide 500 m") and the edit page's shading follows live. Existing workouts with hiding on get 300 m at both ends. Supersedes the single radius choice of the entry above, OQ-247 and OQ-250. OQ-246, OQ-248, OQ-249 stay open with their suggestions. Updated: spec (SH-4, scope table, PIN-7); F-55; F-56 (radius per end); this file (F-55 row, coverage).

**Decided on 14 Nov 2026, F-55 slider steps** (user, SH-4, F-55): the sliders run 0, 50, 100, 150, … 2,000 m (50 m steps, no gap); the 200 m minimum of the entry above is removed. Updated: spec SH-4, scope table; F-55.

**Recorded on 14 Nov 2026, how the summary is computed** (user request, new AP-24, F-58 draft): a second dialog, styled like the How to use dialog (AP-22), opened at the summary strip, explains how the stats come about (device totals or computed, moving and elapsed time, transitions, ranges and laps vs totals, trim, hiding, pool lengths, zones source). Planned; proposed build order right after F-53 and before F-54. Open: OQ-251 to OQ-260. Updated: spec (scope table, AP-24); F-58 (new); this file (table, coverage).

**Decided on 14 Nov 2026, F-55 open questions** (user, SH-4, SH-10, F-55): OQ-246, OQ-248, OQ-249 accepted as suggested: raising either radius on a published workout (including from 0) hides more and is removed within 60 s, lowering is an ordinary change; every upload starts at 0 for both ends, nothing remembered; the edit page's shading follows the sliders before saving, the public page changes only after Save. F-55 decided. Updated: F-55; this file (F-55 row).

**Decided on 14 Nov 2026, F-58 questions** (user, AP-24, F-58): OQ-251, OQ-252, OQ-254 to OQ-260 as suggested. OQ-253 changed: the dialog shows the general description and this workout's actual state as an example ("This workout: trimmed at the start, totals recomputed, moving time 1:42 of 1:55 elapsed"); on the viewing page the example never states whether or how far start or end are hidden, nor any value from which that follows; trim, device or computed totals in general, multisport, pool and zones source may be shown. OQ-256 merged: on the edit page the owner also sees the radii. Lane critical (requirements engineer): the viewing page now shows workout state, and a careless value (visible route length next to total distance) would reveal how much is hidden. Build order after F-53, before F-54. F-58 decided. Updated: spec AP-24; F-58; this file (F-58 row).

**Decided on 14 Nov 2026, comparison chart colours reversed** (user, AP-23, F-51, after the phone check): faster bars blue (zone-1 colour), slower bars red (zone-5 colour), on pace grey; reverses the OQ-206 colours of the 14 Nov entry above. Updated: spec AP-23 and its open question; F-51 (scope, AC, OQ-206). Architecture and code follow in the small lane.

**Decided on 14 Nov 2026, comparison chart elevation overlay** (user, AP-23, F-51): the overlay drop-down gets "Elevation": each row's net elevation change (end minus start, can be negative), in m or ft by the units setting; offered only when the rows have elevation, not for pool lengths. Updated: spec AP-23; F-51 (scope, AC). Architecture and code follow in the small lane.

**Decided on 14 Nov 2026, row taps toggle** (user, AP-8, AP-11, AP-12, AP-23): tapping an already selected lap, split or length row, a multisport leg separator row, its comparison-chart bar (F-51), or a best-effort row (F-50) clears the selection. Updated: spec AP-8 (rows and leg separator rows), AP-11, AP-23; F-18, F-42, F-48, F-50, F-51. Architecture and code follow.

**Decided on 23 Nov 2026, added-laps table** (user, AP-8, F-65, already built): the edit page shows a small table of the owner-added lap boundaries (lap number, time, distance, ×) directly under the pins table, only while one exists; its × works as the laps table's and both tables follow. Updated: F-65 (scope, AC).

**Decided on 23 Nov 2026, pin dialog** (user, from [architect/UI-pin-dialog.md](../architect/UI-pin-dialog.md); PIN-1, PIN-8; F-56, F-65; in progress): "Add pin" (the "+" menu, the right-click menu, the one-column box) opens a dialog in both layouts; the pin is created only on OK; Cancel, Esc, back or tapping outside leave no pin. A pin's row in the pins list or its marker on the map opens the same dialog, filled in. The pins list is read-only (icon, title, distance or dimmed reason, ×); all editing is in the dialog; delete is the list's × and the dialog's Delete. Moving is dropped: no Move button and no range-moving of section pins (OQ-273 replaced); moving is delete and add again (as F-65 OQ-302). Replaces the same day's "after Add pin the pin form scrolls into view with Title focused". Updated: spec PIN-1, PIN-8; F-56 (scope, AC 1, AC 2, AC 4, AC 8, decisions); architect/UI-edit-page-add-controls.md (rule 8).
