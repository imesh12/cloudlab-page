# CloudLab — Local Cloud Infrastructure Platform (engineering portfolio)

Portfolio version **1.4.0** · see the [changelog](CHANGELOG.md). This version describes the portfolio website only and is separate from CloudLab application development phases.

CloudLab is an independent infrastructure engineering project working toward AWS compatibility through local virtualization, networking, security and infrastructure management. It implements selected AWS-inspired resource models and operational workflows, with the long-term objective of deploying locally designed infrastructure into real AWS environments.

| Aspect | Status in this portfolio |
| --- | --- |
| Long-term objective | AWS compatibility |
| Current implementation | Selected AWS-inspired resource models and operational workflows, with implementation boundaries described where they matter |
| Future objective | Infrastructure portability and deployment through AWS CloudFormation |
| Full AWS API compatibility | Not established |

CloudLab は、AWSとの互換性を目指し、仮想化、ネットワーク、セキュリティ、インフラ管理機能をローカル環境で実現する個人開発プロジェクトです。現在はAWSを参考にした一部のリソースモデルと運用フローを実装しており、AWS APIとの完全な互換性は確認されていません。

This static, bilingual portfolio presents the target architecture, AWS service implementation scope, QEMU and Linux design, seven approved console captures, and a milestone-based development dashboard for infrastructure engineering interviews. The content is based on supplied development records. It runs independently of the CloudLab application.

## Run locally

Use Node.js 24 and pnpm 11.22.0. The included lockfile fixes dependency resolution. If pnpm is missing, install the pinned version with `npm install --global pnpm@11.22.0`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Astro prints the local URL. The default project paths are `http://localhost:4321/cloudlab-page/` (Japanese) and `http://localhost:4321/cloudlab-page/en/` (English).

## Validate and preview the production output

```sh
pnpm check
pnpm build
pnpm preview
```

Astro renders two static HTML routes in `dist/`. TypeScript holds paired content and status keys. Tailwind CSS and custom CSS tokens define styling. SVG diagrams and Lucide components render on the server. The browser script enables service filtering, active navigation and screenshot viewing. Native links and disclosure controls cover navigation and expanded content when scripting is disabled.

| Path | Purpose |
| --- | --- |
| `src/pages/` | Japanese and English route entry points |
| `src/components/` and `src/layouts/` | Shared portfolio, diagrams and page metadata |
| `src/content/` and `src/i18n/` | Bilingual data and project configuration. `src/content/status.ts` is the single source of truth for implementation statuses |
| `public/screenshots/` | Sanitized and approved WebP captures. 7 real console screenshots are currently approved and embedded directly in their relevant sections (Hero, Infrastructure Engine); the Showcase section becomes a compact evidence index to those locations only once an approved screenshot exists |
| `public/branding/` | Original social artwork and sharing image |
| `.github/workflows/deploy.yml` | Manual GitHub Pages publication workflow |

Edit both languages together in the typed content. See the [content update guide](documentation/CONTENT_UPDATE_GUIDE.md) and [verification guide](documentation/FEATURE_VERIFICATION.md) before changing claims. The [screenshot guide](documentation/SCREENSHOT_GUIDE.md) covers adding approved captures. The [deployment guide](documentation/DEPLOYMENT_GUIDE.md) covers base paths and the authorization needed for publication.

Published at `https://imesh12.github.io/cloudlab-page/` (Japanese) and `https://imesh12.github.io/cloudlab-page/en/` (English).

Review source and generated output before publication. Keep original CloudLab source, credentials, private addresses and identifiers, runtime state, machine paths, personal information and customer data out of the portfolio. Technical diagrams use explicitly illustrative topology data.
