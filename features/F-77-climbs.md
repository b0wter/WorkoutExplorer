# F-77 Climbs

- **Status:** planned (31 Dec 2026), at the top of the build order; OQ-368 to OQ-371 open
- **Category:** Planned (backlog scheme of 14 Nov 2026; no phase, no priority)
- **Owner:** frontend (computed in the browser from the streams already in the data file, like F-50; no server, data file or template-data change). Backend only if the synthetic shapes below need new files from `tools/corpusgen`, or if OQ-371 adds an owner setting.
- **Lane:** normal (the hidden-section criteria are checked as in the critical lane, like F-56)
- **Requirements:** AP-27; AP-2, AP-7, AP-8, AP-12, AP-15, AP-19, AP-23, UP-3, UP-6, SH-4, SH-9, DS-1, DS-4, DS-6; NFR Performance (entry budget, LCP, 60 fps), NFR Privacy, NFR Reliability
- **Depends on:** F-14, F-16, F-17, F-18, F-40, F-42, F-47, F-50, F-54, F-55, F-56, F-67, F-75

## Goal
A viewer sees the climbs of a ride, run or hike at a glance: how long, how steep, how fast they were climbed, where they are on the elevation chart and the map, and can select one with a tap.

## What exists
- Altitude, distance and the cumulative moving-time and gain streams in the data file (ADR-029); gain smoothing with a 3 m hysteresis, one parameter set for barometric and GPS altitude (F-02 R-8).
- Range selection and panel (F-17), row taps that select and clear (F-18, F-50 EF-8), range link (F-40), legs (F-42 `lib/sections`), the chart decoration seam (F-42 MS-7) and the lazy map marker seam (F-56 PN-10), trim window on both pages (F-49 ZN-7, F-50 EF-1), leg picker (F-67).
- Synthetic shapes: `climb-100m.fit`, `rolling-hills.fit`, `flat-noise.fit`, `gps-dropout.fit`, `pause-hours.fit`, `indoor-no-gps.fit`, `indoor-no-distance-no-gps.fit`, `ride-12h.fit`.

## Scope
- **Rule (AP-27, starting values, OQ-368):** a climb rises at least 30 m over at least 300 m at an average gradient of at least 3 %; it starts at its lowest point and ends at its highest; inside it the elevation never falls more than 10 m below the highest point reached so far; a stretch of 1 km that rises less than 10 m ends it. One set of values for every sport. The architect sets the exact procedure and the smoothing (one way for barometric and GPS altitude, as F-02 R-8); the engineer shows the result on the operator's real files and the user tunes the values.
- **Which data:** the public data after the trim (UP-6), whole workout, not the selected range; on the edit page the draft data after the saved trim (as F-50 EF-1). Elevation and distance are required; moving time from the cumulative stream (without it: no time and VAM columns). No external elevation data.
- **Which legs (OQ-369):** cycling, e-biking, running, walking and hiking legs, their sub-sports included (trail run, mountain bike, gravel, treadmill and the like). Never in a transition or a swim; a climb never crosses a leg boundary (it is cut there, and each part counts only if it meets the rule on its own).
- **List:** section "Climbs" directly under the laps and splits table and its comparison chart, above Zones and Best efforts; one row per climb in recorded order: number, start (distance from the workout start), length, height (top minus bottom), average gradient (height ÷ length, one decimal), moving time, VAM (height ÷ moving time, per hour, whole numbers). Units by DS-1 (km or mi; m or ft; m/h or ft/h). A one-line note under the table states the rule in words ("Climbs of at least 30 m at 3 % or steeper"). No section when there is no climb; none with JavaScript off.
- **Marks:** each climb shaded on the elevation chart with its number (through the MS-7 decoration seam, placed on layout only, never on a cursor flush); kept in a leg view (F-67) and at both chart sizes (DS-8). On the map, a small numbered marker at each climb's top, only when that sample has a position (through the PN-10 marker seam); kept in the fullscreen map (AP-15) and on Satellite (DS-7); not interactive. The look is the engineer's proposal, reviewed by the user in both themes; it must stay distinct from the range shading, pin sections and lap markers.
- **Select:** a row tap selects the climb as a range (AP-7) under F-18 L-3 and F-50 EF-8's rules (covering sample range, row marked while selected, row stays in place); tapping the selected row again clears it; the range link shares it (AP-19). The panel's gain may differ from the row's height; no note.
- **Privacy (OQ-370):** a climb inside or touching a hidden start or end is listed and shaded like any other (elevation and distance there are already on the charts); no map marker when its top has no position; selecting it highlights only positioned samples, as for any range (AP-19). Nothing new in any public file, the view model, the preview image (SH-5, SH-12) or the GPX (SH-13). On the edit page the map shows the owner's full route, so a marker may sit in a hidden part there (owner only).
- **Owner (OQ-371):** no setting; the edit page shows the same section.
- **Texts:** heading, column headings, the rule note and the units in en, de, es, fr (DS-6); wording reviewed by the user on screen.
- **Loading:** a lazy chunk (own `src/` folder and a pure `lib/` module), imported after the charts' first paint when the workout has elevation and distance (coarse condition in the entry; the chunk applies the exact rules). Entry share: the condition and `import()` site only, booked in ADR-011 (reserve 2,562 on 25 Nov 2026, above the 1,000 trigger). Nothing runs per cursor frame.

## Out of scope
- Climb categories (Cat 4 to HC), names, maximum gradient, per-climb gradient profile, descents as a list, segments or comparisons with other workouts.
- Climbs in the summary strip, the laps table, the preview card, the GPX or the How to use and "How these numbers are computed" dialogs.
- Elevation correction from a terrain model or any external service; per-sport thresholds.
- Climbs following the selected range; per-leg climb tables; interactive map markers.

## Assumptions
- Placement above Zones and the marker at the top (not the start) of each climb; reviewed on screen.
- Virtual rides (Zwift and similar) get climbs from their recorded elevation like any ride (non-goal: no special handling).
- The heights need not add up to the summary's elevation gain; no note (as AP-7 OQ-24).

## Acceptance criteria
- [ ] A synthetic ride with one steady climb of 2 km at 5 % between flat stretches shows one row: start at the climb's bottom, length 2.0 km, height 100 m (± 2 m), 5.0 % (± 0.2), its moving time and VAM = height ÷ moving time; the flat before and after is not part of it (AP-27).
- [ ] Not a climb: 24 m over 800 m (3 %), 40 m over 200 m, rolling hills of 15 m bumps (`rolling-hills.fit` or a shape like it), `flat-noise.fit`, and a one-sample 40 m altitude spike on a flat ride; each shows no Climbs section.
- [ ] Two climbs of 1 km at 6 % separated by a 5 m dip show one climb; separated by a 20 m descent, two; separated by 2 km of flat road, two.
- [ ] A ride, a run, a walk and a hike with the same elevation shape show climbs; a swim, a rowing and an alpine-skiing file with that shape show none (OQ-369). In a multisport file a climb never crosses a leg boundary and none lies in a transition or a swim leg (AP-12).
- [ ] An indoor workout with elevation and distance but no positions shows the list and the chart shading, no map and no error; one without distance (`indoor-no-distance-no-gps.fit`) or without elevation shows no section.
- [ ] A climb that contains a pause counts only moving time (`pause-hours.fit` or a shape like it); a truncated file (UP-3) and `gps-dropout.fit` show climbs or none without error. Without a moving-time stream the time and VAM columns are left out.
- [ ] Trim (UP-6): climbs come only from the remaining part, on the viewing page and on the edit page after Save; a climb the trim cuts through counts only if its remaining part meets the rule.
- [ ] Hiding (SH-4) with a start radius covering the bottom of the first climb and an end radius covering the top of the last: rows and chart shading are identical to the same workout without hiding; the last climb has no map marker; selecting either highlights only positioned samples; the public data file is byte-identical to a build without this feature and the page markup holds no climb value; the page makes no request besides the lazy chunk.
- [ ] A row tap selects the climb on every chart, the map and the panel; tapping it again clears; "Copy link to this selection" opens with it selected (AP-19); in a leg view the shading follows the zoom.
- [ ] Map markers at each climb's top, numbered, in both themes, on Satellite and in the fullscreen map; a tap on a marker does nothing beyond what a tap on the route does.
- [ ] Imperial units show mi, ft and ft/h, and a units switch rewrites the section without a reload (DS-1); heading, columns and note present in en, de, es, fr and fitting at 360 px width (DS-6).
- [ ] JavaScript off: no section, page unchanged. A workout without elevation does not show the section.
- [ ] The section's code is not in the entry bundle; the entry share is measured and booked in ADR-011; `make ci` passes the 62,000 check; LCP and 60 fps scrubbing on `ride-12h` unchanged within noise; the list for `ride-12h` is ready within 1 s of the section's insertion on the reference phone.
- [ ] Both themes; phone and desktop, portrait and landscape, touch and mouse.
- [ ] **UI test** `src/web/e2e/f77-climbs.pw.mjs` (Playwright, synthetic workouts only) covers: rows and values of the steady-climb ride; no section on a flat ride; row tap selects and a second tap clears; chart shading present; map markers present and none for a top inside a hidden end; imperial units; the edit page after a saved trim.

## Open questions
- [ ] **OQ-368 Rule and starting values.** Assumed: at least 30 m, 300 m and 3 % average; a dip of up to 10 m stays inside a climb; 1 km rising less than 10 m ends it; one set for every sport; tuned by the user on real files. Affects AP-27, the rule note and the ACs.
- [ ] **OQ-369 Which sports.** Assumed: cycling, e-biking, running, walking and hiking, with their sub-sports; everything else, including alpine skiing and snowboarding (lift rides would count as climbs), rowing, paddling and swims, gets none. Alternative: every sport except swims and transitions. Affects AP-27 and the import condition.
- [ ] **OQ-370 Climbs in a hidden start or end.** Assumed: listed and shaded on the elevation chart like any other, as the charts already show elevation and distance there; no map marker or highlight without a position (AP-19's rule). Alternative: leave out every climb that touches a hidden part. Affects AP-27, SH-4 and the hiding AC.
- [ ] **OQ-371 Owner setting.** Assumed: none; nothing stored, as for best efforts and the GPX. Alternative: an on/off on the edit page, stored with the workout and deleted with it (UP-7, AC-4), owner both. Affects AP-27, AC-5 and the owner.
