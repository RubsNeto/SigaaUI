<div align="center">

<img
  alt="SigaaUI"
  src="https://capsule-render.vercel.app/api?type=waving&color=0:0b1220,45:141c2e,80:1e2940,100:0891b2&height=230&section=header&text=SigaaUI&fontSize=64&fontAlignY=38&animation=twinkling&fontColor=ffffff&stroke=0b1220&strokeWidth=1"
/>

[Português](README.md) · **English**

<p>
  <a href="https://chromewebstore.google.com/detail/sigaaui-redesign-moderno/npmkbciebfokcnnpbiibhjnphoacgbni"><img alt="Chrome Web Store" src="https://img.shields.io/badge/Chrome%20Web%20Store-install-0891b2?style=for-the-badge&logo=googlechrome&logoColor=white" /></a>
  <a href="#-installation"><img alt="Manual install" src="https://img.shields.io/badge/Manual%20install-1e2940?style=for-the-badge&logo=github&logoColor=white" /></a>
  <a href="CONTRIBUTING.md"><img alt="Contribute" src="https://img.shields.io/badge/Contribute-141c2e?style=for-the-badge&logo=github&logoColor=white" /></a>
</p>

<p>
  <img alt="Version" src="https://img.shields.io/github/manifest-json/v/RubsNeto/SigaaUI?filename=extension%2Fmanifest.json&style=flat-square&color=0891b2" />
  <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/github/license/RubsNeto/SigaaUI?style=flat-square&color=16a34a" /></a>
  <a href="https://github.com/RubsNeto/SigaaUI/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/RubsNeto/SigaaUI/actions/workflows/ci.yml/badge.svg?branch=main" /></a>
  <a href="https://scorecard.dev/viewer/?uri=github.com/RubsNeto/SigaaUI"><img alt="OpenSSF Scorecard" src="https://api.scorecard.dev/projects/github.com/RubsNeto/SigaaUI/badge" /></a>
</p>

<p>
  <strong>SigaaUI</strong> is an <strong>open-source (MIT)</strong> browser extension that redesigns the interface of <strong>SIGAA</strong> — the academic management system used by dozens of Brazilian public universities — making login, the student portal, grades and course enrollment clearer, more accessible and pleasant to use, <strong>without touching the backend or sending data anywhere</strong>.
</p>

<sub>Community project created by students. It is <strong>not</strong> developed, endorsed or maintained by any university, its IT staff, or the SIGAA team.</sub>

</div>

---

## 🎯 The problem

SIGAA holds a student's academic life — grades, enrollment, classes, deadlines — but its interface is dated: dense tables, nested menus, low contrast, no dark mode and no mobile layout. Finding a grade or building a timetable during enrollment takes more effort than it should, especially for keyboard, screen-reader and small-screen users.

SigaaUI reorganizes **only the presentation layer**, locally in the browser. SIGAA still does everything else: authentication, enrollment rules, form submission and validation.

**Who it is for:** undergraduate students at supported institutions, and developers at other SIGAA universities who want to adapt it ([how to add a university](docs/ADDING-A-UNIVERSITY.md)).

## 🖼️ Screenshots

> Generated automatically (`npm run screenshots`) with the real extension running on **synthetic pages with fictitious data**. No real student data is shown.

<div align="center">
  <img src="docs/screenshots/login.png" alt="Redesigned SIGAA login page" width="49%" />
  <img src="docs/screenshots/dashboard.png" alt="Student portal with classes, deadlines, profile and academic indices as cards" width="49%" />
</div>
<br/>
<div align="center">
  <img src="docs/screenshots/matricula.png" alt="Enrollment page with selected classes and a colour-coded timetable" width="49%" />
  <img src="docs/screenshots/dashboard-dark.png" alt="Student portal in dark mode" width="49%" />
</div>

## ⚡ Installation

**Chrome Web Store (recommended):** [install here](https://chromewebstore.google.com/detail/sigaaui-redesign-moderno/npmkbciebfokcnnpbiibhjnphoacgbni). Microsoft Edge and Brave can install from the Chrome Web Store too.

**Manual (developer mode):**

1. Clone the repository (or use **Code → Download ZIP**): `git clone https://github.com/RubsNeto/SigaaUI.git`
2. Open `chrome://extensions` (Chrome/Brave) or `edge://extensions` (Edge).
3. Enable **Developer mode** → **Load unpacked** → select the `extension/` folder.

**Firefox (experimental):** `about:debugging#/runtime/this-firefox` → *Load Temporary Add-on* → `extension/manifest.json`. Requires Firefox 140+. Not yet published on Mozilla Add-ons.

## 🌐 Compatibility

| Browser | Declared | Tested | Published |
|---|---|---|---|
| Google Chrome | ✅ Manifest V3 | ✅ automated E2E tests (Chromium) on every PR | ✅ Chrome Web Store |
| Microsoft Edge | ✅ (Chromium) | 🟡 full E2E suite on Edge 158 (local, 2026-12-01); store install not tested | via Chrome Web Store |
| Brave | ✅ (Chromium) | ⏳ no dedicated test | via Chrome Web Store |
| Mozilla Firefox | ✅ `browser_specific_settings` (140+) | 🟡 `web-ext lint` (0 errors) plus a one-off check on Firefox 156 (2026-12-01): the add-on installs and the redesigned login renders on the public UFJ and UFG/CAS pages; pages after login not tested | ❌ not yet on AMO |

| Institution | Status |
|---|---|
| UFJ — Federal University of Jataí | ✅ Confirmed (project's home institution, reference adapter) |
| UFG — Federal University of Goiás | 🟡 Partial (adapter + CAS login exist; documented validation on a real account pending) |
| Other SIGAA institutions | ⚪ Not evaluated — see the [expansion matrix](docs/UNIVERSITY-COMPATIBILITY.md) |

## ✨ Features

Redesigned login (native SIGAA and CAS/gov.br, keeping all original tokens), post-login notices, student dashboard (classes, deadline-sorted activities, forum, progress ring, academic indices), grade report (mobile-friendly, approved/failed highlighting), enrollment pages (class cards, colour-coded timetable, per-term bulk selection) and a cleaner sidebar for virtual classes and inner pages. Everywhere: light/dark mode, a one-click switch back to the original UI, visible keyboard focus and `prefers-reduced-motion` support.

## 🧠 Architecture

Plain JavaScript, no runtime dependencies, Manifest V3, content scripts in the `MAIN` world (required to drive SIGAA's own JSF menu). Each university is an **adapter** in `extension/content/institutions/`; a router picks the page module; every click and submission goes through SIGAA's original forms and links. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## 🔐 Privacy & security

No data leaves the browser: no server, analytics, telemetry or ads. Passwords are never read or stored — the redesigned form posts straight to the original SIGAA/CAS endpoint. Only two preferences are stored in the SIGAA origin's `localStorage` (theme and "UI disabled"). No browser API permissions; host access limited to SIGAA paths of supported institutions. Automated tests inject XSS payloads into every extracted field. Read [PRIVACY.md](PRIVACY.md) (Portuguese) and report vulnerabilities privately as described in [SECURITY.md](SECURITY.md).

## 🧨 Known limitations

SIGAA has no public API, so institutional HTML changes can break parts of the redesign. Automated tests use synthetic pages; the enrollment flow can only be validated with a real account during the enrollment period. Some dashboard buttons have no action yet (tracked in issues).

## 🤝 Contributing

```bash
git clone https://github.com/RubsNeto/SigaaUI.git && cd SigaaUI
npm ci && npm test && npm run test:e2e
```

Start with [CONTRIBUTING.md](CONTRIBUTING.md) and the [`good first issue`](https://github.com/RubsNeto/SigaaUI/labels/good%20first%20issue) label. Documentation is primarily in Brazilian Portuguese; issues and PRs in English are welcome.

## 💙 Credits

[@RubsNeto](https://github.com/RubsNeto) (creator & maintainer) · [@Luucasgontijo](https://github.com/Luucasgontijo) (initial Firefox support, [#1](https://github.com/RubsNeto/SigaaUI/pull/1)).

## 📄 License

[MIT](LICENSE) © 2025–2026 Rubens Neto. SIGAA is developed by UFRN; institution names and marks belong to their owners.
