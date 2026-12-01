# CloudLab feature verification

This portfolio uses the supplied development history. Verifying current behavior will require separately authorized access to the application source and an isolated runtime environment.

## Positioning (portfolio V1.2.0)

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

## Status vocabulary

- **Implemented in recorded development history** refers to work in the supplied record. Current coverage can differ.
- **Partial implementation** marks work whose full scope requires confirmation.
- **Metadata and validation** covers resource state or configuration analysis. Packet translation, forwarding and firewall enforcement require runtime evidence.
- **Under development** marks a capability milestone with open implementation or review work.
- **Planned** includes Network ACLs, VPC Endpoints, Transit Gateway, Elastic Load Balancing, Auto Scaling, advanced IAM, CloudWatch-style monitoring, cost management, console modernization and expanded CloudFormation. Export, template generation and supported AWS deployment are long-term objectives.
- **Pending verification** marks entries where implementation evidence is insufficient.

Record the reviewed revision, environment, reproducible check and observed result before upgrading a public status. Document missing or unsupported behaviors explicitly. Use sanitized evidence and keep operational state isolated. Avoid compatibility ratios, fabricated metrics and claims of AWS API parity.

## Infrastructure technology status model

The engine, AWS-to-local mapping and guest catalog use these keys from `src/content/infrastructure.ts`.

- `recorded` · 開発履歴で確認済み. Supplied history establishes the scope of the recorded work. This applies to QEMU, Linux, WSL2, Next.js, React, TypeScript, Cloudscape and Node.js as technologies, and to specific workflows where described.
- `partially-implemented` · 一部実装済み. A configuration or resource-management subset is recorded, with runtime coverage or other gaps identified.
- `pending-verification` · 実装確認待ち. Confirm integration or image compatibility against the source and relevant runtime before making an implementation claim.
- `architectural-reference` · 関連技術. Documents technical design context or a possible approach.
- `planned` · 開発予定. Future work, including local-to-AWS export or deployment.
