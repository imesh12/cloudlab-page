# CloudLab feature verification

This portfolio uses the supplied development history. Verifying current behavior will require separately authorized access to the application source and an isolated runtime environment.

## Positioning (portfolio V1.4.0)

- **Long-term objective:** AWS compatibility.
- **Current implementation:** selected AWS-inspired resource models and operational workflows. Use "AWS-inspired" for what exists today; use "AWS compatibility" only for the objective.
- **Future objective:** infrastructure portability and deployment through AWS CloudFormation.
- **Full AWS API compatibility:** not established. Do not state or imply it without recorded evidence.

| Area | Evidence in the brief | Source review | Runtime verification |
| --- | --- | --- | --- |
| Web console and management | AWS-inspired resource workflows and recorded Next.js, React, TypeScript and Cloudscape usage | Confirm routes, contracts, resource models and current console views | Exercise management operations and compare requested and observed state |
| EC2-style compute | Linux QEMU VMs, instance resources, lifecycle, network configuration and SSH workflows | Confirm supported CPU, memory, disks, NIC relationships and transitions | Launch, start, stop, restart and terminate isolated instances. Check recovery and SSH |
| VPC and subnets | CIDR-related configuration, relationships and placement | Check validation of VPC ownership, CIDRs and associations | Inspect virtual adapters and measure actual isolation |
| Route tables and Internet Gateways | Targets, route relationships, attachments and public path evaluation | Confirm target checks and failure conditions | Exercise permitted and disallowed traffic along configured routes |
| Elastic IP-style resources and public access | Associations and start, stop, repair and SSH forwarding workflows | Review ownership, forwarding configuration and recovery handling | Check bindings, access behavior and cleanup. AWS address allocation is outside scope |
| NAT Gateway | Metadata, target validation, state, VPC consistency, gateway dependency and outbound configuration evaluation | Confirm state transitions and evaluation branches | Verify packet translation and forwarding independently |
| Security Groups | Recorded security group-related development | Confirm rules, direction, association coverage and integration points | Validate real allow and deny behavior, state tracking and isolation |
| Reachability analysis | Resource-relationship and configured-path evaluation | Confirm required route, target and attachment checks | Compare predicted outcomes with isolated traffic tests |
| VPN and storage | Development-history topics pending verification | Identify actual resources, supported operations and scope | Confirm tunnel and volume behavior before making operational claims |
| Test-state isolation and cleanup | Dedicated `CLOUDLAB_STATE_DIR` approach and dependency-aware dry-run planning | Check all state readers/writers and review cleanup dependencies | Test isolation and review dry-run output. Cleanup execution is unverified |
| Host acceleration and devices | QEMU, Linux and WSL2 are recorded. KVM acceleration and VirtIO device selection require verification | Inspect accelerator, machine type, device model and fallback configuration | Confirm acceleration is active on the supported host and guest drivers work for configured devices |
| Linux virtual networking | VPC relationship and reachability work is recorded. Linux Bridge, TAP/TUN, veth, namespaces, iproute2, nftables, iptables and WireGuard are candidates | Identify actual host interfaces, namespaces, commands and how resource state maps to applied configuration | Confirm guest attachment, isolation, forwarding, firewall policy, NAT translation and VPN tunnels. Compare separate metadata and packet-level results |
| Image catalog and guest disks | AMI-style catalog and disk workflows describe a conceptual design. QCOW2 and RAW are disk formats. ISO is installation media | Check catalog metadata, supported formats, per-instance allocation, qemu-img calls, backing dependencies and initialization integration | Verify installer and base-image boot, disk persistence, independent writes, cloud-init where supported and safe image retirement |
| Target operating systems and custom images | Listings show intended workloads. Individual images and exact versions are pending verification | Record approved image source and redistribution rights, checksum, CPU architecture, firmware and host/device prerequisites | Record OS version, image version, launch path, boot and storage/network checks, plus limitations. Verify Windows licensing and commercial subscriptions or entitlements |
| Image migration and infrastructure portability | Local image migration and CloudFormation export are future objectives | Check AWS import requirements, guest drivers, rights and resource mappings | Validate conversion or import separately from CloudFormation template generation and deployment |

## Screenshot evidence (v1.3.0)

v1.3.0 embeds 7 real CloudLab console screenshots (see `documentation/SCREENSHOT_GUIDE.md` for the list and their locations). Screenshot evidence is a third, separate attribute from the two status axes below — it confirms that a management or configuration screen exists and renders as shown, nothing more. It is not read as, and must never be used to promote, a `model` or `runtime` status:

- The launch-instance screenshots confirm the configuration workflow exists; they do not confirm a guest actually booted, so EC2-style compute's `runtime` stays as recorded below — the screenshot does not add verification beyond what source review already found.
- The AMI catalog screenshot confirms registered image metadata and catalog display; it does not confirm a successful boot or a verified network path for either listed image.
- The VPC dashboard screenshot confirms the management UI and resource counts; it does not confirm packet forwarding or isolation, so VPC, Subnets, Route tables, Internet Gateway, NAT Gateway and Security Groups keep their existing `runtime: pending-verification` entries unchanged.
- The key-pair screenshots confirm the key management and creation workflow; they do not confirm a successful SSH session or security-group rule enforcement.

No row in the resource-statuses table below changed as a result of adding these screenshots.

## V1.4.0 presentation and progress

Public pages describe the project through its design and observed milestones. The underlying V1.3.0 model/runtime keys are preserved. AMI and Key Pairs have approved console workflow evidence, with their model and runtime engineering stages left unassigned. ENI and Virtual Private Gateway are tracked as development scope. The target-system diagram is entirely a planned end state.

The dashboard selects a stage for each domain from the development history, prior roadmap or approved console evidence. An existing security and reliability roadmap stage supports the security workstream's “In development” label. The images workstream is labeled “Console workflow”, not boot support. There is no approved complete task inventory, so total, completed, in-progress and planned task counts are unavailable. Do not treat the number of dashboard domains or roadmap milestones as a task denominator. The portfolio version is independent of platform progress.

## V1.4.0 architecture reference

The architecture, service inventory and Version 1 / Version 2 framing come from the CloudLab technical architecture and roadmap record dated 2026-12-04. That record is internal and is not part of this repository. It states its own limits: it is based on historical evidence and the working tree was not inspected. The authoritative Stage 1 plan and progress tracker also live outside this repository.

- `selected` marks the Version 1 architecture (QEMU/KVM, the Python network broker, namespaces, Netlink, bridges, TAP, veth, nftables, conntrack, QCOW2, cloud-init). It describes the chosen design. It is not release acceptance.
- Earlier VM boot and SSH are described as demonstrated during earlier development. Do not present them as current operation until the Stage 1 acceptance evidence exists.
- Version 2 backends (HAProxy, NGINX, FRRouting, strongSwan, OpenVPN, CoreDNS, dnsmasq, Prometheus, Loki, Grafana, OpenTelemetry, PostgreSQL, MySQL, Valkey) remain `proposed`.
- Do not publish internal task identifiers, review findings or operational safety gates. Keep `milestoneDistribution` in `src/content/development.ts` as counts only. Update it from the authoritative tracker.

## Internal status model

Per-resource evidence keys live in `src/content/status.ts`. The catalog and Infrastructure Engine preserve these keys for consistency checks. Public badges describe an established scope and omit unknown runtime stages. The labels below document the baseline terminology; the site uses development-oriented equivalents. The build fails if a service has no evidence entry, and `.playwright/v12-review.mjs` checks the key consistency and guards against unsupported promotion.

### Two axes

- **Resource model** (`model`): definitions, metadata, management APIs, configuration validation and relationships kept by the management layer.
- **Runtime** (`runtime`): whether virtual machines, networks, packet forwarding, firewalls and guest boots actually work.

A resource can be recorded as a model while its runtime is pending verification. Never treat metadata as proof of runtime behavior.

### Labels (English / 日本語)

| Key | Badge | Meaning |
| --- | --- | --- |
| `recorded` | Recorded / 開発記録あり | Implementation is recorded in the supplied development history. Not independently verified in source or at runtime. |
| `partial` (`partially-implemented`) | Partial / 一部実装 | A subset is recorded. Coverage gaps remain. |
| `metadata` | Metadata & validation / メタデータ・検証 | Configuration is stored and checked. Packet forwarding or rule enforcement is not claimed. |
| `developing` | In development / 開発中 | Work is under way. |
| `planned` | Planned / 開発予定 | Future work, including local-to-AWS export and deployment. |
| `pending` (`pending-verification`) | Pending verification / 確認待ち | Needs source or runtime evidence before any implementation claim. |
| `reference` (`architectural-reference`) | Reference / 関連技術 | Design context or a possible approach. |
| `selected` | Selected design / 採用設計 | The mechanism chosen for the Version 1 design. Not release acceptance. |
| `proposed` | Proposed / 構想段階 | A Version 2 candidate with scope and technology still open. |

Technology-level keys (`recorded`, `partially-implemented`, `pending-verification`, `architectural-reference`, `planned`) are used by the Engine details, the AWS-concept tables and the guest catalog. They share the label table above.

### Resource statuses (V1.3.0, unchanged from V1.2.1)

| Resource | Model | Runtime | Runtime boundary |
| --- | --- | --- | --- |
| EC2-style compute | Recorded | Recorded | Linux QEMU VM lifecycle recorded. KVM, accepted instance profiles and Windows startup need verification. |
| VPC | Recorded | Pending verification | Carry-out on host networking not verified. |
| Subnets | Recorded | Pending verification | Guest placement on host segments not verified. |
| Route tables | Recorded | Pending verification | Validated as configuration. Kernel routing not verified. |
| Internet Gateway | Recorded | Pending verification | External connectivity and host forwarding not verified. |
| Elastic IP | Recorded | Pending verification | Bindings and access behavior need runtime checks. |
| Public access / SSH | Recorded | Recorded | SSH forwarding workflows recorded. End-to-end reachability needs testing. |
| NAT Gateway | Metadata & validation | Pending verification | Packet forwarding and address translation not verified. |
| Security Groups | Partial | Pending verification | Allow/deny enforcement and connection tracking not verified. |
| Reachability analysis | Metadata & validation | Pending verification | Predictions not yet compared with real traffic. |
| VPN / Virtual Private Gateway | Pending verification | Pending verification | Not verified. |
| Storage / volumes | Pending verification | Pending verification | Not verified. |
| Future services | Planned | Planned | No runtime claim. |

**V1.2.1 correction.** Earlier versions labeled the runtime technology for VPC, Subnet, Route table, Internet Gateway, NAT Gateway and Security Group as "Partially implemented" in the AWS-to-local mapping while the catalog labeled the resource model "Implemented". V1.2.1 separates the two axes explicitly and sets those runtime entries to "Pending verification", which is the more conservative reading of the evidence. No status was promoted.

All thirteen guest operating system and image entries remain "Pending verification". Do not add verified versions without recorded evidence.

Record the reviewed revision, environment, reproducible check and observed result before upgrading a public status. Document missing or unsupported behaviors explicitly. Use sanitized evidence and keep operational state isolated. Avoid compatibility ratios, fabricated metrics and claims of AWS API parity.
