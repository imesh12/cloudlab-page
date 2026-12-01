# Changelog

Versions below describe the **portfolio website** only. They are independent of CloudLab application development phases.

Release history before 1.2.0 is reconstructed from the project documentation and the recorded review captures; the folder had no version-control history until the 1.2.0 baseline.

## 1.2.1 — 2026-12-01

- Content consolidation following an independent UI/UX audit. The page is now eight sections in navigation order: Overview, Services, Architecture, Infrastructure Engine, Showcase (conditional), Engineering, Roadmap, Developer.
- Services: one resource view replaces the separate capability cards, service catalog, comparison table and AWS-to-technology mapping. Each resource shows a resource-model status and a runtime status, a runtime boundary note, and a link to its Infrastructure Engine domain. The AWS comparison table remains as an optional expandable view. Future services are collapsed into one group.
- Unified status model in `src/content/status.ts`: one label vocabulary (English and Japanese), shared legend, and a per-resource model/runtime table. Runtime status for VPC, Subnet, Route table, Internet Gateway, NAT Gateway and Security Group is now "Pending verification" (previously labeled "Partially implemented" in the technology mapping). No status was promoted.
- Infrastructure Engine reorganized into five anchored domains (Compute and virtualization, Machine images and guest OS, Linux virtual networking, Security and connectivity, Control plane and management) with a domain index, per-domain AWS-concept tables, compute architecture, provisioning, machine-image and Linux-networking diagrams. The Technical Overview panel, Platform capabilities and standalone Technology sections were removed; their content lives in the Overview, Services and Engine.
- Architecture now holds system, VPC network, security and resource-lifecycle diagrams, with a shared line legend on the network diagram and cross-links to the Linux runtime design.
- Guest operating systems shown as compact grouped tiles with one shared compatibility note per family; all 13 entries remain "Pending verification" and the Windows/commercial licensing note is retained.
- Conditional screenshot showcase: cards render only for approved images that exist. Otherwise a short evidence note is shown and the Showcase navigation item is hidden. Manifest, viewer and guide are preserved.
- Japanese wording corrections (`対応OS` replaced by `想定ゲストOS`, `開発履歴で確認済み` replaced by `開発記録あり`, one term for pending verification), phrase-aware line breaking and looser letter spacing; English copy tightened.
- Engineering case-study layout no longer leaves a blank column; AI-assisted development disclosure moved to the Developer section.
- GitHub Pages base path corrected to `/cloudlab-page` (Astro configuration, workflow fallback, documentation). Repository link added to the footer.
- Review script `.playwright/v12-review.mjs` rewritten for the new structure: base path and metadata checks, navigation-order and domain-index checks, status-consistency checks across sections, JavaScript-disabled navigation, conditional showcase and viewer fixture.
- Accessibility: the language links now have accessible names that contain their visible text (`JA 日本語`, `EN English`), satisfying WCAG 2.5.3 Label in Name. A newer axe-core flagged this pre-existing issue. The review tooling in `.playwright/package.json` is now pinned to exact versions (axe-core 4.14.1, playwright-core 1.65.1) so the review is reproducible.
- Measured at 1440 px width against 1.2.0: page height 21,591 px to 15,887 px (Japanese) and 21,514 px to 15,546 px (English); visible status badges 86 to 43.

## 1.2.0 — 2026-12-01

- Positioning updated: long-term objective of AWS compatibility, current work described as selected AWS-inspired resource models and workflows, CloudFormation portability as a future objective, and full AWS API compatibility stated as not established. Japanese and English titles, hero, overview, metadata and README aligned.
- Third-party asset review against owners' published terms. Bundled logos reduced to QEMU, Linux (Tux), Debian, AlmaLinux and Git. Next.js, React, TypeScript, Node.js, openSUSE and Kali Linux now use generic icons because logo-use permission could not be established. Attribution file rewritten with source, license, trademark and verification status per asset.
- Footer disclosure now states that other product names and logos belong to their owners and that no endorsement is implied.
- Independent review completed (the full report is kept locally; see `documentation/INDEPENDENT_REVIEW.md` for the reproducible procedure): Astro and TypeScript checks, production build, bilingual responsive checks at six widths, axe WCAG A/AA at two widths, keyboard interaction and screenshot-viewer checks.
- Review script `.playwright/v12-review.mjs` kept for reproduction; its screenshot capture no longer clips under the sticky header.
- Version set to 1.2.0 and local Git baseline created.

## 1.1.0

- Added the Infrastructure Engine section, the operating-system and machine-image catalog (13 entries, all pending verification), AMI-style workflow, provisioning and EC2 compute diagrams, and Linux-based virtual networking diagram.
- Added technology status vocabulary, the AWS-to-local mapping table, and bundled technology logos with generic-icon fallbacks.
- Added feature verification, content update, screenshot and independent-review documentation.

## 1.0.0

- Initial bilingual (Japanese default, English) static Astro portfolio: hero, platform capabilities, service catalog with filtering, architecture diagrams, technology stack, console showcase with screenshot placeholders and viewer, engineering case studies, roadmap, and manual GitHub Pages workflow.
