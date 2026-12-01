# Capture and add CloudLab screenshots

Capture from a dedicated demo environment populated with synthetic resources. A consistent 1600 × 1000 or 1920 × 1080 pixel viewport gives readable typography. Use WebP, starting around quality 80, and check legibility at gallery and full-screen sizes. Crop browser chrome and avoid upscaling.

| Screen | File |
| --- | --- |
| Main console | `console-home.webp` |
| EC2 dashboard | `ec2-dashboard.webp` |
| EC2 instances | `ec2-instances.webp` |
| Launch instance | `ec2-launch-instance.webp` |
| Instance details | `ec2-instance-details.webp` |
| VPC dashboard | `vpc-dashboard.webp` |
| Subnets | `vpc-subnets.webp` |
| Route tables | `vpc-route-tables.webp` |
| Internet Gateways | `vpc-internet-gateways.webp` |
| NAT Gateways | `vpc-nat-gateways.webp` |
| Elastic IP addresses | `ec2-elastic-ips.webp` |
| Security Groups | `ec2-security-groups.webp` |
| Reachability analysis | `vpc-reachability.webp` |

Before saving, remove credentials, SSH keys, tokens, private IPv4 or IPv6 addresses, device names, original paths, real resource IDs, account details and other personal or customer data. Re-capture with fictional data where possible. Flatten any redactions, strip image metadata and inspect the exported image at full resolution.

Copy the file into `public/screenshots/` and add its ID, for example `'console-home'`, to the `approvedScreenshots` set in `src/content/showcase.ts`. Supply localized alternative text if the caption description omits important visual information. Rebuild and review both language pages.

## How the gallery behaves

The gallery is conditional. A card renders only when its ID is in `approvedScreenshots` **and** the file exists in `public/screenshots/`. With no approved images the site shows a short evidence note instead of a gallery, and the Showcase navigation item is hidden. As soon as one image is approved, the Showcase section and its navigation item appear automatically with only the available cards. The full-screen viewer, keyboard behavior and direct image links are unchanged. If an approved image fails to load in the browser, its card hides itself.

To add the first screenshots: capture and sanitize them as above, copy the WebP files into `public/screenshots/`, add their IDs to `approvedScreenshots`, run `pnpm build`, and review both languages. Then update the review script's expectation for the evidence note (`.evidence-note`) and showcase cards.

The hero schematic is an illustration. If replacing it with an approved capture, update the markup and caption in `src/components/Hero.astro` and both labels in `src/content/project.ts`. Use a descriptive alt attribute for the approved image.
