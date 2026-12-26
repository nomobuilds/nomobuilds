# ![Anand Shah · Kathmandu, Nepal](kathmandu.svg)

<img align="right" src="mascot.png" width="104" alt="Anand Shah portrait" />

I’m Anand Shah, an engineer, systems architect and founder of [Nomor Technology](https://nomor.tech/) in Kathmandu, Nepal. I build web and mobile apps, internal tools and workflows for coding agents.

[X](https://x.com/Shahanandnp) · [LinkedIn](https://www.linkedin.com/in/shahanandnp/) · [Nomor Technology](https://nomor.tech/) · [Company GitHub](https://github.com/Nomor-Technology-Nomor-LLC)

<br clear="right" />

## Open source

### [Flutter](https://github.com/flutter/flutter)

After a WebAssembly build failed, Flutter’s test runner still [waited three minutes for Chrome](https://github.com/flutter/flutter/issues/199091). I [proposed checking the compiler’s exit code](https://github.com/flutter/flutter/pull/199092) before starting the browser tests. I also reported [stale accessibility data on the web](https://github.com/flutter/flutter/issues/199086) and a [documentation check that skipped every code sample](https://github.com/flutter/website/issues/14256) when the checkout was inside a hidden folder.

### [Freefall](https://github.com/walidboulanouar/freefall)

In a local test of this macOS voice agent, [asking to finish task `12345.75` marked task `12345` as done](https://github.com/walidboulanouar/freefall/issues/2406). I proposed [validating IDs before changing a task](https://github.com/walidboulanouar/freefall/pull/2407) and [tightening type checks in the command parser](https://github.com/walidboulanouar/freefall/pull/1691).

### [Akshar (अक्षर)](https://github.com/Rajsitaula/akshar)

This Nepali keyboard used to sort next-word suggestions twice. I changed it to [sort once](https://github.com/Rajsitaula/akshar/pull/48), after weighing the phrase and words learned on the device. I also added [benchmark comparisons to pull request summaries](https://github.com/Rajsitaula/akshar/pull/45) so reviewers can spot a drop in accuracy even when the tests pass.

### [T3 Code](https://github.com/pingdotgg/t3code)

My fixes keep [screenshots in the right draft](https://github.com/pingdotgg/t3code/pull/64616) when you switch threads, [protect offline chats](https://github.com/pingdotgg/t3code/pull/57474) after a failed storage read, and [deliver a shared reply](https://github.com/pingdotgg/t3code/pull/64606) when one of the waiting tasks stops. I also [sped up the branch picker](https://github.com/pingdotgg/t3code/pull/60919) for repositories with many branches.

I [measured how long SQLite took](https://github.com/pingdotgg/t3code/issues/58465) to check whether any of 1,024 child workflows had finished. In my synthetic test, a wider index cut the median time from **91 ms to 0.72 ms**. The [T3 Code team merged the index change](https://github.com/pingdotgg/t3code/pull/58485).

<details>
<summary><strong>Contribution history by repository</strong></summary>

Public upstream contributions through **26 December 2026**. [See what’s open now](https://github.com/search?q=is%3Apr+is%3Apublic+is%3Aopen+author%3Anomobuilds+-user%3Anomobuilds&type=pullrequests).

| Repository | Issues filed | PRs opened | PRs merged |
| :--- | ---: | ---: | ---: |
| [Flutter SDK](https://github.com/flutter/flutter) | [8](https://github.com/flutter/flutter/issues?q=is%3Aissue+author%3Anomobuilds+created%3A%3C%3D2026-12-26) | [10](https://github.com/flutter/flutter/pulls?q=is%3Apr+author%3Anomobuilds+created%3A%3C%3D2026-12-26) | 0 |
| [Flutter website](https://github.com/flutter/website) | [2](https://github.com/flutter/website/issues?q=is%3Aissue+author%3Anomobuilds+created%3A%3C%3D2026-12-26) | [6](https://github.com/flutter/website/pulls?q=is%3Apr+author%3Anomobuilds+created%3A%3C%3D2026-12-26) | 0 |
| [Freefall](https://github.com/walidboulanouar/freefall) | [2](https://github.com/walidboulanouar/freefall/issues?q=is%3Aissue+author%3Anomobuilds+created%3A%3C%3D2026-12-26) | [4](https://github.com/walidboulanouar/freefall/pulls?q=is%3Apr+author%3Anomobuilds+created%3A%3C%3D2026-12-26) | 0 |
| [Akshar](https://github.com/Rajsitaula/akshar) | 0 | [2](https://github.com/Rajsitaula/akshar/pulls?q=is%3Apr+author%3Anomobuilds+created%3A%3C%3D2026-12-26) | [2](https://github.com/Rajsitaula/akshar/pulls?q=is%3Apr+author%3Anomobuilds+is%3Amerged+merged%3A%3C%3D2026-12-26) |
| [T3 Code](https://github.com/pingdotgg/t3code) | [129](https://github.com/pingdotgg/t3code/issues?q=is%3Aissue+author%3Anomobuilds+created%3A%3C%3D2026-12-26) | [50](https://github.com/pingdotgg/t3code/pulls?q=is%3Apr+author%3Anomobuilds+created%3A%3C%3D2026-12-26) | [28](https://github.com/pingdotgg/t3code/pulls?q=is%3Apr+author%3Anomobuilds+is%3Amerged+merged%3A%3C%3D2026-12-26) |
| **Total** | **141** | **72** | **30** |

I also [reviewed 42 pull requests from other T3 Code contributors](https://github.com/pingdotgg/t3code/pulls?q=is%3Apr+reviewed-by%3Anomobuilds+-author%3Anomobuilds).

</details>

## [Nomor Technology](https://github.com/Nomor-Technology-Nomor-LLC)

I founded Nomor Technology in Kathmandu in 2023. We build the software, [Limi Creatives](https://limicreatives.com) leads design and content, and [ProtozoaHost](https://protozoahost.com) manages hosting. **Nomor LLC** in Davis, California handles US contracts and billing.

![Nomor Technology services and capabilities: Full-Stack Web, Mobile Apps, Product UI/UX, E-Commerce, Dashboards and APIs, AI and Performance, Security and Care, and Teams and Hosting.](https://raw.githubusercontent.com/nomobuilds/nomobuilds/be467f6ac8303765e8a39a0fbce0f980248b2118/nomor-services.svg)

<details>
<summary><strong>Services &amp; the Nomor Group</strong></summary>

Service offerings reflect our public catalog at [nomor.tech/services](https://nomor.tech/services).

| Pillar | What We Build &amp; Run | Group Lead |
| :--- | :--- | :--- |
| **Full-Stack Web &amp; Technical SEO** | Business websites with a CMS, custom web applications, clean architecture, structured data, sitemaps, redirects, and metadata | Nomor Technology |
| **Mobile Apps (iOS &amp; Android)** | Cross-platform apps built with Flutter, React Native, or PWAs, including App Store &amp; Google Play launch, push notifications, analytics, and in-app payments | Nomor Technology |
| **Product UI/UX &amp; Design Systems** | UX research, wireframes, interactive prototyping, responsive UI design, and token-based design systems (plus standalone brand identity and copy) | Nomor Technology &amp; Limi Creatives |
| **E-Commerce &amp; Marketplaces** | Online stores and multi-vendor marketplaces with catalogs, checkout, and payment rails including Stripe, PayPal, eSewa, Khalti, and Fonepay | Nomor Technology |
| **Dashboards, APIs &amp; Databases** | Admin panels, internal operations tools, REST &amp; GraphQL API integrations, and database design | Nomor Technology |
| **AI, Automation &amp; Performance** | Custom AI chatbots, workflow automation bots, AI/coding-agent integrations, and runtime performance work | Nomor Technology |
| **Security Hardening &amp; Compliance** | Security audits, hardening, malware removal, hacked-site repair, HTTPS, Cloudflare protection, and compliance support | Nomor Technology |
| **Dedicated Teams, DevOps &amp; Hosting** | Dedicated engineering teams or fixed-scope projects, post-launch updates and fixes, domains (including `.np`), SSL, VPS, dedicated/GPU servers, and migrations | Nomor Technology &amp; ProtozoaHost |

**The Nomor Group**

| Company | Focus | Role |
| :--- | :--- | :--- |
| **[Nomor Technology](https://nomor.tech)** | Software Engineering &amp; AI | Full-stack web, mobile apps, UI/UX systems, APIs, security, DevOps &amp; US contracting via Nomor LLC |
| **[Limi Creatives](https://limicreatives.com)** | Brand, Design &amp; Content | Brand identity, graphic design, standalone UI/UX, copywriting, content, social media, paid ads &amp; marketing SEO |
| **[ProtozoaHost](https://protozoahost.com)** | Managed Hosting &amp; Domains | Shared, WordPress, cloud, VPS, dedicated/GPU &amp; app hosting, domains (including `.np`), SSL &amp; migrations (since 2019) |

</details>

[Selected client work](https://nomor.tech/work) · [Contact us](https://nomor.tech/contact) · [hello@nomor.tech](mailto:hello@nomor.tech)

---

<sub>My contribution graph includes work mirrored from GitLab.</sub>
