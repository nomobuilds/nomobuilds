# Anand Shah

I run [Nomor Technology](https://nomor.tech/) in Kathmandu, Nepal. We build and maintain [web and mobile apps](https://nomor.tech/work/).

We shipped the [Kathmandu Fashion Week website](https://nomor.tech/work/kathmandu-fashion-week/) in under a week. Models and designers apply there, and the organisers manage each edition in one place.

I’m building tools to run several coding agents on one project. I want to start work on my Mac and pick it up on my phone without explaining the project twice.

## My work on [T3 Code](https://github.com/pingdotgg/t3code)

### Merged

- [Preview focus](https://github.com/pingdotgg/t3code/pull/55508). Hitting Stop as a turn started could leave the agent holding browser focus. Stop now releases it.
- [OpenCode forms](https://github.com/pingdotgg/t3code/pull/55518). A form could ask for two choices, accept one and fail the whole turn. Submit now waits for both.

### In review

- [Command output](https://github.com/pingdotgg/t3code/pull/55712). In my test, one command produced 2,187 SQLite rows. My patch saved 3 rows and replayed all 8,740 characters.
- [MCP settings](https://github.com/pingdotgg/t3code/pull/56265). The agent could use a server I’d enabled for one project. Tools still said “Turned off”. My patch shows the project’s setting.
- [Antigravity search](https://github.com/pingdotgg/t3code/pull/55835). Searching by command gave me `/bro`. Searching by plugin gave me `$bro`. My patch keeps `/bro` either way.

### Bugs I reported and the team fixed

- A [second approval request or question](https://github.com/pingdotgg/t3code/issues/55724) could arrive without a phone alert.
- Switching from Battery Saver to Performance could leave [quota checks on a 15-minute timer](https://github.com/pingdotgg/t3code/issues/55726).
- One stray line of output could [interrupt every Codex thread sharing a process](https://github.com/pingdotgg/t3code/issues/52464).
- Codex could [stop streaming replies and drop repeated messages](https://github.com/pingdotgg/t3code/issues/52466).

Most of my client work is private. My contribution graph includes work mirrored from GitLab.

[Work with Nomor](https://nomor.tech/contact/) · [X](https://x.com/Shahanandnp)
