# Anand Shah

I run [Nomor Technology](https://nomor.tech/) in Kathmandu, Nepal. We build and maintain [web and mobile apps](https://nomor.tech/work/).

We shipped the [Kathmandu Fashion Week website](https://nomor.tech/work/kathmandu-fashion-week/) in under a week. Models and designers apply there, and the organisers manage each edition in one place.

I’m building tools for working with multiple coding agents on one project. I want to start a task on my Mac, check it from my phone and pick up where I left off without explaining the project twice.

## What I fixed in [T3 Code](https://github.com/pingdotgg/t3code)

- [Preview kept browser focus after Stop](https://github.com/pingdotgg/t3code/pull/55508). Stopping a turn during startup left a listener running. I fixed it so Stop closes that listener before the next turn starts.
- [OpenCode forms](https://github.com/pingdotgg/t3code/pull/55518). T3 let me submit one choice when OpenCode needed two. That failed the whole turn. Submit now waits for both.

The team also fixed two Codex bugs I reported. [One stray line could interrupt every thread sharing a process](https://github.com/pingdotgg/t3code/issues/52464). [Replies could stop streaming and repeated messages could disappear](https://github.com/pingdotgg/t3code/issues/52466).

Most of my client work is private. My contribution graph includes work mirrored from GitLab.

[Work with Nomor](https://nomor.tech/contact/) · [X](https://x.com/Shahanandnp)
