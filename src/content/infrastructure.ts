import { bi, type Localized } from '../i18n';

import { technologyStatuses, resourceStatus, type TechnologyStatus } from './status';
export { technologyStatuses };
export type { TechnologyStatus };

export const infrastructure = {
  title: bi('Infrastructure Engine', 'インフラ基盤・使用技術'),
  intro: bi('How an EC2-style request travels from the management console through the control plane to a QEMU guest, its disk, its network and the supporting AWS services, in five domains.', '管理コンソールでのインスタンス作成が、制御プレーンを経て、QEMUゲスト・仮想ディスク・ネットワーク・AWSサービス連携にどう反映されるかを、5つの領域に分けて説明します。'),
  statusNote: bi("Each domain connects a design decision to the technology it depends on. Solid chips are mechanisms selected for the Version 1 design. Dashed chips are proposed or supporting options. Selection describes the architecture and does not mean release acceptance.", "領域ごとに、設計方針と基盤技術のつながりを示します。実線のラベルはVersion 1の設計で採用した方式、破線のラベルは提案段階または補助的な候補です。採用はアーキテクチャの選定を指し、リリース判定を意味しません。"),
  expand: bi("Technology and design details", "基盤技術と設計の詳細"),
  mapping: bi('AWS concept to local technology', 'AWSの概念とローカル技術の対応'),
};

interface Responsibility {
  icon: 'cpu' | 'network' | 'disk' | 'shield' | 'braces' | 'terminal' | 'file' | 'boxes' | 'layers' | 'server';
  title: Localized;
  summary: Localized;
  technologies: readonly string[];
  candidates?: readonly string[];
  details: readonly [TechnologyStatus, Localized][];
}

export const responsibilities: Responsibility[] = [
  {
    icon: 'cpu', title: bi('Compute Engine', 'コンピュート基盤'),
    summary: bi('QEMU/KVM runs full guest operating systems on a Linux host. QMP and process management carry out the instance lifecycle.', 'Linuxホスト上でQEMU/KVMがゲストOSを実行し、QMPとプロセス管理でインスタンスのライフサイクルを制御します。'),
    technologies: ['QEMU', 'KVM', 'QMP', 'Linux', 'cloud-init'],
    details: [
      ['recorded', bi('Virtual machine boot and SSH connectivity were demonstrated during earlier development. The current development phase focuses on integrating these capabilities into a more secure runtime with isolated networking and controlled resource management.', '仮想マシンの起動とSSH接続は過去の開発段階で実現しています。現在は、より安全なネットワーク分離とリソース管理を備えた実行基盤への統合を進めています。')],
      ['selected', bi('QEMU/KVM, QMP and process lifecycle management are the selected compute mechanism. KVM acceleration depends on host support. Guests initialize through cloud-init and SSH keys.', 'QEMU/KVM、QMP、プロセスのライフサイクル管理を採用しています。KVMによる高速化はホストの対応に依存します。ゲストはcloud-initとSSH鍵で初期化します。')],
    ],
  },
  {
    icon: 'boxes', title: bi('Docker Sandbox Engine', 'Dockerサンドボックス基盤'),
    summary: bi('Docker Engine runs lightweight container workloads through an execution path that is separate from QEMU VM networking.', 'Docker Engineが、QEMU VMのネットワークとは別の実行経路で、軽量なコンテナワークロードを動かします。'),
    technologies: ['Docker Engine'],
    details: [
      ['recorded', bi('Sandbox instances run on Docker Engine and are managed through the same control plane.', 'サンドボックスのインスタンスはDocker Engine上で動作し、同じ制御プレーンから管理します。')],
      ['selected', bi('Container networking is independent of the VPC namespaces used for VMs. LocalStack normally runs as a Docker container.', 'コンテナのネットワークは、VM向けのVPC名前空間とは独立しています。LocalStackも通常はDockerコンテナとして動作します。')],
    ],
  },
  {
    icon: 'network', title: bi('Network Engine', 'ネットワーク基盤'),
    summary: bi('Each VPC maps to a Linux network namespace. Bridges, TAP interfaces and veth pairs connect guests, and nftables with conntrack applies policy.', 'VPCごとにLinuxネットワーク名前空間を用意し、ブリッジ、TAP、vethでゲストを接続し、nftablesとconntrackでポリシーを適用します。'),
    technologies: ['Network namespaces', 'Netlink', 'Linux bridge', 'TAP', 'veth', 'nftables', 'conntrack', 'IPAM', 'WireGuard'],
    details: [
      ['recorded', bi('VPC, subnet and gateway metadata, IPAM, route evaluation and configured-path analysis are in place.', 'VPC、サブネット、ゲートウェイのメタデータ、IPAM、ルート評価、構成上の経路分析が実装済みです。')],
      ['selected', bi('Namespaces isolate VPCs, bridges segment subnets, TAP attaches guest NICs and Netlink applies routes. nftables with conntrack provides stateful security groups, stateless network ACLs, NAT and address mapping. WireGuard-related modules support VPN.', '名前空間でVPCを分離し、ブリッジでサブネットを分け、TAPでゲストのNICを接続し、Netlinkで経路を適用します。nftablesとconntrackで、ステートフルなセキュリティグループ、ステートレスなネットワークACL、NAT、アドレス変換を実現します。VPNにはWireGuard関連のモジュールがあります。')],
    ],
  },
  {
    icon: 'terminal', title: bi('Python Network Broker', 'Pythonネットワークブローカー'),
    summary: bi('A narrowly scoped, authenticated service performs the privileged network operations so the control plane does not have to.', '権限の必要なネットワーク操作を、認証付きで用途を絞ったサービスが担当し、制御プレーンには特権を持たせません。'),
    technologies: ['Python', 'Unix sockets', 'SQLite'],
    details: [
      ['selected', bi('The broker authenticates callers over Unix sockets, creates resources in the correct retained namespace, keeps custody of TAP descriptors and hands authorized descriptors to QEMU. A durable transaction journal supports safe reconciliation.', 'ブローカーはUnixソケット上で呼び出し元を認証し、保持した名前空間にリソースを作成し、TAPのディスクリプタを管理して、許可された対象だけをQEMUに渡します。永続的なトランザクションジャーナルで、安全に状態を整合させます。')],
      ['recorded', bi('The broker foundation (ownership, authentication and transaction contracts) is in place. Integration with the runtime continues.', 'ブローカーの基盤（所有関係、認証、トランザクション規約）は実装済みで、実行基盤との統合を進めています。')],
    ],
  },
  {
    icon: 'disk', title: bi('Machine Image and Storage Engine', 'マシンイメージ・ストレージ基盤'),
    summary: bi('An AMI-style catalog supplies reusable base images, and each instance gets its own disk prepared with qemu-img.', 'AMI型のカタログが再利用できるベースイメージを提供し、インスタンスごとにqemu-imgで専用のディスクを用意します。'),
    technologies: ['QCOW2', 'RAW', 'ISO', 'qemu-img', 'cloud-init'],
    details: [
      ['recorded', bi('The image catalog, key pairs and instance profiles are implemented, and the console covers image selection.', 'イメージカタログ、キーペア、インスタンスプロファイルは実装済みで、コンソールでイメージを選択できます。')],
      ['selected', bi('QCOW2 and RAW represent virtual disks, and an ISO is installer media. QEMU block devices carry the root and attached volumes. Each OS and format is qualified individually.', 'QCOW2とRAWは仮想ディスク、ISOはインストールメディアです。QEMUのブロックデバイスでルートボリュームと追加ボリュームを接続します。OSと形式ごとに個別に評価します。')],
    ],
  },
  {
    icon: 'shield', title: bi('Security Engine', 'セキュリティ基盤'),
    summary: bi('Policy is stored in the control plane and enforced at the network boundary. Dependency checks guard lifecycle changes.', 'ポリシーは制御プレーンで管理し、ネットワーク境界で適用します。ライフサイクル操作の前に依存関係を確認します。'),
    technologies: ['Security Groups', 'Network ACLs', 'nftables', 'conntrack'],
    details: [
      ['partially-implemented', bi('Security group and network ACL resources, dependency validation and test-state isolation are in place. Runtime enforcement is being extended.', 'セキュリティグループとネットワークACLのリソース、依存関係の検証、テスト状態の分離は実装済みです。実行時の適用を拡張しています。')],
      ['selected', bi('Stateful filtering and ordered stateless rules are applied with nftables and conntrack, with authorization decided in the control plane.', 'nftablesとconntrackで、ステートフルなフィルタリングと順序付きのステートレスルールを適用し、認可は制御プレーンで判断します。')],
    ],
  },
  {
    icon: 'terminal', title: bi('Remote Connectivity', 'リモート接続'),
    summary: bi('Administrators reach selected guests with OpenSSH and key pairs, and site-to-site VPN is a separate connectivity area.', '管理者はOpenSSHとキーペアで対象ゲストに接続します。拠点間VPNは別の接続領域です。'),
    technologies: ['SSH', 'OpenSSH'],
    candidates: ['strongSwan', 'OpenVPN'],
    details: [
      ['recorded', bi('Key pair management and SSH workflows are in place.', 'キーペア管理とSSHのワークフローは実装済みです。')],
      ['proposed', bi('Version 2 considers strongSwan or IPsec and OpenVPN or WireGuard for VPN. No choice is final.', 'Version 2では、VPNにstrongSwanなどのIPsec、OpenVPN、WireGuardを検討しています。確定した選定ではありません。')],
    ],
  },
  {
    icon: 'braces', title: bi('Control Plane and Console', '制御プレーンと管理コンソール'),
    summary: bi('The Next.js console and the Node.js and TypeScript control plane validate requests, model resources and orchestrate their lifecycle.', 'Next.jsのコンソールと、Node.js・TypeScriptの制御プレーンが、リクエストの検証、リソースのモデル化、ライフサイクルの制御を担います。'),
    technologies: ['Next.js', 'React', 'TypeScript', 'Cloudscape Design System', 'Node.js', 'REST APIs'],
    details: [
      ['recorded', bi('The console, REST APIs, resource metadata, authorization and lifecycle orchestration are implemented. State lives in local JSON resource stores, and the broker keeps a SQLite foundation.', 'コンソール、REST API、リソースのメタデータ、認可、ライフサイクル制御は実装済みです。状態はローカルのJSONリソースストアに、ブローカーはSQLiteの基盤に保持します。')],
    ],
  },
  {
    icon: 'layers', title: bi('AWS Service Integration', 'AWSサービス連携'),
    summary: bi('LocalStack runs in Docker, and CloudLab calls it through the AWS SDK for JavaScript. It is a separate path from the native engines.', 'LocalStackをDockerで動かし、CloudLabがAWS SDK for JavaScriptから呼び出します。ネイティブ基盤とは独立した経路です。'),
    technologies: ['LocalStack', 'AWS SDK for JavaScript', 'S3', 'SQS', 'SNS'],
    details: [
      ['partially-implemented', bi('Console integrations for S3, SQS and SNS exist. Genuine end-to-end API operation is part of Version 1 acceptance.', 'S3、SQS、SNSのコンソール連携は実装済みです。実APIでのエンドツーエンドの動作はVersion 1の受け入れ対象です。')],
      ['selected', bi('Only the supported LocalStack operations are offered, and CloudLab does not claim full AWS API compatibility.', 'LocalStackが対応する操作の範囲で提供し、AWS APIとの完全互換は主張しません。')],
    ],
  },
  {
    icon: 'file', title: bi('Infrastructure as Code', 'Infrastructure as Code'),
    summary: bi('A template and stack engine exists today. Version 2 expands it, and a supported subset may later be exported to AWS.', 'テンプレートとスタックのエンジンは実装済みで、Version 2で拡張します。対応範囲は将来AWSへ出力できる構想です。'),
    technologies: ['YAML', 'JSON', 'AWS CloudFormation'],
    candidates: ['Terraform'],
    details: [
      ['partially-implemented', bi('Existing template and stack functionality is preserved in Version 1.', 'Version 1では、既存のテンプレートとスタックの機能を維持します。')],
      ['planned', bi('Version 2 adds dependency graphs, change sets, rollback, drift detection and Terraform through a compatible provider or API contract. Validating resource mappings precedes any AWS deployment.', 'Version 2で、依存関係グラフ、変更セット、ロールバック、ドリフト検出を加え、互換性のあるプロバイダーまたはAPI契約でTerraformに対応します。AWSへの展開の前に、リソースのマッピングを検証します。')],
    ],
  },
];

type Mapping = readonly [
  service: Localized,
  technology: Localized,
  status: TechnologyStatus | 'resource',
  marks?: readonly string[],
];
const rawMappings: Mapping[] = [
  [bi('Amazon EC2', 'Amazon EC2'), bi('QEMU/KVM, QMP, process lifecycle', 'QEMU/KVM、QMP、プロセスのライフサイクル管理'), 'resource', ['QEMU', 'Linux']],
  [bi('Docker sandbox', 'Dockerサンドボックス'), bi('Docker Engine, separate execution path', 'Docker Engine、独立した実行経路'), 'resource'],
  [bi('Compute acceleration', 'コンピュートの高速化'), bi('KVM acceleration, subject to host support', 'KVMによる高速化（ホストの対応に依存）'), 'selected', ['KVM']],
  [bi('Amazon Machine Image', 'Amazon Machine Image'), bi('Local image registry and metadata', 'ローカルのイメージレジストリとメタデータ'), 'resource'],
  [bi('Image management', 'イメージ管理'), bi('qemu-img', 'qemu-img'), 'selected'],
  [bi('Guest initialization', 'ゲスト初期化'), bi('cloud-init, seed ISO, SSH keys', 'cloud-init、シードISO、SSH鍵'), 'selected'],
  [bi('Amazon EBS', 'Amazon EBS'), bi('QCOW2 and QEMU block devices', 'QCOW2とQEMUのブロックデバイス'), 'resource'],
  [bi('Amazon VPC', 'Amazon VPC'), bi('Linux network namespaces, Python network broker', 'Linuxネットワーク名前空間、Pythonネットワークブローカー'), 'resource', ['Linux']],
  [bi('Subnet', 'サブネット'), bi('Linux bridge and IPAM', 'LinuxブリッジとIPAM'), 'resource'],
  [bi('Elastic network interface (ENI)', 'Elastic network interface（ENI）'), bi('TAP interface, retained descriptor', 'TAPインターフェース、ディスクリプタの保持'), 'resource'],
  [bi('Route table', 'ルートテーブル'), bi('Route evaluation, Linux routing through Netlink', 'ルート評価、Netlinkを介したLinuxルーティング'), 'resource'],
  [bi('Internet Gateway', 'Internet Gateway'), bi('Controlled veth uplink, Linux forwarding', '管理されたvethアップリンク、Linuxの転送'), 'resource'],
  [bi('NAT Gateway', 'NAT Gateway'), bi('nftables NAT and conntrack', 'nftablesのNATとconntrack'), 'resource'],
  [bi('Elastic IP', 'Elastic IP'), bi('Address mapping with nftables DNAT and SNAT', 'nftablesのDNAT・SNATによるアドレス対応付け'), 'resource'],
  [bi('DNS and Route 53', 'DNSとRoute 53'), bi('Controlled resolver integration', '管理されたリゾルバーの統合'), 'resource'],
  [bi('Security Group', 'セキュリティグループ'), bi('nftables and conntrack, stateful', 'nftablesとconntrack（ステートフル）'), 'resource'],
  [bi('Network ACL', 'ネットワークACL'), bi('Ordered stateless nftables rules', '順序付きのステートレスなnftablesルール'), 'resource'],
  [bi('VPN', 'VPN'), bi('WireGuard-related modules, IPsec proposed', 'WireGuard関連モジュール、IPsecは提案段階'), 'resource', ['WireGuard']],
  [bi('SSH access', 'SSHアクセス'), bi('OpenSSH, key pairs, VPC path', 'OpenSSH、キーペア、VPC経路'), 'resource'],
  [bi('Amazon S3, SQS and SNS', 'Amazon S3・SQS・SNS'), bi('LocalStack and AWS SDK for JavaScript', 'LocalStackとAWS SDK for JavaScript'), 'resource'],
  [bi('AWS IAM', 'AWS IAM'), bi('CloudLab permission engine', 'CloudLab独自の権限エンジン'), 'resource'],
  [bi('AWS CloudFormation', 'AWS CloudFormation'), bi('Template and stack engine, YAML or JSON', 'テンプレート／スタックのエンジン、YAMLまたはJSON'), 'resource'],
];

export const mappingColumns = [
  bi('AWS concept', 'AWSの参照概念'),
  bi('Underlying mechanism', '技術・仕組み'),
  bi('Runtime design', '実行基盤の状態'),
] as const;

export const mappingResource: Partial<Record<string, string>> = {
  'Amazon EC2': 'EC2-style compute', 'Docker sandbox': 'Docker sandbox', 'Amazon Machine Image': 'AMI', 'Amazon VPC': 'VPC',
  Subnet: 'Subnets', 'Elastic network interface (ENI)': 'Elastic Network Interfaces',
  'Route table': 'Route tables', 'Internet Gateway': 'Internet Gateway', 'NAT Gateway': 'NAT Gateway', 'Elastic IP': 'Elastic IP',
  'DNS and Route 53': 'DNS / Route 53', 'Security Group': 'Security Groups', 'Network ACL': 'Network ACLs',
  VPN: 'VPN / Virtual Private Gateway', 'SSH access': 'Public access / SSH',
  'Amazon EBS': 'Storage / volumes', 'Amazon S3, SQS and SNS': 'S3 / SQS / SNS', 'AWS IAM': 'IAM', 'AWS CloudFormation': 'AWS CloudFormation',
};

export const mappings = rawMappings.map(([concept, mechanism, status, marks]) => {
  const resource = mappingResource[concept.en];
  const entry = resource ? resourceStatus[resource] : undefined;
  if (status !== 'resource') return { concept, mechanism, status, resource, marks };
  if (!entry) throw new Error(`Missing runtime status for ${concept.en}`);
  return { concept, mechanism, status: entry.runtime, resource, marks };
});

export type EngineDomain = 'compute' | 'images' | 'linux' | 'security' | 'control';
export const mappingDomain: Record<string, EngineDomain> = {
  'Amazon EC2': 'compute', 'Docker sandbox': 'compute', 'Compute acceleration': 'compute',
  'Amazon Machine Image': 'images', 'Image management': 'images', 'Guest initialization': 'images', 'Amazon EBS': 'images',
  'Amazon VPC': 'linux', Subnet: 'linux', 'Elastic network interface (ENI)': 'linux', 'Route table': 'linux', 'Internet Gateway': 'linux', 'NAT Gateway': 'linux', 'Elastic IP': 'linux', 'DNS and Route 53': 'linux',
  'Security Group': 'security', 'Network ACL': 'security', VPN: 'security', 'SSH access': 'security',
  'Amazon S3, SQS and SNS': 'control', 'AWS IAM': 'control', 'AWS CloudFormation': 'control',
};
export const domainAnchor: Record<EngineDomain, string> = { compute: 'engine-compute', images: 'engine-images', linux: 'engine-linux', security: 'engine-security', control: 'engine-control' };
// Where each catalog service's runtime detail lives in the Infrastructure Engine.
export const serviceDomain: Record<string, EngineDomain> = {
  AMI: 'images', 'Key Pairs': 'security', 'Elastic Network Interfaces': 'linux', 'VPN / Virtual Private Gateway': 'security',
  'EC2-style compute': 'compute', 'Docker sandbox': 'compute', VPC: 'linux', Subnets: 'linux', 'Route tables': 'linux', 'Internet Gateway': 'linux', 'NAT Gateway': 'linux', 'Reachability analysis': 'linux',
  'Elastic IP': 'linux', 'DNS / Route 53': 'linux', 'Public access / SSH': 'security', 'Security Groups': 'security', 'Network ACLs': 'security',
  'Storage / volumes': 'images', 'AWS CloudFormation': 'control', 'S3 / SQS / SNS': 'control', IAM: 'control',
};

export const domainOrder: EngineDomain[] = ['compute', 'images', 'linux', 'security', 'control'];
export const domainTitles: Record<EngineDomain, Localized> = {
  compute: bi('Compute & virtualization', 'コンピュートと仮想化'),
  images: bi('Machine images, storage & guest OS', 'マシンイメージ・ストレージ・ゲストOS'),
  linux: bi('Linux virtual networking', 'Linux仮想ネットワーク'),
  security: bi('Security & connectivity', 'セキュリティと接続性'),
  control: bi('Control plane & AWS services', '制御プレーンとAWSサービス連携'),
};
// Which responsibility cards (by index in `responsibilities`) belong to each domain.
export const domainResponsibilities: Record<EngineDomain, number[]> = { compute: [0, 1], images: [4], linux: [2, 3], security: [5, 6], control: [7, 8, 9] };
