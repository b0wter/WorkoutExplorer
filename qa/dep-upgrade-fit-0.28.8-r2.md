# QA Dependency upgrade: muktihari/fit 0.28.8, follow-up (UP-9 names of other people, message 364) - round 2

- **Date:** 2027-01-02
- **Verdict:** ready. No Blocker or Major finding. Spec, ADR-023 rev. 11, code and the About page (en, de, fr, es) agree with the user's decisions; the strip blanks `session.opponent_name` at every declared base type and size and removes every 364 data record with its definition kept. Two Minor findings: rev. 11 not carried into the other documents that list what the strip removes, and r1-3's new test does not exercise the decoder change it was asked to cover.
- **Inputs:** diff `29963e5..d1d075f` (branch `worktree-agent-a402fbd9ffe00126e`, reviewed on a fast-forward of the QA worktree branch); `qa/dep-upgrade-fit-0.28.8-r1.md`; product spec UP-9, INF-1; `features/README.md` decision log "Recorded on 2 Jan 2027, dive privacy"; ADR-023 rev. 11 and its history entry; ADR-003, ADR-017, F-09 design (r1-2, r1-4 fixes); module source `muktihari/fit` v0.28.8.

## Build and test results

- `make ci`: exit 0, 4 min 48 s. Every Go package `ok` (ingest 103.6 s, cmd 80.0 s, publish 98.7 s), `go vet` clean, svelte-check clean, vitest 103 files / 2,575 tests passed, entry 59,322 / 62,000 gzip PASS, docker-check, update_test (57) and sign_test (13) OK.
- `make corpus`: 71 ok, 0 diff, 0 fail, 0 new, 0 stale, 0 unknown (`testdata/corpus/real` is empty in this worktree).
- `go run ./tools/corpusgen -out <scratch>`: 71 files, byte-identical to the committed `synthetic/`. No golden in `testdata/corpus/expected` changed in the diff.
- Fuzzing on a scratch copy of `src/server` (no `testdata/corpus/real`; seeds: the 71 synthetic files and the 9 committed `testdata/fuzz/FuzzAccept` inputs): `go test -run ^$ -fuzz ^FuzzAccept$ -fuzztime 300s`: PASS after 301.6 s, no new failing input written (the fuzz directory still holds the 9 committed inputs). No panic, no divergence, no privacy failure. The exec count was lost to output truncation.
- Probes (scratch, `internal/ingest`, synthetic inputs only; files in the session scratchpad, not committed):
  - **Profile walk** over every message 0 to 65,535 of the v0.28.8 factory, fields, subfields and component targets: 25 fields match `ends with name`, none through a subfield or a component. 2 are in removed messages (`user_profile.friendly_name` 3/0, `segment_leaderboard_entry.name` 149/0), 2 are blanked (18/84, 366/1), 21 are in `keptIdentifiers`. So the kept list is exactly the 17 rev. 10 entries without 364/0 plus these 21: 38 fields in 29 messages, as ADR-023 item 4a says; the blank table is 24 fields in 14 messages, as item 4 says.
  - **`opponent_name` sweep, end to end through `Accept`:** `identifying-data.fit` with the session definition's field 84 declared at each of the 256 base type bytes and each size of 1, 2, 3, 4, 5, 7, 8, 9, 15, 16, 17, 64 and 255 bytes, the data record rebuilt to that size from a payload holding a string array (`"QAOPPONENT\0Bob\0"` repeated), header and file CRC recomputed: 3,328 uploads, all accepted. For the 1,768 with a valid base type the session definition is stored, `checkStored` (same workout report, no removed data message, no valid blank-table value) and `crossCheckFile` pass, and the payload is absent from the stored bytes. For the 1,560 with an invalid base type the decoder stops at the session definition and the stored file ends before it (UP-9, "stored file ends at that record"); both checks pass.
  - **364 sweep, same method** on field 1 of the `tsb_sonar_message_event` definition: 1,768 accepted (valid base types, every size): the definition is stored once, no 364 data record, both checks pass, payload absent. 1,560 refused with `no_data` before anything is stored (the definition comes before the first record, so the decoder stops before any record).
  - **Stryd redescription (r1-3), end to end:** not possible with the library encoder, see r2-2.

## Findings

No Blocker, no Major.

### Minor

- **ID:** QA-DEP-r2-1
- **Severity / kind:** Minor / defect (documentation)
- **Route:** architect (F-09 design), backend (corpus README), senior-requirements-engineer (F-09 and F-29 feature files)
- **Where:** `architect/F-09-upload-api-and-storage.md:516` (`identifying-data.fit` fixture row) and `:561` (`TestStripIdentifyingData` row: "`StripCounts` = {19 blanked fields ..., 5 removed messages}"); `src/server/testdata/corpus/README.md:83`; `features/F-09-upload-api-and-storage.md:18`; `features/F-29-about-page-and-attributions.md:25` (AC: "lists every kind of data removed on upload, as in UP-9: ..., raw ANT radio messages.")
- **Relates to:** UP-9 (5) and (6), INF-1, ADR-023 rev. 11, CLAUDE.md "one home per fact"
- **Evidence:** the F-09 design rows were updated for rev. 10 (the `tsb_diver_config` entry and the 19 count) but not for rev. 11: the fixture row lacks the `session.opponent_name` marker and the 364 record, and the test row still says 19 and 5 where the code and `upload_test.go:347` now assert 20 and 6. The corpus README and the two feature files list the removed data without 364 and without names of other people.
- **Consequence:** no behaviour is affected. A reader who checks the strip against the F-09 design or the F-29 acceptance criterion gets the rev. 10 list and counts. Preferably replace the copied lists with a link to UP-9 and ADR-023 item 4 and 5, rather than updating them again.

- **ID:** QA-DEP-r2-2
- **Severity / kind:** Minor / risk (test asserts less than asked)
- **Route:** backend
- **Where:** `src/server/internal/ingest/f68_range_test.go:83-99` (`TestStrydRedescribedType`)
- **Relates to:** QA-DEP-r1-3, F-68 XS-4, ADR-003 rev. 6 item 1
- **Evidence:** r1-3 asked for a listener-level case. The new test calls `strydReader.description` and `strydReader.power` directly and hands it a `proto.Uint8` value itself. That logic did not change in the upgrade, so the test passes with v0.28.4's decoder too: it cannot fail if the decoder goes back to reading with the first description, which is the behaviour change the comment now documents. I tried the end-to-end case in a scratch probe (uint16 "Power", records, the same pair described again as uint8, records): the library encoder refuses it ("value 210 with proto type 'Uint8' is not align with the expected basetype 'uint16'"), because the encoder validates against the first description. So the decoder behaviour is still not observed end to end by me or by the suite; I rely on reading `decoder.go:668-684`.
- **Consequence:** the comment at `devfields.go:117-119` is now correct, but the outcome change for real files still has no guard. `encodeFIT` cannot build the case; it needs hand-written record bytes (as `corpusgen` already writes for unknown fields) followed by `Parse`. Low value for the cost; fix in the small lane when F-68 is next touched, or accept and close.

## Previous findings

- **QA-DEP-r1-1** (no named masked-base-type blank test): **fixed.** `TestBlankFill` pins `device_info.serial_number` declared 0x30 size 8 and 0x0C size 4, both filled with zeros (`strip_test.go:1017-1019`).
- **QA-DEP-r1-2** (stale line references): **fixed.** The F-09 audit now cites our own code by function, not line; every cited function exists (`stripSeq` in `strip.go`; `walk`, `decodeSequence`, `looksLikeFIT` in `sequence.go`; `isDefinitionHeader`, `hasDeveloperFields`, `readDefinition`, `blankSpots`, `nextRecord`, `install` in `frame.go`; `readType` in `strip_table.go`). No `strip.go:`, `frame.go:`, `sequence.go:` or `strip_table.go:` line reference is left in `architect/` or `spec/` outside `history/`. ADR-017 now cites `decoder.go:611-619` and `frame.go` cites D6 at 574-577; both checked against v0.28.8.
- **QA-DEP-r1-3** (devfields comment, redescription untested): **partly fixed.** Comment corrected; the test is below the decoder (r2-2).
- **QA-DEP-r1-4** (outcome changes not recorded): **fixed.** ADR-003's v0.28.8 paragraph now records the `fit_base_type_id` masking (`field_description_gen.go:75`, checked) and the header-CRC-0 `crc_failed` flip, with the reason neither changes a decision. The optional corpus case was not added; acceptable, it was optional.
- **QA-DEP-r1-5** (UP-9 and About lack diver names): **fixed.** UP-9 (6) names both, UP-9 (5) names 364, INF-1's list names both, and the About list has the two lines in English (`about.html:37-38`, asserted in `about.test.ts:72-73`) and in de, fr and es. The translations say the same as the English: sonar messages of dive buoys, names of other people (other divers in a dive buoy's list, opponents).
- **Q1 to Q3:** decided by the user (decision log, 2 Jan 2027) and built as decided: `diver_name` blanked, `opponent_name` blanked, 364 data records removed with their definitions kept.

## Questions

None.

## Coverage

- **Agreement (task item 1):** UP-9 (5) and (6), INF-1, the decision log entry, ADR-023 rev. 11 (items 4, 4a, 5, header, history entry), `blankTable`, `removeTable`, `keptIdentifiers`, `wantBlank`, `wantKept`, the About list and its three translations all state the same set: names of other people (diver list, opponent) blanked, 364 removed whole, names of things kept. No production code reads `opponent_name`, `diver_name` or 364 (`grep` over `src/`, tests and corpusgen excluded), so no page, data file or log could show them before either.
- **Kept list (item 4):** the 21 new kept name fields are names of things or codes: sport profiles, bike profile, dive settings, four zone kinds, workouts and workout steps, courses and course points, segments, device product names, the connectivity device name, developer field names (UP-9 keeps developer data), and two `exercise_name` fields that are `uint16` codes. None is defined as another person's name. Free-text fields outside the rule (`workout_step.notes`, `workout.wkt_description`, `video_title.text`, `video_description.text`, `device_info.descriptor`, `weather_conditions.location`) are not names by definition and are not in either table; a future person field whose name does not end in `name` would not be caught by the rule. I accept that: the rule is a tripwire for profile upgrades, not a content filter, and ADR-023 says so.
- **Strip correctness (item 3):** `TestBlankFill` (24 fields x 17 base types x 13 sizes x 4 architectures) covers `opponent_name` at strip level; the Accept-level sweeps above cover all 256 declared base type bytes and arrays and odd sizes for both new entries. `TestStripIdentifyingData` asserts 20 blanked, 6 removed, 6 removed-message definitions in upload and stored, markers "Marker Opponent" and "MkrSonar" present once in the upload and absent from the stored file, and the same report.
- **Corpus:** `identifying-data.fit` grows 38 bytes (opponent string and the 364 definition and record); regeneration is deterministic; the golden report is unchanged because neither field reaches the report.
- **Not run:** `go test -race` (no concurrency touched), `make ui-test` (the About page change is text only and no e2e test asserts that list; vitest covers it), a real-device dive or sonar file (none exists in the project, by rule).
