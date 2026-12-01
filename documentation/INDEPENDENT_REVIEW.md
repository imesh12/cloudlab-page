# CloudLab portfolio V1.2.1 review procedure

## Scope

Review the local bilingual portfolio, its static output and the public asset notices. The original CloudLab application, private repositories, home computer and deployment are outside this review.

## Reproduce

Use Node.js 24 and the pnpm version in `package.json`.

```powershell
pnpm install --frozen-lockfile
$env:ASTRO_TELEMETRY_DISABLED = '1'
pnpm check
pnpm build
pnpm preview
```

To run the automated browser review (needs Google Chrome), install its two dependencies once, then run it against the preview server:

```powershell
cd .playwright; npm install; cd ..
node .playwright/v12-review.mjs http://localhost:4321/cloudlab-page/
```

Open Japanese at `http://localhost:4321/cloudlab-page/` and English at `http://localhost:4321/cloudlab-page/en/`. Use the header navigation and the Infrastructure Engine domain index to reach compute, machine images and guest OS, Linux networking, security and control plane.

Local browser captures are under `.playwright/v121-captures/`. The capture directory is ignored by Git and stays outside the published site.

## Review points

- Inspect keyboard navigation, language switching, service filtering and native disclosures at desktop and mobile widths.
- Review conceptual SVG labels, line legends and mobile layouts in both languages.
- Verify the portfolio still treats security enforcement, packet forwarding, image availability and guest boot as evidence-dependent. Guest status labels should remain pending until individual images and versions are tested.
- Review local logo provenance, required owner links, the footer attribution, and the documented generic-icon decisions. Preview assets should resolve under the repository base path.
- Confirm the showcase shows the evidence note (and no gallery or navigation item) while approved images are absent. Portfolio browser captures are separate review evidence.

Use `FEATURE_VERIFICATION.md` for the evidence required before changing implementation claims and the [asset credits](../public/branding/technology/ATTRIBUTION.txt) for provenance.
