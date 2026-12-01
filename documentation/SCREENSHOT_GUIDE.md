# Capture and add CloudLab screenshots

Capture from a dedicated demo environment populated with synthetic resources. A consistent 1600 × 1000 or 1920 × 1080 pixel viewport gives readable typography. Use WebP, starting around quality 80–90, and check legibility at embedded and full-screen sizes. Crop browser chrome and avoid upscaling.

## Approved in v1.3.0 (embedded, not a gallery)

These 7 screenshots are approved, privacy-reviewed and embedded directly in the technical section they illustrate — each in exactly one place, never duplicated. The Showcase section is a compact evidence index that links to these locations; it does not repeat the images.

| Screen | File | Primary location |
| --- | --- | --- |
| Services catalog (used as the Hero's actual console screenshot) | `console-services.webp` | Hero (`#hero`) |
| Launch instance — choose a machine image | `ec2-launch-instance.webp` | Compute and virtualization (`#launch-workflow`) |
| Launch instance — review configuration | `ec2-launch-configuration.webp` | Compute and virtualization (`#launch-workflow`) |
| AMI Catalog | `ec2-ami-catalog.webp` | Machine images and operating systems (`#ami-catalog-shot`) |
| VPC dashboard | `vpc-dashboard.webp` | Linux virtual networking (`#vpc-dashboard-shot`) |
| Key Pairs | `ec2-key-pairs.webp` | Security and connectivity (`#key-pair-management`) |
| Create key pair | `ec2-create-key-pair.webp` | Security and connectivity (`#key-pair-management`) |

The hero schematic is now the real `console-services` screenshot inside the existing dark browser-chrome frame (`src/components/Hero.astro`, `heroAvailable` branch); the illustrative schematic remains as the fallback if `console-services` is ever unapproved or missing.

## Future candidates (defined but not yet approved)

The remaining 11 predefined slots in `src/content/showcase.ts` (`console-home`, `ec2-dashboard`, `ec2-instances`, `ec2-instance-details`, `vpc-subnets`, `vpc-route-tables`, `vpc-internet-gateways`, `vpc-nat-gateways`, `ec2-elastic-ips`, `ec2-security-groups`, `vpc-reachability`) stay defined but unapproved. They render nothing until a WebP file for them is added and their ID is added to `approvedScreenshots`.

Before saving a new screenshot, remove credentials, SSH keys (in particular private key material), tokens, private IPv4 or IPv6 addresses, device/host names, original filesystem paths, real resource IDs, account details and other personal or customer data. Re-capture with fictional data where possible. Flatten any redactions, strip image metadata and inspect the exported image at full resolution. If a screenshot cannot be safely sanitized this way, leave it unapproved rather than publish it.

## Adding or relocating a screenshot

1. Copy the sanitized WebP file into `public/screenshots/`.
2. Add its ID to the `approvedScreenshots` set in `src/content/showcase.ts` (and give it bilingual `title`/`description`, and `alt` if the caption needs different wording than the visible alt text).
3. Embed it where it belongs technically, using `<ConsoleShot id="..." locale={locale} frameLabel="..." />` (see `src/components/ConsoleShot.astro`) inside the relevant `InfrastructureEngine.astro` domain block, or extend `Hero.astro` if it is the hero capture. Do not add a second embed for the same screenshot — each one has exactly one primary location.
4. If the new location should be reachable from the Showcase evidence index, add an entry (anchor, icon, label, the id(s) it covers) to `evidenceLocations` in `src/content/showcase.ts`. An evidence-index entry only renders once every screenshot it lists is approved.
5. Run `pnpm build` and review both language pages, including the full-screen viewer (click and keyboard activation, Escape to close, focus restored to the opener).
6. Update `.playwright/v12-review.mjs` if the embedded-screenshot count (`[data-screenshot] img`), the evidence-index link count (`.evidence-index a`), or the Showcase section's presence changes.

## How this behaves without any approved screenshot

If `approvedScreenshots` were ever emptied (or every approved file removed from disk), `hasApprovedScreenshots` becomes false: the Showcase section and its navigation item are hidden, a short evidence note (`#evidence`, `.evidence-note`) is shown in Showcase's place, every `ConsoleShot` embed in the Infrastructure Engine renders nothing, and the Hero falls back to the illustrative schematic. No gallery or placeholder cards are used in either state — this portfolio has moved away from that pattern as of v1.3.0.
