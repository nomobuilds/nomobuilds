# Anand Shah

I run [Nomor Technology](https://nomor.tech/) in Kathmandu, Nepal. We build and maintain [web and mobile apps](https://nomor.tech/work/).

We shipped the [Kathmandu Fashion Week website](https://nomor.tech/work/kathmandu-fashion-week/) in under a week. Models and designers apply there, and the organisers manage each edition in one place.

I’m building tools for working with multiple coding agents on one project. I want to start a task on my Mac, check it from my phone and pick up where I left off without explaining the project twice.

## My work on [T3 Code](https://github.com/pingdotgg/t3code)

The team merged two of my fixes.

- [Preview focus after Stop](https://github.com/pingdotgg/t3code/pull/55508). If I hit Stop while a turn was starting, the agent could keep browser focus even after the next turn ended. Stop now closes the listener.
- [OpenCode forms](https://github.com/pingdotgg/t3code/pull/55518). A form could ask for two choices, accept one and fail the whole turn. Submit now waits for both.

They also fixed four bugs I reported.

- A [second approval request or question](https://github.com/pingdotgg/t3code/issues/55724) could arrive without a phone alert.
- Switching from Battery Saver to Performance could leave [quota checks on a 15-minute timer](https://github.com/pingdotgg/t3code/issues/55726).
- One stray line of output could [interrupt every Codex thread sharing a process](https://github.com/pingdotgg/t3code/issues/52464).
- Codex could [stop streaming replies and drop repeated messages](https://github.com/pingdotgg/t3code/issues/52466).

Most of my client work is private. My contribution graph includes work mirrored from GitLab.

[Work with Nomor](https://nomor.tech/contact/) · [X](https://x.com/Shahanandnp)
