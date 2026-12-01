# Changelog

Versions below describe the **portfolio website** only. They are independent of CloudLab application development phases.

Release history before 1.2.0 is reconstructed from the project documentation and the recorded review captures; the folder had no version-control history until the 1.2.0 baseline.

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
