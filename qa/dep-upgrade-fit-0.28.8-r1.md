# QA Dependency upgrade: muktihari/fit 0.28.8 (with x/image 0.49.0, sqlite 1.64.0, brotli 1.3.0) - round 1

- **Date:** 2026-12-31
- **Verdict:** ready. No Blocker or Major finding. UP-9 holds on the new profile and on every declared base type byte. Five Minor findings (stale line references, an outdated comment, decoder outcome changes that are not written down, one missing named test) and three product questions for the user.
- **Inputs:** branch `worktree-agent-af5be04134289b582`, commit ca806c9 (diff against main 8d4fc3e); ADR-003 (rev. 6, item 1), ADR-017, ADR-018, ADR-023 (rev. 10), F-09 design (framing audit), F-68 design XS-4; product spec UP-9, INF-1; module sources fit v0.28.4 and v0.28.8 (and the SDK `Profile.xlsx` shipped in v0.28.8), sqlite v1.60.1 to v1.64.0 changelog, brotli v1.2.7 to v1.3.0, x/image v0.47.0 to v0.49.0.

## Build and test results

- `make ci` in the worktree: exit 0, 4 min 37 s. Every Go package `ok` (ingest 101 s, cmd 76 s), vitest 103 files / 2,575 tests passed, entry 59,836 / 62,000 gzip, caddy-check, docker-check, update_test (57) and sign_test (13) OK.
- `make corpus`: 71 ok, 0 diff, 0 fail, 0 new, 0 stale (no real files in the worktree).
- `go run ./tools/corpusgen -out <scratch>`: all 71 files byte-identical to the committed `synthetic/`.
- Fuzzing, on a scratch copy of `src/server` without `testdata/corpus/real` or real goldens: `FuzzAccept` 300 s, 2,260,934 execs, 929 new interesting inputs, PASS. `FuzzParse` 140 s, 227,242 execs, PASS. No panic, no hang, no divergence, no privacy failure.
- Probes (scratch, `internal/ingest`, synthetic inputs only):
  - Every blank-table field definition of `identifying-data.fit` (19 of them) declared with base type byte v, for v = 0x00 to 0xFF, CRCs fixed: 136 valid values (0x30 included) accepted, with `checkStored` and `crossCheckFile` passing and no marker in the stored file. 0x30 gives `{BlankedFields:19 RemovedMessages:5}`. The 120 invalid values are refused before any record is stored. No privacy or framing gap.
  - `field_description` cost: 256 distinct descriptions parse in 0.16 to 0.25 ms. 100,000 descriptions with the cap lifted: 5.34 s (the new quadratic scan, up to 65,536 distinct pairs). With the default cap the same file is refused as `limit field_descriptions` after 0.26 ms. The only production decoder (`sequence.go:181`) always runs with the listener, and the budget is per upload, so the decoder's list holds at most 257 entries: about 33,000 comparisons per upload, negligible against the ADR-017 time limit.
  - The old `ride-30min-bad-basetype.fit` (0x30) parsed with v0.28.8: 1,800 samples, not truncated. The regenerated file (0x3F): 1,080 samples, truncated, data end 1,079 s. So the ADR-003 rev. 5 gate would have shown a diff on the old fixture. The commit message explains it, as rev. 6 requires.
  - A 14-byte header with header CRC 0: see r1-4.
- Profile diff, my own: I dumped the factory output of both versions (every message, field, type, base type, array, scale, offset, units, accumulate, subfields with maps, components) and diffed them. 253 lines added, 1 changed, 0 removed. The changed line is the `session.total_reps` subfield map, which gains `{6 147}`. New messages: 104 `battery`, 364 `tsb_sonar_message_event`, 365 `tsb_settings`, 366 `tsb_diver_config`. No existing field changes type or scale.

## Findings

No Blocker, no Major.

### Minor

- **ID:** QA-DEP-r1-1
- **Severity / kind:** Minor / risk
- **Route:** backend
- **Where:** `src/server/internal/ingest/strip_test.go` (TestBlankFill, TestStripRejectedRecord), `frame_test.go:424` (TestFramingSweep)
- **Relates to:** UP-9, ADR-023 item 4 (rev. 10), audit D4/D5
- **Evidence:** v0.28.8 now reads a declared base type byte through `basetype.FromByte`, so 0x30 (uint64z) and unflagged forms such as 0x04 or 0x0C are now valid where v0.28.4 refused the whole definition. The tests that used 0x30 as "invalid" were moved to 0x3F, but no named test asserts that a blank-table field declared with a byte that is valid only after masking is still blanked. Only TestFramingSweep covers this, because it tries every value on the probe's definition bytes (file_id and device_info serials). My probe above (all 256 values on all 19 blank fields of `identifying-data.fit`) passes.
- **Consequence:** nothing fails today. If the sweep's probe or its value set changes, the masking case loses its only guard. Add one named case, for example `device_info.serial_number` declared 0x30 size 8 and 0x0C size 4: blanked, decodes as invalid.

- **ID:** QA-DEP-r1-2
- **Severity / kind:** Minor / defect (documentation)
- **Route:** architect (audit table, ADR-017), backend (code comment)
- **Where:** `architect/F-09-upload-api-and-storage.md:312-332` (our own code references); `architect/ADR-017-parse-isolation-and-limits.md:21`; `src/server/internal/ingest/frame.go:128`
- **Relates to:** ADR-023 item 3a ("a library upgrade re-checks every row's cited lines"), D-24
- **Evidence:** The decoder line references the engineer remapped are correct. I checked every cited range against v0.28.8. The project's own references in the audit table were not remapped, and most still point at code that has moved to `frame.go`:
  - H4 `strip.go:128` is now `strip.go:112`.
  - H5 `strip.go:129-133` is now `strip.go:113-117`.
  - R1 `strip.go:73-79` is now `frame.go:74-77` (isDefinitionHeader), and `runsPast 148-158` is now `strip.go:130-133`.
  - R4 `strip.go:184` is now `frame.go:153`.
  - D3 `strip.go:168-172` is now `frame.go:135-139`.
  - D7 `strip.go:209-221` is now `frame.go:176-195` (blankSpots).
  - V1 `strip.go:184-197` is now `frame.go:153-166`.
  - L1 `strip.go:76-77, 91-93` is now `frame.go:108`.
  - L2 `strip.go:84` is now `frame.go:119-122` (install).
  - S3 `strip.go:49-53` is now `strip.go:55-58`.
  - F1 `strip_table.go:57-76` is now `strip_table.go:62-81`. This one was shifted by this commit's own blank-table addition.

  Two decoder references were also missed. ADR-017 line 21 cites `decoder.go:613-621` (definition copies), which is `611-619` in v0.28.8. The `frame.go:128` comment cites "D6, 576-579", which is now `574-577`.
- **Consequence:** the audit table is the normative mapping. A reader who follows these references lands on the wrong code. The next upgrade check starts from wrong anchors.

- **ID:** QA-DEP-r1-3
- **Severity / kind:** Minor / defect (comment), behaviour change not recorded
- **Route:** backend
- **Where:** `src/server/internal/ingest/devfields.go:117-120`
- **Relates to:** F-68 XS-4, ADR-003 rev. 6 item 1
- **Evidence:** The comment says "the decoder reads a value with the first description of a pair". Since v0.28.8 (`decoder.go:668-684`), a later `field_description` with the same (index, number) overwrites the earlier one, so the decoder reads values with the latest description. That is what XS-4 already specifies. Consequence, by reading the code (not probed end to end): a Stryd pair that is described again with another base type used to be marked bad or missing from that point on. Now its values are read. No corpus file covers this: `stryd-redefined.fit` describes the field again as "Distance" with the same type, and the type rule is tested only at unit level (`TestStrydValueRules`).
- **Consequence:** the comment is now wrong. A parse-output change for such files is not written down and has no test. Fix the comment and add one listener-level case: "Power" uint16, then described again as "Power" uint8, and the values after it are read.

- **ID:** QA-DEP-r1-4
- **Severity / kind:** Minor / risk (undocumented outcome changes)
- **Route:** architect (one line in ADR-003's v0.28.8 paragraph), backend (optional corpus case)
- **Where:** `architect/ADR-003-fit-decoding-library.md:24`; library `decoder.go:497-504`, `profile/mesgdef/field_description_gen.go:75`
- **Relates to:** ADR-003 item 1 (every diff explained), F-08 R-b/integrity
- **Evidence:** ADR-003 lists three changes and says "none of which changes a decision". Two outcomes are missing from that list:
  - (a) `FieldDescription.FitBaseTypeId` is now also read with `FromByte`. F-09 V2 mentions this, ADR-003 does not. As a result, `qualifies()` now accepts a Stryd description declared 0x04 as uint16.
  - (b) The H6 change alters `crc_failed` for a closed sequence with a 14-byte header whose header CRC is 0 ("not computed"). Probe on `ride-30min.fit`: with a file CRC over the records only (the v0.28.4 rule), `CRCFailed` is now true. With a file CRC over the header, the two zero CRC bytes and the records (the SDK rule), it is now false. v0.28.4 gave the opposite in both cases. The stored file is unaffected: the strip writes a real header CRC, and the stored file reparses with `CRCFailed=false`. The flag reaches only the report JSON and the log outcome (`log.go:65,90`). `accept.go:92` clears it. No corpus file has a closed 14-byte header with header CRC 0 (only `ride-30min-cut-60-size-0.fit`, which is unclosed).
- **Consequence:** no user-visible or privacy effect. A later reader comparing logs or reports across the upgrade will not find these changes recorded.

- **ID:** QA-DEP-r1-5
- **Severity / kind:** Minor / defect (spec and About consistency), depends on Q1
- **Route:** user decision, then senior-requirements-engineer (UP-9, INF-1) and frontend (About list)
- **Where:** `src/web/about.html:31-37` and the de/es/fr strings; spec UP-9 ("the upload with only these changes")
- **Relates to:** UP-9, INF-1 ("lists, concretely, what is removed")
- **Evidence:** `diver_name` is now blanked. UP-9's numbered list does not name it, and the About list (device and sensor serials and ANT+ IDs, user profile, saved locations, leaderboard entries, raw ANT messages) does not mention divers' names. The ANT IDs in 366 are covered by "ANT+ IDs, wherever the file records them". ADR-023 marks the name as "to be confirmed by the user", so the code anticipates the decision rather than deciding it silently.
- **Consequence:** until the user decides, the stored file differs from what UP-9 literally allows and from what the About page promises. If the user confirms, UP-9 and the About list each need a line. If the user declines, the entry and its rule line come out.

## Previous findings

None. This is the first round for this upgrade.

## Questions

1. **`tsb_diver_config.diver_name` (366/1) blanked beyond UP-9's list?** My view: blank it. It names another person, who is not needed to show the workout. That is the same reasoning that removes segment leaderboard entries (UP-9 (4)). Settled by the user confirming. Then UP-9 gets "names of other divers (dive buoy)" and the About list gets a line (r1-5).
2. **`session.opponent_name` (18/84), kept today.** It was in the profile before 0.28.4 and is not new. My view: treat it like `diver_name` (blank it), or keep both. Blanking one person's name and keeping the other is inconsistent. The identifier rule has no line for person names. `contains diver_name` matches exactly one field, so a future `buddy_name` would pass `TestStripTable` unnoticed. Settled by the user choosing "blank names of other people" (then one `opponent_name` entry, a rule line, and an About wording such as "names of other people (opponents, dive buddies)") or "keep" (then `diver_name` goes back too).
3. **Unknown fields 1-20 of `tsb_sonar_message_event` (364), kept.** I checked the SDK `Profile.xlsx` shipped in v0.28.8. It defines only fields 0, 21, 22 and 23, so 1-20 are not in the published profile. The packet kinds (`sonar_packet_id`) include `xx_ant_id`, T1 tank-pod relays, navigation relays and `wch_heart_resp_rate`. A `sonar_heading` type exists that no field uses. Together these strongly suggest an undocumented payload that can hold another diver's ANT ID, position or heading, and heart rate. My view: remove the whole message's data records, as UP-9 (5) does for `ant_rx`/`ant_tx` ("can contain sensor IDs"). Nothing we show reads it. The profile gives it no field 253, so it adds no U2 refusal for known fields. Settled by the user choosing "remove 364" (one `removeTable` entry, a marker in `identifying-data.fit`, UP-9 (5) wording) or "keep" (then ADR-023 should say why).

## Coverage

- **Profile (task item 1):** independent full diff of both versions, additions only (see above). Identifying candidates among the additions: 366/0 `ant_id` and 366/5 `t1_owner_ant_id` (uint32z ANT IDs, blanked, UP-9 (1)), 366/1 `diver_name` (blanked, Q1), 364/0 `sonar_packet_id` (an enum code, kept correctly). Nothing else in 364, 365 (`tx_chan` is a radio channel number, not an identity) or 104 is a device or person identifier. The new lap and split `nec_lat/nec_long/swc_lat/swc_long` (19/27-30, 312/17-20) are positions, not identifiers. The listener does not read them, so nothing reaches public files, and the stored original is owner-only (SH-8). `TestStripTable`, `TestBlankFill` (23 x 17 x 13 x 4 cases) and `TestStripIdentifyingData` (19 blanked, 5 removed, markers absent, `location_enabled` kept) pass.
- **Decoder behaviour (item 2):** masking (`decoder.go:568-573`), header CRC continuation (497-504) and description replacement (668-684) read in source. `frame.go:148` stores `FromByte` of the byte, as the decoder reads it. For blank-table fields `readType` returns the profile type regardless (`strip_table.go:76-81`), and `fillInvalid` masks again, so masking cannot change a fill. `strip.go:119-123` now computes the file CRC by the same rule as the decoder, with no identity needed. `decodesToEnd` proves it on every stored file in the suite and the fuzz run. 0x30: probe above, no gap. The named test is missing (r1-1). ADR-018: the decoder diff adds no new error text. The invalid base type error prints only the base type.
- **Audit line numbers (item 3):** every decoder reference in the F-09 audit, ADR-003, ADR-023, `frame.go` and `strip.go` checked against v0.28.8. All correct except ADR-017:21 and `frame.go:128`. The project's own references are largely stale (r1-2).
- **Quadratic cost (item 4):** measured, bounded by the per-upload cap of 256 to well under 1 ms.
- **Corpus (item 5):** goldens unchanged (`make corpus` 0 diff). Byte comparison of all 68 changed synthetic files against main: only the profile version bytes, the 14-byte header CRC and the file CRC differ. The exceptions are `identifying-data.fit` (+41 bytes, the new 366 message) and `ride-30min-bad-basetype.fit` (one byte 0x30 to 0x3F at offset 32,969). Regeneration is deterministic. No real FIT file, no derived real figures and no build output in the commit (17 non-corpus paths, all docs, tests, `go.mod`/`go.sum`, ingest and corpusgen sources).
- **Other modules (item 6):** sqlite 1.63's empty BLOB as `[]byte{}`: our only BLOB scan is `edit_token_hash` (`store.go:279-304`), which checks `len()`, so nil and empty behave the same. The other v1.61-1.64 changes (SQLite 3.54.1, NOMUTEX, context-aware Commit and lock waits, statement finalising) touch nothing we rely on: one connection (`SetMaxOpenConns(1)`), `_txlock=immediate`, no `Raw`, no custom VFS. x/image: only `bmp`, `ccitt` and `tiff/lzw` readers changed. We use `font`, `opentype`, `sfnt`, `vector` and `math/fixed`, none of which changed. brotli 1.3.0: changes in `reader.go`, `state.go` and `find_match_length.go`. We only compress. The precompress and brotliassets tests pass. `encoder` and `filedef` changes in fit are comments and a `slices.Backward` refactor. corpusgen output is byte-identical apart from the profile version.
- **Not run:** `go test -race` (no concurrency touched), `make ui-test` (no UI change), real FIT files (by instruction). Fuzzing was 5 and 2.3 minutes, not a long campaign. The F-68 redescription case (r1-3) is from reading the code, not a probe.
