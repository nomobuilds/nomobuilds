# ![Anand Shah · Kathmandu, Nepal](kathmandu.svg)

I’m Anand, an engineer, systems architect and founder of [Nomor Technology](https://nomor.tech/) in Kathmandu. I build tools for coding agents. I want to start work on my Mac, pick it up on my phone and keep going without explaining the project twice.

[Follow on X](https://x.com/Shahanandnp) · [LinkedIn](https://www.linkedin.com/in/shahanandnp/) · [Nomor](https://nomor.tech/)

## [T3 Code](https://github.com/pingdotgg/t3code)

![10 merged PRs · 5 nightly release credits · 34 other reports fixed by contributors](t3-results.svg)

Seven of [my 10 merged fixes](https://github.com/pingdotgg/t3code/pulls?q=is%3Apr+author%3Anomobuilds+is%3Amerged) are on mobile. As of [Dec 17, 2026](https://github.com/pingdotgg/t3code/commit/2bb955a9f137a7c5bb2783cfdb2fc8e720ffe404), other contributors had fixed 34 of the [58 bugs I reported](https://github.com/pingdotgg/t3code/issues?q=is%3Aissue+author%3Anomobuilds).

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
<summary><strong>5 reports</strong> · 5 PRs · 1 merged</summary>

Each report includes a small example you can run. The chart shows my experiments. The PRs show what the T3 team changed.

- **[Child checks](https://github.com/pingdotgg/t3code/issues/58465)** · Doubling the number of children quadrupled the work because each wait checked every sibling. Matching on both parent and wait cut the work from 5.25 million SQLite instructions to 11,271. [Open #58485](https://github.com/pingdotgg/t3code/pull/58485)
- **[Older chats](https://github.com/pingdotgg/t3code/issues/58466)** · The server parsed a whole project to return 25 chats. Julius indexed the fields used by the project filter. [Open #58487](https://github.com/pingdotgg/t3code/pull/58487)
- **[MCP notes](https://github.com/pingdotgg/t3code/issues/58467)** · One app note made every send search 5,000 runs for a `/clear` that never happened. Indexing only the resets cut the lookup to 0.36 ms. [Open #58483](https://github.com/pingdotgg/t3code/pull/58483)
- **[Fork checks](https://github.com/pingdotgg/t3code/issues/58468)** · An archived fork still needed a deleted chat. Starting from fork sources kept 10,000 unrelated chats out of the search. The query alone took 5.51 ms. An index brought it to 0.39 ms. [Open #58492](https://github.com/pingdotgg/t3code/pull/58492)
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

### Mobile, web and server

<details>
<summary><strong>My 10 fixes · demos and release credits</strong></summary>

The team recorded each fix before and after. The first link is my report when I filed one, followed by the merged PR and the demo.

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
<summary><strong>Three mobile patches · two iPhone tests</strong></summary>

- [Keep drafts in other threads](https://github.com/pingdotgg/t3code/pull/57547) · When a read failed, typing in one chat could wipe another. On an iPhone simulator I checked that the saved draft kept its text and thread mention. [Report](https://github.com/pingdotgg/t3code/issues/57544) · [Before and after](https://github.com/pingdotgg/t3code/pull/57547#issuecomment-7800996761)
- [Keep my settings](https://github.com/pingdotgg/t3code/pull/58208) · After a failed startup read, I changed the text size. My patch kept my theme, language, queue setting and hidden tab. [Report](https://github.com/pingdotgg/t3code/issues/58205) · [Before and after](https://github.com/pingdotgg/t3code/pull/58208#issuecomment-7800867594)
- [Share to the right machine](https://github.com/pingdotgg/t3code/pull/58275) · New Chat showed the connected machine while the link went into the offline machine’s draft. My patch keeps the link with the machine on screen. [Report](https://github.com/pingdotgg/t3code/issues/58270)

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

<details>
<summary><strong>OpenCode and five fork experiments</strong></summary>

OpenCode kept saving the full output of a command as it grew. I [sent an early patch](https://github.com/pingdotgg/t3code/pull/55712) and [tested the follow-up](https://github.com/pingdotgg/t3code/pull/55770#issuecomment-7738534340). Over three runs per version, the median fell from **2,175 SQLite rows to 12**. Both kept the same final 8,000 characters.

I keep these experiments on [my fork](https://github.com/nomobuilds/t3-fork). I count the upstream fixes separately.

- [Queued edits](https://github.com/nomobuilds/t3-fork/pull/1) · Keep what I typed if a separate photo send fails while I’m editing a queued message. [Reproduction](https://github.com/pingdotgg/t3code/issues/58279)
- [Codex errors](https://github.com/nomobuilds/t3-fork/pull/2) · Read one run’s errors in order without sorting them again.
- [Fork attachments](https://github.com/nomobuilds/t3-fork/pull/3) · Skip tool outputs outside the range a fork can release.
- [Steering fallback](https://github.com/nomobuilds/t3-fork/pull/4) · Find the right run even if its attempt link is missing or stale.
- [Worktree recovery](https://github.com/nomobuilds/t3-fork/pull/5) · Keep stopped sessions out of the recovery scan.

</details>

<details>
<summary><strong>Other reports and earlier patches</strong></summary>

**Phone and relay**

- [Additional Claude accounts](https://github.com/pingdotgg/t3code/issues/57467) · I could add another account but couldn’t inspect or remove it from my phone.
- [iOS widgets](https://github.com/pingdotgg/t3code/issues/57414) · Dropping a bad URL shifted the list, so the next update could hit the wrong counter.
- [Busy threads](https://github.com/pingdotgg/t3code/issues/57413) · Five active threads could crowd a completion or failure alert out of the relay.
- [Permission changes](https://github.com/pingdotgg/t3code/issues/57412) · The mode on screen could differ from the one the next turn used.
- [iPhone alerts](https://github.com/pingdotgg/t3code/issues/52468) · I looked into what happens when a push or Live Activity update fails temporarily.
- [Loading older chats](https://github.com/pingdotgg/t3code/issues/57468) · A hidden list could keep asking for the same page.

**Earlier experiments**

- [Codex events](https://github.com/pingdotgg/t3code/issues/52463) · A change in the shape of a completion or error event could leave a turn stuck.
- [Project settings](https://github.com/pingdotgg/t3code/pull/56265) · I enabled an MCP server for one project. Tools still said “Turned off”. My patch showed the setting for that project.
- [Antigravity search](https://github.com/pingdotgg/t3code/pull/55835) · Searching by command gave me `/bro`. Searching by plugin gave me `$bro`. My patch kept `/bro` either way.
- [Mobile Voice](https://github.com/nomobuilds/t3-fork/commit/8e546b2ef337d1ccdf7d31bc7d51bda2f94e0578) · The app checked every second and cancelled each 1.5-second request. I let the first one finish. In [my test](https://github.com/pingdotgg/t3code/issues/56316#issuecomment-7725448862), the screen went from “Tap to cancel” to “Ready”.

</details>

## [Freefall](https://github.com/walidboulanouar/freefall)

If I tell an agent to click a button on my Mac and there’s no exact match, I want it to be able to leave the screen alone. That’s one of the cases I tested in [my first patch](https://github.com/walidboulanouar/freefall/pull/1683).

<details>
<summary><strong>Three patches for Freefall</strong></summary>

I checked each branch against the same v0.3.0 baseline for [the typing work](https://github.com/walidboulanouar/freefall/issues/1673). These are independent mypy counts for the macOS and Linux targets.

- [Live sessions and benchmarks](https://github.com/walidboulanouar/freefall/pull/1683) · **134 → 98 errors**. I tested both paths when the chooser can’t find an exact match and what happens when there’s no provider connection.
- [Platform adapters and the CLI](https://github.com/walidboulanouar/freefall/pull/1690) · **134 → 96**. I traced how the CLI closes audio streams and handles optional platform imports.
- [Command parsing and dispatch](https://github.com/walidboulanouar/freefall/pull/1691) · **134 → 102**. I kept coordinates, labels and task verbs distinct and added a test that preserves both backslashes in a [Windows path](https://github.com/walidboulanouar/freefall/issues/1713).

</details>

---

My contribution graph includes work mirrored from GitLab.
