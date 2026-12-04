# Changelog

Versions below describe the **portfolio website** only. They are independent of CloudLab application development phases.

## 1.4.0 — 2026-12-04

- Reframed the Japanese and English hero, overview, engineering cases and developer profile around project motivation, design choices and ownership.
- Added the planned target-system diagram beside the existing architecture and turned the single service catalog into an AWS implementation-scope guide. Added AMI, EC2 Key Pairs, ENI and Virtual Private Gateway as distinct entries.
- Linked AWS concepts and local mechanisms back to the primary service entry. Preserved implementation evidence and technical boundaries while omitting repetitive public verification labels.
- Added a milestone-based development dashboard and eight roadmap milestones. No task-count or percentage claims are made.
- Architecture and content corrections before release: the Version 1 core architecture now shows the Python network broker, native QEMU/KVM and Linux networking, the Docker sandbox path and LocalStack-backed S3, SQS and SNS as four independent execution paths. The target architecture is labeled as long-term and covers Version 2 domains.
- Expanded the AWS service catalog to 39 entries in category groups, with existing partial implementations (for example Transit Gateway, IAM, load balancing, CloudFormation and monitoring) reflected and Version 2 expansion and proposals kept separate. Added `selected` and `proposed` statuses, and reworded the EC2 and SSH runtime description so earlier demonstrations are not shown as current operation.
- Replaced the generic roadmap with Version 1 (v0.1.0) and Version 2 (v0.2.0) platform releases. The progress dashboard adds a dated 26-milestone distribution (counts only) and keeps no completion percentage.
- Fixed the Japanese title, the VPC dashboard caption and the developer ownership section.
- Preserved all seven approved console captures, their primary placements, base path and screenshot viewer. Extended the browser regression checks for the new sections and evidence boundaries.

Release history before 1.2.0 is reconstructed from the project documentation and the recorded review captures; the folder had no version-control history until the 1.2.0 baseline.

## 1.3.0 — 2026-12-01

- Integrated 7 real CloudLab console screenshots, privacy-reviewed and approved as-is (no cropping or redaction required), each in exactly one primary location rather than a gallery: the services catalog as the Hero's actual console screenshot (`console-services.webp`); the two-step launch-instance workflow (image selection, then configuration review) in Compute and virtualization (`ec2-launch-instance.webp`, `ec2-launch-configuration.webp`); the AMI catalog in Machine images and operating systems (`ec2-ami-catalog.webp`); the VPC dashboard in Linux virtual networking (`vpc-dashboard.webp`); and the key-pair list plus the create-key-pair dialog, as a pair, in Security and connectivity (`ec2-key-pairs.webp`, `ec2-create-key-pair.webp`).
- Source PNGs converted to WebP at ~90% quality (`console-services` 68,750 B, `ec2-launch-instance` 86,140 B, `ec2-launch-configuration` 102,042 B, `ec2-ami-catalog` 78,858 B, `vpc-dashboard` 87,614 B, `ec2-key-pairs` 88,720 B, `ec2-create-key-pair` 70,656 B), aspect ratio preserved, no upscaling. Originals in the separate `cloudlab-console` repository were not modified.
- New `ConsoleShot.astro` component renders an approved screenshot in the existing dark browser-chrome frame and wires it into the existing accessible viewer (`[data-screenshot]`/`ScreenshotViewer.astro`/`interactions.ts`) — no new dependency, no new viewer.
- Every new caption distinguishes what the screenshot shows (a configuration or management workflow) from runtime behavior it does not prove: launching an instance's form does not confirm a guest booted; an AMI catalog entry does not confirm a successful boot or verified network path; the VPC dashboard confirms the management UI and resource counts, not packet forwarding or isolation; the key-pair screens show management and creation, not a successful SSH session or security-group enforcement.
- Showcase section repurposed from a (previously empty/conditional) gallery into a compact evidence index — five links to the primary locations above, via `evidenceLocations` in `src/content/showcase.ts` and a rewritten `Showcase.astro` — so no screenshot is duplicated. The section and its navigation item now render because approved screenshots exist (`hasApprovedScreenshots` is true for the first time).
- Fixed a responsive-navigation regression surfaced by the restored Showcase nav item: at 1024 px the header's desktop navigation (now 8 items) overflowed the viewport in English. The desktop-nav/mobile-menu breakpoint in `src/styles/global.css` moved from 980 px to 1040 px so the collapse happens before the overflow, verified with no horizontal overflow at any reviewed width.
- Review script `.playwright/v12-review.mjs` updated for the new structure: Showcase back in the expected section/navigation order; the legacy gallery-card/placeholder/evidence-note assertion updated to expect a real Showcase section instead; new assertions that the evidence index has exactly 5 links and exactly 7 screenshots are embedded exactly once across the page; the synthetic-fixture viewer test's locator disambiguated from the now-present real screenshots; a new positive test opens, inspects and closes the real hero screenshot in the viewer (focus restore included); production-build capture lists updated to capture `showcase` instead of the removed `evidence` placeholder.
- No runtime claims were added or promoted: this release only adds and places real console screenshots and the supporting copy, viewer wiring, navigation and review coverage described above.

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
