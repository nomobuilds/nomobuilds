# ![Anand Shah · Kathmandu, Nepal](kathmandu.svg)

I run [Nomor Technology](https://nomor.tech/). We build and maintain [web and mobile apps](https://nomor.tech/work/) in Nepal.

I’m building tools to run coding agents across devices. I want to start work on my Mac and pick it up on my phone without explaining the project twice.

**[Work with us](https://nomor.tech/contact/)** · [Follow on X](https://x.com/Shahanandnp) · [LinkedIn](https://www.linkedin.com/in/shahanandnp/)

## What I’ve shipped

**[Kathmandu Fashion Week](https://nomor.tech/work/kathmandu-fashion-week/)**<br>
We built the site where models and designers apply. The organisers use it to manage each edition.

**[T3 Code](https://github.com/pingdotgg/t3code)**<br>
My first two fixes shipped in the [December 14 nightly](https://github.com/pingdotgg/t3code/releases/tag/v0.1.17-nightly.20261214.6214).

- I fixed a bug that left the agent [holding browser focus](https://github.com/pingdotgg/t3code/pull/55508) if I hit Stop during startup.
- An [OpenCode form](https://github.com/pingdotgg/t3code/pull/55518) that asks for two choices now waits for both. It used to accept one and fail the whole turn.

## What I’m testing

One command in OpenCode wrote thousands of copies of its growing output to SQLite. I [sent a patch](https://github.com/pingdotgg/t3code/pull/55712) and [tested the follow-up](https://github.com/pingdotgg/t3code/pull/55770#issuecomment-7738534340). Across three runs on each version, the median dropped from **2,175 rows to 12**. Both kept the same last 8,000 characters.

<details>
<summary>More patches in review and on my fork</summary>

- [Project settings](https://github.com/pingdotgg/t3code/pull/56265) · I enabled an MCP server for one project. Tools still said “Turned off”. My patch shows the setting for that project.
- [Antigravity search](https://github.com/pingdotgg/t3code/pull/55835) · Searching by command gave me `/bro`. Searching by plugin gave me `$bro`. My patch keeps `/bro` either way.
- [Mobile Voice on my fork](https://github.com/nomobuilds/t3-fork/commit/8e546b2ef337d1ccdf7d31bc7d51bda2f94e0578) · The app checked every second and cancelled each 1.5-second request. I let the first one finish. In [my test](https://github.com/pingdotgg/t3code/issues/56316#issuecomment-7725448862), the screen went from “Tap to cancel” to “Ready”.

</details>

<details>
<summary>Bugs I reported that the T3 Code team fixed</summary>

- [Thread recovery](https://github.com/pingdotgg/t3code/issues/56312) made 64 million comparisons to filter 32,000 history items in my test.
- A [PR review guide](https://github.com/pingdotgg/t3code/issues/56313) could look stuck because the app kept cancelling the request that would have shown the error.
- A [second approval request or question](https://github.com/pingdotgg/t3code/issues/55724) could arrive without a phone alert.
- Switching from Battery Saver to Performance could leave [quota checks on a 15-minute timer](https://github.com/pingdotgg/t3code/issues/55726).
- One stray line of output could [interrupt every Codex thread sharing a process](https://github.com/pingdotgg/t3code/issues/52464).
- Codex could [stop streaming replies and drop repeated messages](https://github.com/pingdotgg/t3code/issues/52466).

</details>

---

Most of my client work is private. My contribution graph includes work mirrored from GitLab.
