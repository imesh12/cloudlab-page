# Update the portfolio content

Keep Japanese and English aligned. Each paired value in `src/content/` uses `bi(english, japanese)`. Shared components contain short interaction labels and headings where they are used. Run `pnpm check` and review both routes after each edit.

| Content | File |
| --- | --- |
| Project identity, navigation, metadata, overview, objectives, evidence note | `src/content/project.ts` |
| Category filters, service entries and the comparison table | `src/content/services.ts` |
| **Status labels, definitions and every resource's model/runtime status** | `src/content/status.ts` (single source of truth) |
| Milestone dashboard, evidence limitations and roadmap | `src/content/development.ts` |
| Architecture labels and explanations | `src/content/architecture.ts` |
| SVG coordinates, connectors and diagram labels | `src/components/Diagram.astro` |
| Infrastructure Engine domains, responsibilities and AWS-concept mappings | `src/content/infrastructure.ts` |
| Guest OS families, target workloads, image concepts and verified versions | `src/content/operating-systems.ts` |
| Machine images, provisioning and Linux networking explanations | `src/content/infrastructure-architecture.ts` |
| Desktop and mobile workflow nodes, labels and connectors | `src/content/infrastructure-diagrams.ts`, rendered by `src/components/InfrastructureDiagram.astro` |
| Case studies, QA, technologies, profile and roadmap | `src/content/engineering.ts` |
| Screenshot titles, descriptions and availability | `src/content/showcase.ts` |

For each service, retain the AWS role, CloudLab capability, engineering approach, technology or mechanism, and material boundary. Keep the primary explanation in the scope catalog. The quick reference and Infrastructure Engine links should lead back to it. Use `futureServices` for planned entries. Keep model and runtime evidence keys in `src/content/status.ts`. An unknown stage can appear as scope without a badge. A console-evidence link establishes a UI workflow only. See [Feature verification](FEATURE_VERIFICATION.md).

Update engine tags and their detail text together. Pending technologies belong in `candidates`, which produces dashed labels. Add both language labels for each mapping and preserve separate wording for configured reachability and actual forwarding. New diagram variants should include accessible descriptions and a layout that retains legible labels at mobile widths.

Add a guest catalog entry with its family, paired workload and image descriptions, and technology status. Leave `verifiedVersions` unset until a specific version and image have been tested. Record the conditions described in the verification guide before publishing a version.

Add reviewed logo files under `public/branding/technology/` and register them in `src/content/brand-marks.ts`. Use a generic Lucide icon when a suitable permitted asset is unavailable. Record provenance, usage requirements and artwork changes in the [public asset credits](../public/branding/technology/ATTRIBUTION.txt). The footer links to the same copy. Guest media licensing remains a separate check.

Change the platform releases (Version 1, v0.1.0, and Version 2, v0.2.0) in `releases` in `src/content/development.ts` when the architecture record or release plan changes. Keep Version 2 labeled as a future direction and AWS deployment as a long-term objective.

Update `milestoneDistribution` and the domain cards in `src/content/development.ts` from the authoritative progress tracker. Show counts only: never publish a completion percentage or internal task identifiers unless the tracker defines an approved denominator.

Set approved name, title, contact links and portfolio repository URL in the `project` object in `src/content/project.ts`. Fields with empty values are hidden where appropriate. Keep the public version free of private contact details and internal source links.

## Page structure (V1.2.1)

Sections render in this order, and the header navigation in `src/content/project.ts` must keep the same order: Overview, Services, Architecture, Infrastructure Engine, Showcase (only with approved screenshots), Engineering, Roadmap, Developer. Each service has one primary explanation in the Services view. AWS-concept-to-technology rows appear once, inside the matching Infrastructure Engine domain (`mappingDomain` in `src/content/infrastructure.ts`). Other sections link to them instead of repeating them.
