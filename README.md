# ![Anand Shah · Kathmandu, Nepal](kathmandu.svg)

<img align="right" src="mascot.png" width="104" alt="Anand Shah mascot portrait" />

I’m Anand, an engineer, systems architect and founder of [Nomor Technology](https://nomor.tech/) in Kathmandu. I build tools for coding agents. I want to start work on my Mac, pick it up on my phone and keep going without explaining the project twice.

[Follow on X](https://x.com/Shahanandnp) · [LinkedIn](https://www.linkedin.com/in/shahanandnp/) · [Nomor](https://nomor.tech/)

![Profile views](https://komarev.com/ghpvc/?username=nomobuilds&label=Profile+views&color=192b46&style=flat)

<br clear="right" />

## [T3 Code](https://github.com/pingdotgg/t3code)

![21 merged PRs · 8 release credits (v0.1.17 and 7 nightlies) · 92 other reports fixed by contributors](https://raw.githubusercontent.com/nomobuilds/nomobuilds/aeca8cb03a65c29c59717cab6d910a751d4046a5/t3-results.svg)

Seven of [my 21 merged fixes](https://github.com/pingdotgg/t3code/pulls?q=is%3Apr+author%3Anomobuilds+is%3Amerged) are on mobile and eleven are performance optimizations, with [1 performance patch](https://github.com/pingdotgg/t3code/pulls?q=is%3Apr+author%3Anomobuilds+is%3Aopen) open in review. As of [Dec 20, 2026](https://github.com/pingdotgg/t3code/commit/121f8b82a4ddc8ef02f6dd3b1efa5fee64bff892), other contributors had fixed 92 of the [121 bugs I reported](https://github.com/pingdotgg/t3code/issues?q=is%3Aissue+author%3Anomobuilds).

### SQLite performance

T3 checks child workflows every 15 seconds. With 1,024 running, it took **91.14 ms** to find that none had finished. Indexing each child by parent and wait cut my test to **0.72 ms**.

![My synthetic benchmarks in milliseconds per server call, original to trial. Child checks 91.14 to 0.72, older chats 17.58 to 2.64, MCP notes 4.88 to 0.36, fork checks 18.55 to 0.39, workflow resume 0.99 to 0.14.](t3-sqlite.svg)

<details>
<summary><strong>Context</strong> · My setup and the tradeoffs</summary>

**The small project was slower.** I asked for 25 older chats. When one project owned all 10,000 chats, using the global index cut the read from **17.58 ms to 2.64 ms**. When the project owned just 25, the same change slowed it from **0.26 ms to 0.74 ms**. [Julius’s patch](https://github.com/pingdotgg/t3code/pull/58487) uses an index that starts with the project ID.

**Writes count too.** The wider workflow index took another 44 KiB for 5,000 children. Inserting 500 children took 4.99 ms, up from 4.63 ms. The index for resuming workflows paid off even with writes included. I timed 1,024 waits at **68.19 ms before and 9.31 ms after**.

**How to read the chart.** I timed calls to the SQLite worker in [T3 Code at 0761a25](https://github.com/pingdotgg/t3code/commit/0761a2508d57bf4d1af97be5c8ecc43a7d6cea60) on an M4 Pro with synthetic data. I took the median of 17 paired runs after three warmups and calculated speedups before rounding. I compared 1,851 pairs of query results on macOS and repeated those checks on Linux. These timings exclude the network and screen rendering.

</details>

<details>
<summary><strong>5 reports</strong> · 5 PRs · all 5 merged</summary>

Each report includes a small example you can run. The chart shows my experiments. The PRs show what the T3 team changed.

- **[Child checks](https://github.com/pingdotgg/t3code/issues/58465)** · Doubling the number of children quadrupled the work because each wait checked every sibling. Matching on both parent and wait cut the work from 5.25 million SQLite instructions to 11,271. [Merged #58485](https://github.com/pingdotgg/t3code/pull/58485)
- **[Older chats](https://github.com/pingdotgg/t3code/issues/58466)** · The server parsed a whole project to return 25 chats. Julius indexed the fields used by the project filter. [Merged #58487](https://github.com/pingdotgg/t3code/pull/58487)
- **[MCP notes](https://github.com/pingdotgg/t3code/issues/58467)** · One app note made every send search 5,000 runs for a `/clear` that never happened. Indexing only the resets cut the lookup to 0.36 ms. [Merged #58483](https://github.com/pingdotgg/t3code/pull/58483)
- **[Fork checks](https://github.com/pingdotgg/t3code/issues/58468)** · An archived fork still needed a deleted chat. Starting from fork sources kept 10,000 unrelated chats out of the search. The query alone took 5.51 ms. An index brought it to 0.39 ms. [Merged #58492](https://github.com/pingdotgg/t3code/pull/58492)
- **[Workflow resume](https://github.com/pingdotgg/t3code/issues/58469)** · The server reread 5,000 finished steps to find one active timer. The fix indexes only running steps. In the team’s separate Linux test, a resume went from **0.512 ms to 0.027 ms**. [Merged #58476](https://github.com/pingdotgg/t3code/pull/58476)

</details>

<details>
<summary><strong>5 team fixes · workflows and chat history</strong></summary>

All five fixes landed on main. The links pair my measurements with the team’s patches.

- [Cleaning up cancelled workflows](https://github.com/pingdotgg/t3code/issues/58414) · Only five runs needed cleanup. The server loaded 5,000 inputs every 15 seconds. Filtering in SQLite cut the read from **23.92 ms to 1.14 ms**. [Merged #58434](https://github.com/pingdotgg/t3code/pull/58434)
- [Waiting for a signal](https://github.com/pingdotgg/t3code/issues/58415) · The server loaded 10,000 messages to return one. I measured **19.63 ms → 0.061 ms** by filtering in SQL. The team tried my simpler suggestion. After skipping three signals, read at most four. Their test went from **44.4 ms to 0.072 ms**. [Merged #58433](https://github.com/pingdotgg/t3code/pull/58433)
- [Removing queued messages](https://github.com/pingdotgg/t3code/issues/58419) · I removed eight messages and counted **481,334 SQLite instructions** to find the right run for the sidebar. My experiment checked the nearest eight runs first and used **1,710**. The team kept one query and started the search at the nearest run. [Merged #58432](https://github.com/pingdotgg/t3code/pull/58432)
- [Opening a side chat](https://github.com/pingdotgg/t3code/issues/58420) · With 10,000 rolled-back items in the way, using an existing index cut the time to build the same 32 lines from **8.68 ms to 1.31 ms**. [Merged #58436](https://github.com/pingdotgg/t3code/pull/58436)
- [Expiring old signals](https://github.com/pingdotgg/t3code/issues/58421) · Two indexes took the idle sweep from **9.15 ms to 0.28 ms**. They cost 1.875 MiB and slowed writes in my test. The team saw a similar improvement in reads. Their write timings varied between runs. [Merged #58437](https://github.com/pingdotgg/t3code/pull/58437)

</details>

<details>
<summary><strong>11 earlier fixes · reads and migrations</strong></summary>

I planted two errors in the last of 1,000 simulated Codex runs. SQLite read **60,000 items** to find them. With an existing index, it read **60 items**. [My test went from 12.84 ms to 0.02 ms](https://github.com/pingdotgg/t3code/issues/58303).

**Finding one thing in a long history**

- Look up errors in one Codex run using both the thread and run IDs. [#58303](https://github.com/pingdotgg/t3code/issues/58303) → [#58317](https://github.com/pingdotgg/t3code/pull/58317)
- Get the latest 25 runs of a workflow without sorting its entire history. [#58297](https://github.com/pingdotgg/t3code/issues/58297) → [#58323](https://github.com/pingdotgg/t3code/pull/58323)
- Steer an active run by looking up its attempt ID. Parsing every older run made long threads expensive. [#58305](https://github.com/pingdotgg/t3code/issues/58305) → [#58329](https://github.com/pingdotgg/t3code/pull/58329)
- Open one guest invite without parsing the histories of 24,000 threads. [#58298](https://github.com/pingdotgg/t3code/issues/58298) → [#58310](https://github.com/pingdotgg/t3code/pull/58310)
- Identify the service tier for four Codex turns without scanning 80,000 unrelated events. [#58302](https://github.com/pingdotgg/t3code/issues/58302) → [#58328](https://github.com/pingdotgg/t3code/pull/58328)

**Reconnects, cleanup and upgrades**

- The server fetched 48 MiB of missed updates just to count the bytes. SQLite can return most of the sizes directly. [#58292](https://github.com/pingdotgg/t3code/issues/58292) → [#58309](https://github.com/pingdotgg/t3code/pull/58309)
- Only 12 of my 32,000 sessions needed a worktree safety check. The rest had stopped. [#58299](https://github.com/pingdotgg/t3code/issues/58299) → [#58318](https://github.com/pingdotgg/t3code/pull/58318)
- Across a million events my query took 2.36 ms instead of 44 ms. It was slower on short histories. The team chose batches. [#58307](https://github.com/pingdotgg/t3code/issues/58307) → [#58334](https://github.com/pingdotgg/t3code/pull/58334)
- A fork kept 599 of 600 runs. Checking just the leftover run for attachments cut the lookup from 101 ms to 3.61 ms. [#58308](https://github.com/pingdotgg/t3code/issues/58308) → [#58332](https://github.com/pingdotgg/t3code/pull/58332)
- Reading 60,000 messages in storage order cut the read step of migration 134 from 102.2 ms to 44.3 ms. [#58291](https://github.com/pingdotgg/t3code/issues/58291) → [#58296](https://github.com/pingdotgg/t3code/pull/58296)
- Skipping results already marked for display cut migration 149’s update from 1,333 ms to 684 ms on 240,000 rows. The same 300 rows changed. [#58215](https://github.com/pingdotgg/t3code/issues/58215) → [#58234](https://github.com/pingdotgg/t3code/pull/58234)

</details>

Eight of the 22 merged fixes from the Dec 17 pass had paired synthetic timings, led by the 30-second cancellation sweep (**5.78 ms → 0.039 ms**) and ACP’s 4 MiB terminal buffer (**3,881 ms → 33.6 ms**).

![Eight merged fixes from the Dec 17 pass in milliseconds, base to after. Cancel sweep 5.78 to 0.039, ACP buffer 3,881 to 33.6, Submit result 21.73 to 0.233, PR Stop guard 20.68 to 0.23, Pi rewind 62.77 to 0.841, Signal lookup 1.87 to 0.027, Steer recovery 7.93 to 0.749, Workflow snaps 30.63 to 4.89.](t3-perf-merged.svg)

<details>
<summary><strong>22 team fixes · workflows, orchestration, adapters and compaction</strong></summary>

From a 26-report pass across database scans, provider adapters and background compaction (22 merged, 2 with open PRs, 2 closed without a fix). Timings come from synthetic fixtures on Apple silicon and exclude network and model time.

**Workflows and orchestration**

- [Cancellation sweep](https://github.com/pingdotgg/t3code/issues/58536) · With 10,000 cancelled runs and no running steps, the 30-second sweep went from **5.78 ms to 0.039 ms**. [Merged #58575](https://github.com/pingdotgg/t3code/pull/58575)
- [Workflow signal delivery](https://github.com/pingdotgg/t3code/issues/58537) · Across 10,000 waits, a named signal lookup went from **1.87 ms to 0.027 ms**. [Merged #58572](https://github.com/pingdotgg/t3code/pull/58572)
- [Open questions by kind](https://github.com/pingdotgg/t3code/issues/58569) · Starts from matching waits instead of scanning 40,000 finished runs. [Merged #58622](https://github.com/pingdotgg/t3code/pull/58622)
- [First workflow snapshot](https://github.com/pingdotgg/t3code/issues/58571) · On 100 workflows × 250 steps, counts steps per run instead of ranking them (**30.63 ms → 4.89 ms** on the patched store). [Merged #58605](https://github.com/pingdotgg/t3code/pull/58605)
- [Structured result submission](https://github.com/pingdotgg/t3code/issues/58554) · Reads only the known run on 4,000 runs (**21.73 ms → 0.233 ms**). [Merged #58589](https://github.com/pingdotgg/t3code/pull/58589)
- [Agent PR watch Stop check](https://github.com/pingdotgg/t3code/issues/58555) · Reads only the last executed run instead of 4,000 (**20.68 ms → 0.23 ms** in the local guard). [Merged #58614](https://github.com/pingdotgg/t3code/pull/58614)
- [Recovering unread steers](https://github.com/pingdotgg/t3code/issues/58565) · Recovers 12 unread messages with one outbox lookup instead of 12 (**7.93 ms → 0.749 ms**). [Merged #58591](https://github.com/pingdotgg/t3code/pull/58591)
- [Alternating active threads](https://github.com/pingdotgg/t3code/issues/58584) · Keeps the turn-start decode cache across an `A → B → A` switch. [Merged #58609](https://github.com/pingdotgg/t3code/pull/58609)
- [Delegated question alerts](https://github.com/pingdotgg/t3code/issues/58587) · Reads only the parent’s queued runs instead of 8,000 past runs. [Merged #58615](https://github.com/pingdotgg/t3code/pull/58615)

**Provider adapters**

- [ACP client terminal buffer](https://github.com/pingdotgg/t3code/issues/58538) · Under 64-byte writes, rolling the 4 MiB buffer dropped from **3,881 ms to 33.6 ms**. [Merged #58553](https://github.com/pingdotgg/t3code/pull/58553)
- [Pi branch rewind](https://github.com/pingdotgg/t3code/issues/58545) · Matches runs to native turns in linear time across 4,000 runs (**62.77 ms → 0.841 ms**). [Merged #58580](https://github.com/pingdotgg/t3code/pull/58580)
- [Sparse ACP updates](https://github.com/pingdotgg/t3code/issues/58573) · Skips re-encoding unchanged tool output across 500 input-only updates (**1,000 → 0** encodings). [Merged #58634](https://github.com/pingdotgg/t3code/pull/58634)
- [Cached MCP tool results](https://github.com/pingdotgg/t3code/issues/58577) · Evicts identical-input tool results together at the 65-item cache limit. [Merged #58641](https://github.com/pingdotgg/t3code/pull/58641)
- [Cursor Task recovery](https://github.com/pingdotgg/t3code/issues/58578) · Gives saved Task steps without native call IDs distinct item IDs. [Merged #58618](https://github.com/pingdotgg/t3code/pull/58618)

**Context compaction**

- [Latest user correction on handoff](https://github.com/pingdotgg/t3code/issues/58590) · A bare `/compact` no longer displaces the latest user correction on a long provider switch. [Merged #58638](https://github.com/pingdotgg/t3code/pull/58638)
- [Idle `/compact` lock race](https://github.com/pingdotgg/t3code/issues/58592) · An idle request waiting for the thread lock no longer undoes a Snooze or Settle that landed first. [Merged #58620](https://github.com/pingdotgg/t3code/pull/58620)
- [Unwatched usage updates](https://github.com/pingdotgg/t3code/issues/58594) · Stops storing every redundant usage tick on unwatched threads. [Merged #58623](https://github.com/pingdotgg/t3code/pull/58623)
- [Background compaction scans](https://github.com/pingdotgg/t3code/issues/58595) · Skips invalidation on non-compaction turn items (**524,288 → 0** checks at 128 preparations). [Merged #58619](https://github.com/pingdotgg/t3code/pull/58619)
- [Turn-end checkpoint timing](https://github.com/pingdotgg/t3code/issues/58602) · Idle compaction waits for the turn-end checkpoint inside the last two minutes of a five-minute cache. [Merged #58628](https://github.com/pingdotgg/t3code/pull/58628)
- [Duplicate compaction runs](https://github.com/pingdotgg/t3code/issues/58604) · The idle timer waits for a matching background copy instead of starting a second foreground summary. [Merged #58633](https://github.com/pingdotgg/t3code/pull/58633)
- [Session cache invalidation](https://github.com/pingdotgg/t3code/issues/58606) · Unrelated session changes no longer re-check every thread for background compaction. [Merged #58642](https://github.com/pingdotgg/t3code/pull/58642)
- [Claude transcript parsing](https://github.com/pingdotgg/t3code/issues/58612) · Applying a prepared compaction parses each transcript once (**236.26 ms → 107.31 ms** on 3,000 turns). [Merged #58636](https://github.com/pingdotgg/t3code/pull/58636)

</details>

### Mobile, web and server

<details>
<summary><strong>My 21 fixes · demos and release credits</strong></summary>

The team recorded each shipped fix before and after. The first link is my report when I filed one, followed by the merged PR and demo where available.

**Dec 20 · On main (pending next nightly)**

- Skip JSON decode/re-encode in OpenCode compaction middleware when unchanged. [#60887](https://github.com/pingdotgg/t3code/pull/60887) · **100.5 ms → 59.53 ms** (20 × 2.89 MiB pages without compaction, synthetic)
- Skip hidden RTF runs in one sticky regex scan. [#60896](https://github.com/pingdotgg/t3code/pull/60896) · **21.16 ms → 2.66 ms** unwrapped / **20.46 ms → 2.33 ms** wrapped (4 MiB `\pict`, synthetic)
- Skip per-CSI body slicing and closure allocation in terminal history sanitizer. [#60879](https://github.com/pingdotgg/t3code/pull/60879) · **7.72 ms → 2.09 ms** (20 × 160 KiB SGR + OSC 133, synthetic)
- Drain Nitro WebSocket outbox with a head cursor instead of shift. [#60854](https://github.com/pingdotgg/t3code/pull/60854) · **20.41 ms → 1.47 ms** (20,000 queued frames, synthetic)
- Keep untouched thread search subjects cached across thread opens. [#60853](https://github.com/pingdotgg/t3code/pull/60853) · **0.720 ms → 0.043 ms** (2,000 threads, synthetic; maintainer Chromium check **1.13 ms → 0.04 ms**, 28×)
- Short-circuit workflow inbox `firstQuestion` traversal. [#60847](https://github.com/pingdotgg/t3code/pull/60847) · **0.536 ms → 0.0074 ms** single-call / **7.58 ms → 0.061 ms** 20-call (10 trees × 2,048 nodes, synthetic)

**[Dec 19 · Nightly 6491](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18-nightly.20261219.6491)**

- Compare checkpoint file summaries directly instead of `Schema.toEquivalence`. [#60131](https://github.com/pingdotgg/t3code/pull/60131) · **19.96 ms → 1.44 ms** (1,000 files × 100 calls, synthetic)
- Use `O(1)` prefix lookups in `resolveAutoFeatureBranchName`. [#60374](https://github.com/pingdotgg/t3code/pull/60374) · **123.4 ms → 1.09 ms** (10,000 branches, 500 colliding prefixes, synthetic)
- Binary search overlapping chunks in `PartitionReader.read`. [#60408](https://github.com/pingdotgg/t3code/pull/60408) · **9.56 ms → 0.091 ms** isolated / **13.80 ms → 3.54 ms** warm end-to-end (5,000 chunks × 2,000 reads, synthetic)

**[Dec 19 · Nightly 6478](https://github.com/pingdotgg/t3code/releases/tag/v0.1.18-nightly.20261219.6478)**

- Memoize POSIX process depths and stop re-sorting on every signal iteration during ACP shutdown. [#60132](https://github.com/pingdotgg/t3code/pull/60132) · **181.3 ms → 2.28 ms** (300 processes, synthetic)
- Build the grapheme offset table lazily once per `splitSearchText` call. [#60192](https://github.com/pingdotgg/t3code/pull/60192) · **7.54 ms → 0.092 ms** (CJK, synthetic)

**[Dec 19 · v0.1.17](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17)** · Stable release shipping my first two fixes ([#55508](https://github.com/pingdotgg/t3code/pull/55508) and [#55518](https://github.com/pingdotgg/t3code/pull/55518)).

**[Dec 17 · Nightly 6360](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261217.6360)**

- Cancel an edit without a late photo turning up the next time I open the message. [#58200](https://github.com/pingdotgg/t3code/issues/58200) → [#58204](https://github.com/pingdotgg/t3code/pull/58204) · [iPhone demo](https://github.com/pingdotgg/t3code/pull/58204#issuecomment-7796191200)

**[Dec 16 · Nightly 6345](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261216.6345)**

- Finish saving a photo to message A without overwriting message B. [#57823](https://github.com/pingdotgg/t3code/issues/57823) → [#57826](https://github.com/pingdotgg/t3code/pull/57826) · [iPhone demo](https://github.com/pingdotgg/t3code/pull/57826#issuecomment-7786568111)
- Recover my unsent PR review and line comments after a failed read. [#57817](https://github.com/pingdotgg/t3code/issues/57817) → [#57819](https://github.com/pingdotgg/t3code/pull/57819) · [Android demo](https://github.com/pingdotgg/t3code/pull/57819#issuecomment-7787514675)

**[Dec 16 · Nightly 6339](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261216.6339)**

- Switch tabs and come back to the same issue in split view. [#57473](https://github.com/pingdotgg/t3code/pull/57473) · [iPad demo](https://github.com/pingdotgg/t3code/pull/57473#issuecomment-7784829041)
- Keep a second link I shared while I was still choosing where to send the first. [#57602](https://github.com/pingdotgg/t3code/issues/57602) → [#57607](https://github.com/pingdotgg/t3code/pull/57607) · [Android demo](https://github.com/pingdotgg/t3code/pull/57607#issuecomment-7779176973)

**[Dec 16 · Nightly 6329](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261216.6329)**

- Share the same link again after dismissing the picker. [#57546](https://github.com/pingdotgg/t3code/issues/57546) → [#57548](https://github.com/pingdotgg/t3code/pull/57548) · [iOS demo](https://github.com/pingdotgg/t3code/pull/57548#issuecomment-7776636429)
- Queue a second offline chat after a restart without losing the first one. [#57474](https://github.com/pingdotgg/t3code/pull/57474) · [iOS demo](https://github.com/pingdotgg/t3code/pull/57474#issuecomment-7773967328)
- Update the relay from Working to Done on restart if it missed the end of a run. [#57476](https://github.com/pingdotgg/t3code/pull/57476) · [Relay demo](https://github.com/pingdotgg/t3code/pull/57476#issuecomment-7774173385)

**[Dec 14 · Nightly 6214](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261214.6214)** · My first two fixes landed together under **New Contributors**.

- Let the browser release focus after I hit Stop during startup. [#52467](https://github.com/pingdotgg/t3code/issues/52467) → [#55508](https://github.com/pingdotgg/t3code/pull/55508) · [Stop demo](https://github.com/pingdotgg/t3code/pull/55508#issuecomment-7692503962)
- Wait for all the required choices in an OpenCode form. [#52465](https://github.com/pingdotgg/t3code/issues/52465) → [#55518](https://github.com/pingdotgg/t3code/pull/55518) · [Form demo](https://github.com/pingdotgg/t3code/pull/55518#issuecomment-7691189479)

</details>

<details>
<summary><strong>Two ways a draft can disappear</strong></summary>

**[Nitro · A photo sends, then the next draft disappears](https://github.com/pingdotgg/t3code/issues/58428)**

I sent “first” with a photo, reopened the thread and typed “second” while it was still uploading. On the iPhone simulator I saw “second” reach disk. When the photo landed, “second” stayed on screen but disappeared from disk. I went back to Chats, reopened the thread and found an empty composer. [Julius’s fix](https://github.com/pingdotgg/t3code/pull/58446) keeps the newer draft when the upload finishes.

**[React Native · Typing while an offline message comes back](https://github.com/pingdotgg/t3code/issues/58418)**

I queued a photo offline and switched off its model. When I reconnected, the app put the message back under my draft. I typed “EXTRA INPUT” and watched those words disappear when the save finished. I delayed the upload and the first save to get that order. [Julius reproduced it in a test](https://github.com/pingdotgg/t3code/issues/58418#issuecomment-7801587649). After the report closed, I [reproduced it on an iPhone simulator](https://github.com/pingdotgg/t3code/issues/58418#issuecomment-7802218017).

</details>

<details>
<summary><strong>Three closed mobile patches · iPhone simulator tests</strong></summary>

All three passed CI with iPhone simulator checks; I closed them on Dec 19 to free up upstream PR slots while keeping the branches on my fork.

- [Keep drafts in other threads](https://github.com/pingdotgg/t3code/pull/57547) · When a read failed, typing in one chat could wipe another. On an iPhone simulator I checked that the saved draft kept its text and thread mention. [Report](https://github.com/pingdotgg/t3code/issues/57544) · [Before and after](https://github.com/pingdotgg/t3code/pull/57547#issuecomment-7800996761)
- [Keep my settings](https://github.com/pingdotgg/t3code/pull/58208) · After a failed startup read, I changed the text size. My patch kept my theme, language, queue setting and hidden tab. [Report](https://github.com/pingdotgg/t3code/issues/58205) · [Before and after](https://github.com/pingdotgg/t3code/pull/58208#issuecomment-7800867594)
- [Share to the right machine](https://github.com/pingdotgg/t3code/pull/58275) · New Chat showed the connected machine while the link went into the offline machine’s draft. My patch keeps the link with the machine on screen. [Report](https://github.com/pingdotgg/t3code/issues/58270) · [Before and after](https://github.com/pingdotgg/t3code/issues/58270#issuecomment-7804459468)

</details>

<details>
<summary><strong>16 fixes on mobile, web and server</strong></summary>

**Mobile**

- Editing a [queued message](https://github.com/pingdotgg/t3code/issues/57415) could replace my unsent draft and send its attachments with the wrong message. [Fix](https://github.com/pingdotgg/t3code/pull/57532)
- [Rotating an Android phone](https://github.com/pingdotgg/t3code/issues/57469) could leave Nitro thinking it was still on screen after I switched apps. [Fix](https://github.com/pingdotgg/t3code/pull/57507)
- [Thread search](https://github.com/pingdotgg/t3code/issues/57416) missed older chats and ignored two-character queries. [Fix](https://github.com/pingdotgg/t3code/pull/57438)
- A [space in a file path](https://github.com/pingdotgg/t3code/issues/56731) took PR highlighting from zero extra file reads to six in my test. [Fix](https://github.com/pingdotgg/t3code/pull/56747)
- A [second approval request or question](https://github.com/pingdotgg/t3code/issues/55724) could arrive without a phone alert. [Fix](https://github.com/pingdotgg/t3code/pull/55735)

**Web**

- [Restoring a prompt in another tab](https://github.com/pingdotgg/t3code/issues/56725) could lose a screenshot that was still saving. [Fix](https://github.com/pingdotgg/t3code/pull/56800)
- [Copy as CSV](https://github.com/pingdotgg/t3code/issues/56724) collapsed repeated spaces inside code, making different values look identical. [Fix](https://github.com/pingdotgg/t3code/pull/56738)
- [Removing an environment](https://github.com/pingdotgg/t3code/issues/57382) left drafts and attachment data in the browser. [Fix](https://github.com/pingdotgg/t3code/pull/57394)
- A [PR review guide](https://github.com/pingdotgg/t3code/issues/56313) could look stuck because the app kept cancelling the request that would have shown the error. [Fix](https://github.com/pingdotgg/t3code/pull/56334)

**Server, Git and agents**

- [Thread recovery](https://github.com/pingdotgg/t3code/issues/56312) made 64 million comparisons to filter 32,000 history items in my test. [Fix](https://github.com/pingdotgg/t3code/pull/56326)
- A [commit signing failure](https://github.com/pingdotgg/t3code/issues/57381) during a stack rebase showed up as a merge conflict. [Fix](https://github.com/pingdotgg/t3code/pull/57402)
- [Rewinding past `/clear`](https://github.com/pingdotgg/t3code/issues/57379) could bring back the wrong Claude session. [Fix](https://github.com/pingdotgg/t3code/pull/57398)
- [Rolling back a task](https://github.com/pingdotgg/t3code/issues/57380) could warn me about repositories it had already restored. [Fix](https://github.com/pingdotgg/t3code/pull/57404)
- Switching from Battery Saver to Performance could leave [quota checks on a 15-minute timer](https://github.com/pingdotgg/t3code/issues/55726). [Fix](https://github.com/pingdotgg/t3code/pull/55738)
- One stray line of output could [interrupt every Codex thread sharing a process](https://github.com/pingdotgg/t3code/issues/52464). [Fix](https://github.com/pingdotgg/t3code/pull/52479)
- Codex could [stop streaming replies and drop repeated messages](https://github.com/pingdotgg/t3code/issues/52466). [Fix](https://github.com/pingdotgg/t3code/pull/52483)

</details>

### On my fork and upstream

On Dec 19–20 I ran verified performance passes across server, relay, terminal, desktop, GitHub and mobile code: **15 PRs** (`11` merged, `1` open, `3` closed to rotate PR slots with branches kept on [my fork](https://github.com/nomobuilds/t3-fork)) and **37 standalone reports** (`32` already merged, `3` with open PRs, `1` open, `1` closed not planned). Bars below use a log10 scale because speedups run from **1.69×** to **19,156×**.

![Dec 19–20 optimization pass in milliseconds, base to trial on a log10 bar scale. Dec 19–20 PRs: Branch prefixes (merged) 123.4 to 1.09, DMG chunk search (merged) 9.56 to 0.091, Split search (merged) 7.54 to 0.092, ACP shutdown (merged) 181.3 to 2.28, Workflow inbox (merged) 0.536 to 0.0074, Thread search idx (merged) 0.720 to 0.043, Checkpoint diff (merged) 19.96 to 1.44, Nitro WS outbox (merged) 20.41 to 1.47, RTF hidden skip (merged) 21.16 to 2.66, Niri KDL lexer 4.04 to 1.05, CSI sanitizer (merged) 7.72 to 2.09, OpenCode compact (merged) 100.5 to 59.53. Top Dec 19 reports: GitHub 304 cache (merged) 25.54 to 0.0013, Remote tasks (merged) 2.83 to 0.0012, Transfer scan (merged) 3.99 to 0.0020, CDP payload (merged) 1.65 to 0.0008, Nitro test filter 7.88 to 0.0050, ACP sessions idx (merged) 60.52 to 0.096, Live thought line (merged) 121.3 to 0.544, Ref cleanup CTE (merged) 127.5 to 0.661.](https://raw.githubusercontent.com/nomobuilds/nomobuilds/aeca8cb03a65c29c59717cab6d910a751d4046a5/t3-perf-dec19.svg)

<details>
<summary><strong>15 Dec 19–20 performance PRs · 11 merged, 1 open, 3 closed for slot rotation</strong></summary>

Small, single-problem patches verified with paired-median benchmarks and exact output equivalence on Apple silicon.

- [ACP process-tree shutdown](https://github.com/pingdotgg/t3code/pull/60132) · Memoize POSIX process depths and stop re-sorting on every signal iteration (**181.3 ms → 2.28 ms** across 300 processes). **Merged** (Nightly 6478)
- [Split search offsets](https://github.com/pingdotgg/t3code/pull/60192) · Build the grapheme offset table lazily once per `splitSearchText` call (**7.54 ms → 0.092 ms** on CJK, 81.6×). **Merged** (Nightly 6478)
- [Checkpoint file equality](https://github.com/pingdotgg/t3code/pull/60131) · Compare checkpoint file summaries directly instead of `Schema.toEquivalence` (**19.96 ms → 1.44 ms** on 1,000 files × 100 calls). **Merged** (Nightly 6491)
- [Auto feature branch prefixes](https://github.com/pingdotgg/t3code/pull/60374) · Use `O(1)` prefix lookups in `resolveAutoFeatureBranchName` (**123.4 ms → 1.09 ms** on 10,000 branches with 500 colliding prefixes, 112.73×). **Merged** (Nightly 6491)
- [DMG chunk binary search](https://github.com/pingdotgg/t3code/pull/60408) · Binary search overlapping chunks in `PartitionReader.read` (**9.56 ms → 0.091 ms** isolated, **13.80 ms → 3.54 ms** warm end-to-end on 5,000 chunks × 2,000 reads). **Merged** (Nightly 6491)
- [Workflow inbox traversal](https://github.com/pingdotgg/t3code/pull/60847) · Short-circuit `firstQuestion` with an early-return loop instead of `.map().find()` (**0.536 ms → 0.0074 ms** single-call, **7.58 ms → 0.061 ms** 20-call on 10 trees × 2,048 nodes). **Merged** (on `main`)
- [Thread search open ledger](https://github.com/pingdotgg/t3code/pull/60853) · Track per-thread `localOpenedAt` timestamps in the `WeakMap` cache instead of invalidating all threads (**0.720 ms → 0.043 ms** on 2,000 threads after 1 claim, 16.72×; maintainer Chromium check **1.13 ms → 0.04 ms**, 28×). **Merged** (on `main`)
- [Nitro WebSocket outbox](https://github.com/pingdotgg/t3code/pull/60854) · Replace `#outbox.shift()` with a head cursor and periodic compaction (**20.41 ms → 1.47 ms** on 20,000 queued outbound frames, 13.88×). **Merged** (on `main`)
- [CSI terminal history sanitizer](https://github.com/pingdotgg/t3code/pull/60879) · Gate CSI body extraction and closure allocation on strippable final bytes and coalesce kept runs (**7.72 ms → 2.09 ms** on 20 × 160 KiB SGR + OSC 133, 3.69×; **12.07 ms → 7.69 ms** on mixed queries). **Merged** (on `main`)
- [RTF hidden-run skip](https://github.com/pingdotgg/t3code/pull/60896) · Skip hidden RTF runs (`\pict`, `\fonttbl`, `\stylesheet`, `\v`, `\deleted`) in one sticky regex scan (**21.16 ms → 2.66 ms** unwrapped, 7.95×; **20.46 ms → 2.33 ms** wrapped, 8.78× on 4 MiB `\pict`). **Merged** (on `main`)
- [OpenCode compaction middleware](https://github.com/pingdotgg/t3code/pull/60887) · Skip JSON decode/re-encode in `fillCompactionRecents` when unchanged (**100.5 ms → 59.53 ms** on 20 × 2.89 MiB pages without compaction, 1.69×). **Merged** (on `main`)
- [Niri KDL offset lexer](https://github.com/pingdotgg/t3code/pull/60884) · Scan Niri `config.kdl` tokens by offset with `charCodeAt` and sticky `/y` regexes (**4.04 ms → 1.05 ms** on 109 KB config, 3.83×). Open
- [Usage transcript EOF](https://github.com/pingdotgg/t3code/pull/60133) · Skip EOF state decode when a transcript has no unfinished tail (**2.71 ms → 0.0007 ms** on 2,000 states). Closed on Dec 20 to free a PR slot (branch kept on fork)
- [Markdown clipboard `escapeProse`](https://github.com/pingdotgg/t3code/pull/60232) · Replace prefix regex slicing and linear formula scans (**48.00 ms → 1.43 ms** on underscore-prefixed Windows paths; **84.63 ms → 33.08 ms** on bracketed paths). Closed on Dec 20 to free a PR slot (branch kept on fork)
- [Bitbucket review threads](https://github.com/pingdotgg/t3code/pull/60431) · Memoize root comment lookups in `buildReviewThreads` (**8.72 ms → 1.29 ms** deep reversed, 6.75×; **7.88 ms → 1.16 ms** deep forward on 2,000 comments; includes `@juliusmarminge`’s `25c80958ba`). Closed on Dec 20 to free a PR slot (branch kept on fork)

</details>

<details>
<summary><strong>37 Dec 19 performance reports · 32 merged, 3 open PRs, 1 open, 1 not planned</strong></summary>

Filed on Dec 19 across Waves 1–4 against `main` (`ceac7e8b3d` → `3334902019`). Timings come from standalone paired-median benchmarks and EXPLAIN QUERY PLAN checks on macOS (Node v26 / SQLite 3.54.1) and exclude network and screen rendering.

**SQLite, server and relay**

- [Remote delegated tasks scan](https://github.com/pingdotgg/t3code/issues/60182) · `has_remote_tasks` and `getOpenRemoteDelegatedTasks` scan all `app_owned` subagents with `NULL` `child_thread_id` (**2.83 ms → 0.0012 ms** on 15,000 rows). [Merged #60226](https://github.com/pingdotgg/t3code/pull/60226)
- [Context-transfer cleanup scan](https://github.com/pingdotgg/t3code/issues/60136) · `purgeableThreads` scans all `context_transfers` for pending `merge_back` rows (**3.99 ms → 0.0020 ms** on 30,000 rows). [Merged #60161](https://github.com/pingdotgg/t3code/pull/60161)
- [Thread search CTE](https://github.com/pingdotgg/t3code/issues/60137) · `messageHitsQuery` materializes and JSON-parses all active threads before FTS5 `MATCH` (**2.47 ms → 0.019 ms** on 3,000 threads and 20,000 FTS rows). [Merged #60176](https://github.com/pingdotgg/t3code/pull/60176)
- [ACP registry session index](https://github.com/pingdotgg/t3code/issues/60322) · `AcpRegistrySessions.findOwner` omits `CASE WHEN json_valid(...)`, defeating Migration 164's covering index and running N+1 without `readOnly` (**60.52 ms → 0.096 ms** batched, **0.144 ms** indexed ×100). [Merged #60338](https://github.com/pingdotgg/t3code/pull/60338)
- [Checkpoint cleanup CTE](https://github.com/pingdotgg/t3code/issues/60324) · `cleanCheckpointRefs` re-runs an unmaterialized recursive CTE per deleted thread and scans threads per 50-scope batch (**127.48 ms → 0.661 ms**; batches **3.06 ms → 0.484 ms**). [Merged #60345](https://github.com/pingdotgg/t3code/pull/60345)
- [Relay FCM token cache](https://github.com/pingdotgg/t3code/issues/60138) · `fcmDeliveryQueue` rebuilds `FcmClient` per 1-second batch, defeating the 50-minute Google OAuth2 cache (**10.64 ms → 6.91 ms** local RSA-2048 signing across 20 batches, plus 19 fewer OAuth2 exchanges). [Closed #60250](https://github.com/pingdotgg/t3code/pull/60250)
- [Relay hook inbox scans](https://github.com/pingdotgg/t3code/issues/60139) · `HookInboxStore.hold` runs two full-table `SUM(length(body))` BLOB scans per webhook and TTL deletion scans unindexed `received_at` (**24.72 ms → 6.96 ms** on 800 × 32 KiB hooks). [Merged #60164](https://github.com/pingdotgg/t3code/pull/60164)
- [Relay source map decode](https://github.com/pingdotgg/t3code/issues/60186) · `decodeSourceMap` runs three passes with per-segment closures and `2**shift` math (**15.42 ms → 3.75 ms** on 200,000 segments). [Merged #60212](https://github.com/pingdotgg/t3code/pull/60212)
- [Task-cache queue draining](https://github.com/pingdotgg/t3code/issues/60195) · `drainTelemetry` re-reads and sorts the full queue directory on every send (**54.52 ms → 0.465 ms** for 100 sends across 1,500 files). [Merged #60233](https://github.com/pingdotgg/t3code/pull/60233)
- [MCP session registry cloning](https://github.com/pingdotgg/t3code/issues/60183) · `McpSessionRegistry` clones the entire `Map` on every `resolve` and `touch` (**4.89 ms → 0.057 ms** across 2,000 sessions × 100 updates). [Open #60207](https://github.com/pingdotgg/t3code/pull/60207)

**Adapters, GitHub, sync and desktop**

- [GitHub 304 raw JSON cache](https://github.com/pingdotgg/t3code/issues/60320) · `revalidatedRestRead` caches raw `actions/runs` JSON (**109 MB vs 66 KB** across 512 entries, **1,691.6×** bloat) and re-decodes on every HTTP 304 (**25.54 ms → 0.0013 ms** per 100 hits). [Merged #60343](https://github.com/pingdotgg/t3code/pull/60343)
- [ACP terminal retention](https://github.com/pingdotgg/t3code/issues/60140) · `agentTerminalsById` never evicts exited terminals, holding up to 1.28 MiB per terminal in server memory (source-verified). [Open #60276](https://github.com/pingdotgg/t3code/pull/60276)
- [Claude marketplace decode](https://github.com/pingdotgg/t3code/issues/60142) · `readMarketplaceEntry` eagerly Schema-decodes all entries on every enabled plugin lookup (**6.25 ms → 0.079 ms** on 500 entries × 100 lookups). [Merged #60162](https://github.com/pingdotgg/t3code/pull/60162)
- [Shell stream batching](https://github.com/pingdotgg/t3code/issues/60148) · A `cursor` heartbeat sharing a batch with `thread.patched` bypasses the O(1) active-thread fast path (**5.05 ms** and `0/199` hits vs **0.734 ms** and `199/199` hits on 2,000 threads). [Merged #60444](https://github.com/pingdotgg/t3code/pull/60444)
- [ACP v1 session decode](https://github.com/pingdotgg/t3code/issues/60149) · `decodeSessionUpdate` falls through 4 non-matching union branches on every v1 streaming chunk (**11.45 ms → 1.89 ms** on 10,000 frames). [Merged #60172](https://github.com/pingdotgg/t3code/pull/60172)
- [Usage day formatter](https://github.com/pingdotgg/t3code/issues/60153) · `makeUsageDayFormatter` runs up to 192 `Intl` calls per non-UTC day via 15-minute slots (**9.79 ms → 4.19 ms** across 50,000 records over 90 days, verified across 4 time zones). [Merged #60247](https://github.com/pingdotgg/t3code/pull/60247)
- [PR check deduplication](https://github.com/pingdotgg/t3code/issues/60198) · `dedupeChecks` re-parses repeated timestamps with `DateTime.make` and builds `JSON.stringify` keys (**1.30 ms → 0.323 ms** on 1,000 entries). [Merged #60238](https://github.com/pingdotgg/t3code/pull/60238)
- [Desktop CDP payload budget](https://github.com/pingdotgg/t3code/issues/60194) · `fitsPayloadBudget` regex-scans multi-MB base64 frames even when worst-case escaped size fits in budget (**1.65 ms → 0.0008 ms** on a 2.88 MB frame). [Merged #60228](https://github.com/pingdotgg/t3code/pull/60228)
- [Safari cookie overlap scan](https://github.com/pingdotgg/t3code/issues/60188) · `parseBinaryCookies` validates range overlaps quadratically per page (**1.02 ms** at 1,000 → **3.42 ms** at 2,000 cookies; **9.06 ms** at 4,000). [Merged #60217](https://github.com/pingdotgg/t3code/pull/60217)

**Terminal, client-runtime and shared**

- [Live thought streaming line](https://github.com/pingdotgg/t3code/issues/60323) · `liveThoughtLine` re-parses the full streaming reasoning text with `O(M·C)` `codeSpans.some` scans (**121.30 ms → 0.544 ms** across 400 deltas). [Merged #60375](https://github.com/pingdotgg/t3code/pull/60375)
- [OSC 52 chunk sanitization](https://github.com/pingdotgg/t3code/issues/60147) · `sanitizeTerminalHistoryChunk` scales super-quadratically on multi-chunk OSC 52 sequences (**1.10 ms** at 128 KiB → **9.55 ms** at 256 KiB). [Merged #60173](https://github.com/pingdotgg/t3code/pull/60173)
- [Styled terminal redraws](https://github.com/pingdotgg/t3code/issues/60150) · `normalizeTerminalOutput` scales quadratically on styled Unicode `\r` overwrites (**15.48 ms** at R=200 → **60.39 ms** at R=400). [Merged #60193](https://github.com/pingdotgg/t3code/pull/60193)
- [Terminal link glob scans](https://github.com/pingdotgg/t3code/issues/60151) · `openingEmphasisBefore` scans quadratically on lines with repeated `*` glob paths (**22.65 ms** at 1,000 → **84.69 ms** at 2,000). [Merged #60179](https://github.com/pingdotgg/t3code/pull/60179)
- [PNG signature scan](https://github.com/pingdotgg/t3code/issues/60184) · `extractPng` invokes nested `findIndex`/`every` callbacks per byte instead of `Uint8Array.prototype.indexOf` (**11.48 ms → 2.37 ms** on a 2 MiB prefix). [Merged #60205](https://github.com/pingdotgg/t3code/pull/60205)
- [Read-aloud position scan](https://github.com/pingdotgg/t3code/issues/60185) · `readAloudPosition` rescans the block prefix per word (`O(W·L·F)`, **4.24 ms** at 200 words → **17.93 ms** at 400). [Merged #60211](https://github.com/pingdotgg/t3code/pull/60211)
- [Native math regex backtrack](https://github.com/pingdotgg/t3code/issues/60187) · `mayHoldNativeMath` scales quadratically on repeated `$` tokens (**0.817 ms** at 400 → **3.26 ms** at 800 tokens). [Merged #60214](https://github.com/pingdotgg/t3code/pull/60214)

**Markdown, web and mobile**

- [Nitro `withoutTestFiles` cache](https://github.com/pingdotgg/t3code/issues/60321) · Unmemoized `withoutTestFiles()` defeats `WeakMap`, `rowsJson`, and highlighter caches on every render while hiding test files (**7.88 ms → 0.0050 ms** on 30,020 rows). [Open #60341](https://github.com/pingdotgg/t3code/pull/60341)
- [Mobile `markdownHtmlTags` scan](https://github.com/pingdotgg/t3code/issues/60325) · Scans `codeRanges` quadratically (`O(T·C)`), shifts arrays, and runs twice per phrasing HTML node (**7.79 ms → 0.550 ms** on 1,000 rows; **32.35 ms → 1.15 ms** on 2,000). [Merged #60359](https://github.com/pingdotgg/t3code/pull/60359)
- [Mobile `annotatePullRequestDiff`](https://github.com/pingdotgg/t3code/issues/60326) · Runs `JSON.stringify` twice per commented line and `flatMap`s every diff row (**18.25 ms → 2.01 ms** on 50,010 rows). [Merged #60337](https://github.com/pingdotgg/t3code/pull/60337)
- [Thread link AST fallback](https://github.com/pingdotgg/t3code/issues/60141) · `replaceThreadLinks` falls back to full `remark-parse` whenever markdown has both a list item and a fence (**51.91 ms → 0.509 ms** on 2,000 bullets). [Merged #60448](https://github.com/pingdotgg/t3code/pull/60448)
- [EPUB SVG attribute scan](https://github.com/pingdotgg/t3code/issues/60143) · `attributes()` runs linear `commonAttrs.includes` loops across 107 SVG attributes per node (**15.95 ms → 0.195 ms** on 10,000 `<path>` nodes in a standalone mirror). [Merged #60165](https://github.com/pingdotgg/t3code/pull/60165)
- [Plan fence check](https://github.com/pingdotgg/t3code/issues/60144) · `planCodeFenceOpenAfterLine` parses the full plan document even for early line cutoffs (**15.35 ms → 0.257 ms** on a 1,000-line plan at line 20). [Merged #60175](https://github.com/pingdotgg/t3code/pull/60175)
- [Nitro model-picker cache](https://github.com/pingdotgg/t3code/issues/60145) · `buildModelOptions` keys its cache on the selected model slug even for visible models (**12.48 ms → 0.230 ms** across 50 switches on a 600-model catalog). [Merged #60168](https://github.com/pingdotgg/t3code/pull/60168)
- [Markdown HAST splices](https://github.com/pingdotgg/t3code/issues/60146) · `wordsHast` mutates HAST child arrays with in-place `splice` inside forward loops (**3.04 ms → 0.308 ms** on 12,000 items in a standalone mirror). [Merged #60280](https://github.com/pingdotgg/t3code/pull/60280)
- [Word missing-glyph merge](https://github.com/pingdotgg/t3code/issues/60196) · `withWholeMissingGlyphs` copies accumulated `glyphs` arrays on every consecutive run (**1.43 ms → 0.013 ms** on 2,000 runs in a standalone mirror). [Merged #60251](https://github.com/pingdotgg/t3code/pull/60251)
- [Codex directive slicing](https://github.com/pingdotgg/t3code/issues/60197) · `replaceDirectives` slices and copies the full document per directive (**1.40 ms → 0.030 ms** on 800 directives in a ~90 KB doc in a standalone mirror). [Merged #60235](https://github.com/pingdotgg/t3code/pull/60235)
- [Mobile ZIP flatten crash](https://github.com/pingdotgg/t3code/issues/60189) · `flattenZipTree` throws on 130,000-file folders if called directly; closed as not planned because `boundedZip` caps `ARCHIVE_MAX_ENTRIES = 2048` before it runs.

</details>

<details>
<summary><strong>18 Linux PR reviews · Boat VM</strong></summary>

Checked out each branch on Ubuntu 24.04 x86_64 (8 vCPU, Node v24.22.1) in isolated Boat VMs, ran its test suite and posted review notes.

**Fix PRs for Dec 19 reports (12)**

- [#60341](https://github.com/pingdotgg/t3code/pull/60341) (`#60321`) · Memoized `withoutTestFiles` in Nitro PR screens — `pullRequests.test.ts` **10/10 passed** (1.58s) at `180b72c0f3`.
- [#60359](https://github.com/pingdotgg/t3code/pull/60359) (`#60325`) · Linear `markdownHtmlTags` & `TagReplacements` — `markdownDetails.test.ts` + `markdownDocument.test.ts` + `markdownHtml.test.ts` **47/47 passed** (2.21s) at `e20c83b8ae`. **Merged**

- [#60207](https://github.com/pingdotgg/t3code/pull/60207) (`#60183`) · In-place `McpSessionRegistry` Map — `McpSessionRegistry.test.ts` + `McpGateway.test.ts` **18/18 passed** (18.44s) at `a9317db2d3`.
- [#60250](https://github.com/pingdotgg/t3code/pull/60250) (`#60138`) · Shared relay runtime — `FcmClient.test.ts` + `deploymentConfig.test.ts` **4/4 passed** (2.13s) at `6511ea6967`; flagged `AccountDeletion` scope-capture risk. **Closed**
- [#60276](https://github.com/pingdotgg/t3code/pull/60276) (`#60140`) · Bounded exited ACP terminals — `runtimeModel.test.ts` + `adapter.test.ts` + `AcpAdapter.test.ts` **137/137 passed** (11.11s) at `3575fd0a5e`.
- [#60280](https://github.com/pingdotgg/t3code/pull/60280) (`#60146`) · Lazy `expandChildren` in `wordsHast` — `wordsHast.test.ts` **76/76 passed** (3.50s) at `0704696a8e`. **Merged**
- [#60162](https://github.com/pingdotgg/t3code/pull/60162) (`#60142`) · Claude marketplace decode — `ClaudeSkills.test.ts` **12/12 passed** (2.43s) at `2ba4ed0794`. **Merged**
- [#60164](https://github.com/pingdotgg/t3code/pull/60164) (`#60139`) · Relay hook inbox running totals — `HookInboxStore.test.ts` **5/5 passed** (607ms) at `3023d265df`. **Merged**
- [#60165](https://github.com/pingdotgg/t3code/pull/60165) (`#60143`) · EPUB SVG attribute fast skip — `filePreview.test.ts` + `FilePreviewPanel.test.ts` **289/289 passed** (2.90s) at `fae7bdf97e`. **Merged**
- [#60168](https://github.com/pingdotgg/t3code/pull/60168) (`#60145`) · Nitro visible-model cache key — `modelOptions.test.ts` **2/2 passed** (1.11s) at `6cd1ba5448`. **Merged**
- [#60172](https://github.com/pingdotgg/t3code/pull/60172) (`#60149`) · ACP narrowed session update decoding — `schema.test.ts` **4/4 passed** (787ms) at `073bd91532`. **Merged**
- [#60173](https://github.com/pingdotgg/t3code/pull/60173) (`#60147`) · Chunked `HeldString` terminal sanitizer — `Manager.test.ts` **81 passed | 1 skipped** (12.48s) at `4892d3d6f9`. **Merged**

**Other PRs (6)**

- [#60044](https://github.com/pingdotgg/t3code/pull/60044) · POSIX capped literal Git searches — `WorkspaceSearchIndex.test.ts` **18/18 passed** (2.07s) at `e9fe1a9abb`. **Closed**
- [#60113](https://github.com/pingdotgg/t3code/pull/60113) · DOS code pages in RTF attachment text — `DocumentText.test.ts` **14/14 passed** (3.59s) at `285dd6107a`. **Merged**
- [#60099](https://github.com/pingdotgg/t3code/pull/60099) · Deleted characters in command output — `terminalOutput.test.ts` **36/36 passed** (287ms) at `b6e24d9206`.
- [#60001](https://github.com/pingdotgg/t3code/pull/60001) · Stale GitHub checks waiting for retries — `gitHubPullRequestJson.test.ts` **28/28 passed** (378ms) at `1ea1f1b27f`.
- [#60026](https://github.com/pingdotgg/t3code/pull/60026) · Saved relay descriptor reuse on reconnect — `Authorization.story.ts` **12/12 passed** (2.60s) at `8dacc6bbea`.
- [#59979](https://github.com/pingdotgg/t3code/pull/59979) · Shared project reads in `PullRequestService` — `PullRequestService.test.ts` **76/76 passed** (12.06s) at `788a759c1e`.

Together with 2 earlier Dec 17 SQLite PR reviews ([#58323](https://github.com/pingdotgg/t3code/pull/58323) and [#58329](https://github.com/pingdotgg/t3code/pull/58329), both **Merged**), that brings my external T3 Code PR reviews to 20.

</details>

<details>
<summary><strong>OpenCode and five fork experiments</strong></summary>

OpenCode kept saving the full output of a command as it grew. I [sent an early patch](https://github.com/pingdotgg/t3code/pull/55712) and [tested the follow-up](https://github.com/pingdotgg/t3code/pull/55770#issuecomment-7738534340). Over three runs per version, the median fell from **2,175 SQLite rows to 12**. Both kept the same final 8,000 characters.

I closed these five fork staging PRs on Dec 19 after upstream fixed four of them (`#58299`, `#58303`, `#58305`, `#58308`) and closed `#58279` as not planned. The branches remain on [my fork](https://github.com/nomobuilds/t3-fork), and I count upstream fixes separately.

- [Queued edits](https://github.com/nomobuilds/t3-fork/pull/1) · Keep what I typed if a separate photo send fails while I’m editing a queued message. [Reproduction](https://github.com/pingdotgg/t3code/issues/58279)
- [Codex errors](https://github.com/nomobuilds/t3-fork/pull/2) · Read one run’s errors in order without sorting them again.
- [Fork attachments](https://github.com/nomobuilds/t3-fork/pull/3) · Skip tool outputs outside the range a fork can release.
- [Steering fallback](https://github.com/nomobuilds/t3-fork/pull/4) · Find the right run even if its attempt link is missing or stale.
- [Worktree recovery](https://github.com/nomobuilds/t3-fork/pull/5) · Keep stopped sessions out of the recovery scan.

</details>

<details>
<summary><strong>Other reports and earlier patches</strong></summary>

**Phone and relay**

- [Additional Claude accounts](https://github.com/pingdotgg/t3code/issues/57467) · I could add another account but couldn’t inspect or remove it from my phone. [Open #57490](https://github.com/pingdotgg/t3code/pull/57490)
- [iOS widgets](https://github.com/pingdotgg/t3code/issues/57414) · Dropping a bad URL shifted the list, so the next update could hit the wrong counter. [Open #57459](https://github.com/pingdotgg/t3code/pull/57459)
- [Busy threads](https://github.com/pingdotgg/t3code/issues/57413) · Five active threads could crowd a completion or failure alert out of the relay. [Open #57501](https://github.com/pingdotgg/t3code/pull/57501)
- [Permission changes](https://github.com/pingdotgg/t3code/issues/57412) · The mode on screen could differ from the one the next turn used. [Open #58460](https://github.com/pingdotgg/t3code/pull/58460)
- [iPhone alerts](https://github.com/pingdotgg/t3code/issues/52468) · I looked into what happens when a push or Live Activity update fails temporarily. [Open #54146](https://github.com/pingdotgg/t3code/pull/54146)
- [Loading older chats](https://github.com/pingdotgg/t3code/issues/57468) · A hidden list could keep asking for the same page.

**Server and compaction (open)**

- [Live MCP question lookup](https://github.com/pingdotgg/t3code/issues/58581) · Answering one live question decoded the thread’s entire run and attempt history. [Open #58608](https://github.com/pingdotgg/t3code/pull/58608)
- [Pre-compaction Claude usage](https://github.com/pingdotgg/t3code/issues/58617) · The idle timer could reuse old token counts after a completed Claude compaction with no new count. [Open #58637](https://github.com/pingdotgg/t3code/pull/58637)

**Earlier experiments**

- [Codex events](https://github.com/pingdotgg/t3code/issues/52463) · A change in the shape of a completion or error event could leave a turn stuck.
- [Project settings](https://github.com/pingdotgg/t3code/pull/56265) · I enabled an MCP server for one project. Tools still said “Turned off”. My patch showed the setting for that project.
- [Antigravity search](https://github.com/pingdotgg/t3code/pull/55835) · Searching by command gave me `/bro`. Searching by plugin gave me `$bro`. My patch kept `/bro` either way.
- [Mobile Voice](https://github.com/nomobuilds/t3-fork/commit/8e546b2ef337d1ccdf7d31bc7d51bda2f94e0578) · The app checked every second and cancelled each 1.5-second request. I let the first one finish. In [my test](https://github.com/pingdotgg/t3code/issues/56316#issuecomment-7725448862), the screen went from “Tap to cancel” to “Ready”.

</details>

## [Akshar](https://github.com/Rajsitaula/akshar)

Akshar is an open-source, offline, privacy-first Nepali keyboard and language engine.

- **[Benchmark deltas in PR summaries](https://github.com/Rajsitaula/akshar/pull/45)** (**Merged** Dec 20, closes [#29](https://github.com/Rajsitaula/akshar/issues/29)) · Compares accuracy, false autocorrection and latency against the [pinned 215-item seed run](https://github.com/Rajsitaula/akshar/actions/runs/50515153804) in GitHub Actions summaries while keeping all 9 existing thresholds (including the 5 ms p95 Romanized-word ceiling) and writing `changes.md` alongside `report.json` even on failures. Verified locally (215 seed items, 138 JVM tests, 27 Python benchmark tests, 28 wiki tests and 43 generated files) and on fork CI ([passed on `6bcd6bff`](https://github.com/nomobuilds/akshar/actions/runs/50595410624), reproducing `changes.md` byte for byte).

## [Freefall](https://github.com/walidboulanouar/freefall)

If I tell an agent to click a button on my Mac and there’s no exact match, I want it to be able to leave the screen alone.

- **[Validate task IDs before lookup](https://github.com/walidboulanouar/freefall/pull/2407)** (open, closes [#2406](https://github.com/walidboulanouar/freefall/issues/2406)) · Rejects fractional, signed, whitespace and out-of-range task IDs before session lookup or SQLite queries so invalid IDs can’t truncate onto another task or trigger overflow errors. Verified with 31 new regression cases (28 failing before, 64/64 targeted tests passing after) and 5,252 passed Python tests (89.63% coverage).

<details>
<summary><strong>Three closed patches for Freefall</strong></summary>

I checked each branch against the same v0.3.0 baseline for [the typing work](https://github.com/walidboulanouar/freefall/issues/1673). These are independent mypy counts for the macOS and Linux targets. I closed all three on Dec 19 after >48 hours without review to reduce overlap with broader typing PRs; the branches stay on [my fork](https://github.com/nomobuilds/freefall), and [the Windows path issue](https://github.com/walidboulanouar/freefall/issues/1713) was completed.

- [Live sessions and benchmarks](https://github.com/walidboulanouar/freefall/pull/1683) · **134 → 98 errors**. I tested both paths when the chooser can’t find an exact match and what happens when there’s no provider connection.
- [Platform adapters and the CLI](https://github.com/walidboulanouar/freefall/pull/1690) · **134 → 96**. I traced how the CLI closes audio streams and handles optional platform imports.
- [Command parsing and dispatch](https://github.com/walidboulanouar/freefall/pull/1691) · **134 → 102**. I kept coordinates, labels and task verbs distinct and added a test that preserves both backslashes in a [Windows path](https://github.com/walidboulanouar/freefall/issues/1713).

</details>

---

My contribution graph includes work mirrored from GitLab.
