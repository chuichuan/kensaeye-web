# KensaEye Official Website

Public product site for **KensaEye**（ケンサアイ）, an independent industrial AI visual inspection system by 山宏有限公司 / AI-TigerSTOR.

This repository is the GitHub Pages site only. It is a separate product and codebase from any other inspection software.

Live URL (after Pages is enabled): [https://chuichuan.github.io/kensaeye-web/](https://chuichuan.github.io/kensaeye-web/)

## Local development

```bash
npm ci
npm run dev
```

Open [http://localhost:5173/kensaeye-web/](http://localhost:5173/kensaeye-web/).

Production build:

```bash
npm ci
npm run build
npm run preview
```

The production preview is served under the same `/kensaeye-web/` base path used by GitHub Pages.

## Site map

| Route | Purpose |
| --- | --- |
| `/product` | Product overview, Engine v2.3, verified CPU benchmarks, BSeq™, factory capabilities, 4-edition comparison |
| `/docs` | Operator manual, Engine v2.3 / OpenVINO backbone, onboarding, RBAC, acceptance, Fail-Safe, backup, certificates, PLC / Modbus TCP, OPC-UA, MES, barcode traceability, SPC, recipe rollback, 3-shift handover, multi-station sync, defect Pareto, heatmap overlay, Pilot SOP / FAT-SAT |
| `/wiki` | Shop-floor knowledge base, including kensaeye-bench strictness, CPU / OpenVINO notes, acceptance, Fail-Safe, air-gap, ISO, factory system integration, process control / handover, and commercial rollout / delivery |
| `/support` | Checklist, licensing, support bundle, SHA-256 updates, CPU hardware FAQ, acceptance FAQ, factory-integration FAQ, SPC / rollback / handover FAQ, multi-station / Pareto / FAT-SAT FAQ, contact |
| `/dl` | Packages, sales decks, A4 sheet, manuals, requirements, Engine v2.3 notes, Phase 1–7 changelog |

UI languages: 繁體中文 (default), 日本語, English. The choice is stored in `localStorage` key `kensaeye-locale`.

## Owner-editable configuration

Edit **`src/config/site.ts`**:

- `contact.email`, `contact.phone`, `contact.hours`, `contact.inquiryUrl`, `contact.address`
- `downloads.windowsInstaller`, `downloads.windowsPortable`, `downloads.linuxDeb`
  - set `url` to the published file
  - set `sha256` after hashing the signed package
  - leave `url` empty until the file exists; the Download page will not emit a 404 link

Hosted manuals, the A4 sheet, and the trilingual sales decks live in `public/manuals/`, `public/calibration/`, and `public/downloads/`.

Sales deck PDFs (served under the GitHub Pages base path `/kensaeye-web/`):

- [https://chuichuan.github.io/kensaeye-web/downloads/KensaEye_Sales_Deck_zh-TW.pdf](https://chuichuan.github.io/kensaeye-web/downloads/KensaEye_Sales_Deck_zh-TW.pdf)
- [https://chuichuan.github.io/kensaeye-web/downloads/KensaEye_Sales_Deck_EN.pdf](https://chuichuan.github.io/kensaeye-web/downloads/KensaEye_Sales_Deck_EN.pdf)
- [https://chuichuan.github.io/kensaeye-web/downloads/KensaEye_Sales_Deck_JA.pdf](https://chuichuan.github.io/kensaeye-web/downloads/KensaEye_Sales_Deck_JA.pdf)

## GitHub Pages

1. Push this repository to `main`.
2. In GitHub: **Settings → Pages → Source: GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` runs on push to `main` and via **workflow_dispatch**.
4. It builds with `npm ci && npm run build`, then deploys `dist/` using `actions/configure-pages`, `actions/upload-pages-artifact`, and `actions/deploy-pages`.

Refresh-safe routes are produced by copying `index.html` into `dist/product`, `dist/docs`, `dist/wiki`, `dist/support`, `dist/dl`, and `dist/404.html`.

## Public product notes

- First-run admin password is random and written to `data/initial_admin_password.txt`.
- `POST /api/v2/aoi/trigger` requires an authenticated operator or API token.
- Editions unlock with a hardware-bound Ed25519 license key; a 30-day Pro trial is available.
- Commercial factory features (acceptance bench, Fail-Safe NG, RBAC, audit trail, backup, support bundle) are documented at the public product level.
- Phase 5 factory integration (Modbus TCP dual mode, OPC-UA telemetry, MES store-and-forward, barcode / serial traceability, MES token redaction) is documented at the public product level for KensaEye Pro where noted.
- Phase 6 process control (SPC drift early warning, recipe versioning / one-click rollback, 3-shift handover reports, OPC-UA `spcStatus`) is documented at the public product level.
- Phase 7 commercial inspection (multi-station / multi-camera synchronized inspection with edition station limits, NG defect classification and Pareto 80/20 analytics, anomaly heatmap overlay with opacity, Pilot SOP and bilingual FAT/SAT delivery) is documented at the public product level.
- The CPU pipeline is described as **Powered by BSeq™** at the commercial level only: it preserves fine micro-surface details during high-resolution downscaling for sharper defect detection without a discrete GPU. Do not add formulas, kernel weights, or implementation details to this site.
- Public Engine v2.3 figures on this site are MVTec AD reference benchmarks (CIC_NB, Intel Core Ultra 9 185H, CPU-only, OpenVINO, 30 OK training samples per category). Production accuracy depends on lighting, optics, and per-product `kensaeye-bench` calibration.
- Keep `src/config/site.ts` download URL and SHA-256 placeholders empty until the official signed packages are published.
