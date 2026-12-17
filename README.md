# ![Anand Shah · Kathmandu, Nepal](kathmandu.svg)

I’m building tools to run coding agents across devices. I want to start work on my Mac and pick it up on my phone without explaining the project twice.

[Follow on X](https://x.com/Shahanandnp) · [LinkedIn](https://www.linkedin.com/in/shahanandnp/)

## I’ve started contributing to [Freefall](https://github.com/walidboulanouar/freefall)

I can tell Freefall what to click on my Mac. My [first PR](https://github.com/walidboulanouar/freefall/pull/1683) clears 36 type errors across Live sessions and the benchmark. I added tests for two cases I care about. When there’s no exact match, the chooser can pick a control or leave everything alone. When there’s no connection, the app reports a provider error. The PR is still a draft.

## My work on [T3 Code](https://github.com/pingdotgg/t3code)

I’ve had [ten fixes merged](https://github.com/pingdotgg/t3code/pulls?q=is%3Apr+author%3Anomobuilds+is%3Amerged), seven of them on mobile. Nine are credited across four nightly releases.

My tenth fix was for [a photo that came back after Cancel](https://github.com/pingdotgg/t3code/pull/58204). Canceling an edit while the phone was copying a photo could leave it attached the next time I opened the queued message. Now the app drops the late copy. [iPhone demo](https://github.com/pingdotgg/t3code/pull/58204#issuecomment-7796191200)

### Release credits

**[December 16 · Nightly 6345](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261216.6345)**

- [Queued messages](https://github.com/pingdotgg/t3code/pull/57826) · I hit Save on one message and opened the next. When the photo finished uploading, my edit landed on the wrong message. Now the second message keeps its own text and attachments. [iPhone demo](https://github.com/pingdotgg/t3code/pull/57826#issuecomment-7786568111)
- [Unsent PR reviews](https://github.com/pingdotgg/t3code/pull/57819) · I simulated a failed read. Saving a second review wiped my first one, right down to the line comments. Now the app retries when I reopen the review. [Android demo](https://github.com/pingdotgg/t3code/pull/57819#issuecomment-7787514675)

**[December 16 · Nightly 6339](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261216.6339)**

- [Back to the same issue on iPad](https://github.com/pingdotgg/t3code/pull/57473) · Switching to Chats and back used to leave me at “Select an issue.” Now the issue I was reading stays open in split view. [iPad demo](https://github.com/pingdotgg/t3code/pull/57473#issuecomment-7784829041)
- [Two links in a row](https://github.com/pingdotgg/t3code/pull/57607) · I shared a second link while I was still picking a thread for the first. The second link disappeared. Now I can accept or skip each one. [Android demo](https://github.com/pingdotgg/t3code/pull/57607#issuecomment-7779176973)

**[December 16 · Nightly 6329](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261216.6329)**

- [The same link twice](https://github.com/pingdotgg/t3code/pull/57548) · If I dismissed the picker, the app ignored that link the next time. Now I can try again or share the same link with two different threads. [iOS demo](https://github.com/pingdotgg/t3code/pull/57548#issuecomment-7776636429)
- [Offline chats](https://github.com/pingdotgg/t3code/pull/57474) · I queued a chat offline and simulated a failed read on restart. Sending a second chat erased the first. The mobile app now retries the read and keeps both.
- [Agent status](https://github.com/pingdotgg/t3code/pull/57476) · A finished run could still say “Working” if the server restarted while the relay was down. The server now sends the result when it reconnects.

**[December 14 · Nightly 6214](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261214.6214)** · My first two fixes landed together. The team listed me under **New Contributors**.

- Hitting [Stop](https://github.com/pingdotgg/t3code/pull/55508) during startup now releases browser focus.
- [OpenCode forms](https://github.com/pingdotgg/t3code/pull/55518) that ask for two choices wait for both.

### Mobile patches up for review

- [Share to the right machine](https://github.com/pingdotgg/t3code/pull/58275) · With two machines paired, New Chat showed the connected one, but the link I shared went into the offline machine’s draft. My patch keeps the link with the machine on screen.
- [Keep my settings](https://github.com/pingdotgg/t3code/pull/58208) · I changed the font size after a failed startup read. That reset my theme, language and hidden tabs. My patch reads the file again before saving.
- [Protect drafts in other threads](https://github.com/pingdotgg/t3code/pull/57547) · If the app can’t load my saved drafts, typing in one thread shouldn’t wipe the others.

I’ve also got a [fix up for review on my fork](https://github.com/nomobuilds/t3-fork/pull/1). In my test, I started editing a queued message while a photo was uploading. When the first send failed, Save picked up the wrong text. Now it keeps the words I typed in the edit.

### One command, 2,175 rows

T3 Code kept saving the entire output of an OpenCode command as it grew. I [sent a patch](https://github.com/pingdotgg/t3code/pull/55712) and [tested the follow-up](https://github.com/pingdotgg/t3code/pull/55770#issuecomment-7738534340). Across three runs per version, the median dropped from **2,175 SQLite rows to 12**. Both versions kept the same last 8,000 characters.

<details>
<summary>17 bugs I reported that other contributors fixed</summary>

**Mobile**

- Editing a [queued message](https://github.com/pingdotgg/t3code/issues/57415) could replace my unsent draft and send its attachments with the wrong message. [Fix](https://github.com/pingdotgg/t3code/pull/57532)
- [Rotating an Android phone](https://github.com/pingdotgg/t3code/issues/57469) could leave Nitro thinking it was still on screen after I switched apps.
- [Thread search](https://github.com/pingdotgg/t3code/issues/57416) missed older chats and ignored two-character queries.
- A [space in a file path](https://github.com/pingdotgg/t3code/issues/56731) took PR highlighting from zero extra file reads to six in my test.
- A [second approval request or question](https://github.com/pingdotgg/t3code/issues/55724) could arrive without a phone alert.

**Web**

- [Restoring a prompt in another tab](https://github.com/pingdotgg/t3code/issues/56725) could lose a screenshot that was still saving.
- [Copy as CSV](https://github.com/pingdotgg/t3code/issues/56724) collapsed repeated spaces inside code, making different values look identical.
- [Removing an environment](https://github.com/pingdotgg/t3code/issues/57382) left drafts and attachment data in the browser.
- A [PR review guide](https://github.com/pingdotgg/t3code/issues/56313) could look stuck because the app kept cancelling the request that would have shown the error.

**Server, Git and agents**

- A [SQLite migration](https://github.com/pingdotgg/t3code/issues/58215) reread large tool results it had already marked for display. In one test on 240,000 synthetic rows, [skipping them](https://github.com/pingdotgg/t3code/pull/58234) cut the median update time from 1,333 ms to 684 ms. The same 300 rows changed.
- [Thread recovery](https://github.com/pingdotgg/t3code/issues/56312) made 64 million comparisons to filter 32,000 history items in my test.
- A [commit signing failure](https://github.com/pingdotgg/t3code/issues/57381) during a stack rebase showed up as a merge conflict.
- [Rewinding past `/clear`](https://github.com/pingdotgg/t3code/issues/57379) could bring back the wrong Claude session.
- [Rolling back a task](https://github.com/pingdotgg/t3code/issues/57380) could warn me about repositories it had already restored.
- Switching from Battery Saver to Performance could leave [quota checks on a 15-minute timer](https://github.com/pingdotgg/t3code/issues/55726).
- One stray line of output could [interrupt every Codex thread sharing a process](https://github.com/pingdotgg/t3code/issues/52464).
- Codex could [stop streaming replies and drop repeated messages](https://github.com/pingdotgg/t3code/issues/52466).

</details>

<details>
<summary>Earlier patches and experiments on my fork</summary>

- [Project settings](https://github.com/pingdotgg/t3code/pull/56265) · I enabled an MCP server for one project. Tools still said “Turned off”. My patch showed the setting for that project.
- [Antigravity search](https://github.com/pingdotgg/t3code/pull/55835) · Searching by command gave me `/bro`. Searching by plugin gave me `$bro`. My patch kept `/bro` either way.
- [Mobile Voice](https://github.com/nomobuilds/t3-fork/commit/8e546b2ef337d1ccdf7d31bc7d51bda2f94e0578) · The app checked every second and cancelled each 1.5-second request. I let the first one finish. In [my test](https://github.com/pingdotgg/t3code/issues/56316#issuecomment-7725448862), the screen went from “Tap to cancel” to “Ready”.

</details>

---

See what my team builds at [nomor.tech](https://nomor.tech/).

My contribution graph includes work mirrored from GitLab.
