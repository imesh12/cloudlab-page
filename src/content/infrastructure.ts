import { bi, type Localized } from '../i18n';

import { technologyStatuses, resourceStatus, type TechnologyStatus } from './status';
export { technologyStatuses };
export type { TechnologyStatus };

export const infrastructure = {
  title: bi('Infrastructure Engine', 'インフラ基盤・使用技術'),
  intro: bi('How an EC2-style request travels from the management console to a QEMU guest, its disk and its network, in five domains.', '管理コンソールでのインスタンス作成が、QEMUゲスト・仮想ディスク・ネットワークにどう反映されるかを、5つの領域に分けて説明します。'),
  statusNote: bi("Each domain connects a design decision to the technology it depends on. Dashed chips identify options for the next layers of the design.", "領域ごとに、設計方針と基盤技術のつながりを示します。破線のラベルは設計上の候補技術です。"),
  expand: bi("Technology and design details", "基盤技術と設計の詳細"),
  mapping: bi('AWS concept to local technology', 'AWSの概念とローカル技術の対応'),
};

interface Responsibility {
  icon: 'cpu' | 'network' | 'disk' | 'shield' | 'braces' | 'terminal' | 'file';
  title: Localized;
  summary: Localized;
  technologies: readonly string[];
  candidates?: readonly string[];
  details: readonly [TechnologyStatus, Localized][];
}

export const responsibilities: Responsibility[] = [
  {
    icon: 'cpu', title: bi('Compute Engine', 'コンピュート基盤'),
    summary: bi('QEMU hosts guest VMs on Linux. Instance management coordinates their lifecycle.', 'Linuxホスト上でQEMUがゲストVMを実行し、インスタンス管理がライフサイクルを制御します。'),
    technologies: ['QEMU', 'Linux', 'WSL2', 'vCPU', 'RAM'],
    candidates: ['KVM', 'VirtIO'],
    details: [
      ['recorded', bi('QEMU, Linux, WSL2 development and VM lifecycle work. vCPU and memory are instance configuration concepts.', 'QEMU、Linux、WSL2での開発、VMのライフサイクル管理は開発記録にあります。vCPUとメモリはインスタンス構成の項目です。')],
      ['pending-verification', bi("Hardware acceleration and paravirtualized devices are design options. KVM and VirtIO depend on host and guest configuration.", "KVMによるハードウェア高速化やVirtIOデバイスは設計上の選択肢です。採用範囲はホストとゲストの構成に依存します。")],
    ],
  },
  {
    icon: 'network', title: bi('Network Engine', 'ネットワーク基盤'),
    summary: bi('VPC resources describe segments and routes. Linux can provide the interfaces and forwarding underneath.', 'VPCリソースでネットワーク区画と経路を定義します。インターフェースや転送はLinuxの機能で構成できます。'),
    technologies: ['VPC', 'CIDR'],
    candidates: ['Linux Bridge', 'TAP / TUN', 'veth', 'iproute2', 'nftables', 'iptables', 'WireGuard'],
    details: [
      ['recorded', bi('VPC, subnet and gateway metadata, NAT route validation and configured-path evaluation.', 'VPC、サブネット、ゲートウェイのメタデータ、NAT向けルートの検証、構成上の経路評価。')],
      ['pending-verification', bi("Linux bridges, TAP/TUN, veth and namespaces are design options for segments and attachments. iproute2 manages links and routes; nftables, iptables and WireGuard are candidates for filtering or connectivity.", "Linux Bridge、TAP/TUN、veth、ネットワーク名前空間は区画と接続の設計候補です。iproute2はリンクと経路の管理に、nftables、iptables、WireGuardは通信制御や接続に使う候補です。")],
    ],
  },
  {
    icon: 'disk', title: bi('Machine Image Engine', 'マシンイメージ基盤'),
    summary: bi('An AMI-inspired catalog could feed reusable base images into a dedicated disk for each instance.', 'AMIを参考にしたカタログでベースイメージを再利用し、インスタンスごとに専用のディスクを用意する構想です。'),
    technologies: [],
    candidates: ['QCOW2', 'RAW', 'ISO', 'qemu-img', 'cloud-init'],
    details: [
      ['architectural-reference', bi('QCOW2 and RAW represent virtual disks. An ISO is installer media. A per-instance disk holds guest writes.', 'QCOW2とRAWは仮想ディスク形式、ISOはインストールメディアです。ゲストの書き込みはインスタンス専用のディスクに保持します。')],
      ['pending-verification', bi("The console covers the catalog and image selection. Reusable base disks, qemu-img tooling and cloud-init are design options for instance preparation.", "管理画面ではカタログとイメージ選択を扱います。ベースディスクの再利用、qemu-img、cloud-initはインスタンス準備の設計候補です。")],
    ],
  },
  {
    icon: 'shield', title: bi('Security Engine', 'セキュリティ基盤'),
    summary: bi('Separate policy configuration from packet enforcement, and validate resource dependencies before lifecycle changes.', 'ポリシー設定とパケットへの適用を区別し、ライフサイクル操作の前にリソース依存関係を確認します。'),
    technologies: ['Security Groups'],
    details: [
      ['partially-implemented', bi('Security group resource work, dependency validation and a test-state isolation approach are recorded. Coverage of safe lifecycle operations varies.', 'セキュリティグループ関連の開発、依存関係の検証、テスト状態の分離方式は開発記録にあります。安全に操作できる範囲を段階的に広げます。')],
      ['pending-verification', bi("The runtime design applies isolation and firewall rules at the network boundary. Packet enforcement is separate from stored configuration.", "実行時には、ネットワーク境界での分離とファイアウォールルール適用を設計します。パケットへの適用と構成の保存は別の機能です。")],
    ],
  },
  {
    icon: 'braces', title: bi('Management Engine', '管理基盤'),
    summary: bi('The console and management APIs model requests, dependencies and infrastructure state.', '管理コンソールとリソース管理APIで、操作要求、依存関係、インフラの状態を管理します。'),
    technologies: ['Next.js', 'React', 'TypeScript', 'Cloudscape Design System', 'Node.js', 'Git'],
    details: [
      ['recorded', bi('The supplied history includes Next.js, React, TypeScript, Cloudscape Design System, Node.js, resource APIs and infrastructure state management.', 'Next.js、React、TypeScript、Cloudscape Design System、Node.js、リソース管理API、インフラ状態管理は提供された開発記録にあります。')],
    ],
  },
  {
    icon: 'terminal', title: bi('Remote Connectivity', 'リモート接続'),
    summary: bi('Local access workflows define how administrators connect to selected guests. VPN is a separate design area.', '管理者が対象ゲストへ接続するためのローカルアクセスを設計します。VPNは別途検討する設計領域です。'),
    technologies: ['SSH'],
    candidates: ['VPN', 'WireGuard'],
    details: [
      ['recorded', bi('Public access management and SSH forwarding workflows are documented in development history.', '公開アクセス管理とSSH転送のワークフローは開発記録にあります。')],
      ['pending-verification', bi("End-to-end SSH depends on the guest and host network. WireGuard is a candidate for a separate VPN design.", "SSHの到達性はゲストとホストネットワークの構成に依存します。VPNの設計にはWireGuardを候補としています。")],
    ],
  },
  {
    icon: 'file', title: bi('Infrastructure Portability', 'インフラ構成の移植'),
    summary: bi('Map supported resources to Infrastructure as Code for a future local-to-AWS workflow.', '対応するリソースをInfrastructure as Codeに変換し、将来的にローカル設計からAWSへ展開する構想です。'),
    technologies: ['IaC', 'YAML', 'JSON', 'AWS CloudFormation'],
    details: [
      ['planned', bi('Validate supported resource mappings before generating YAML or JSON CloudFormation templates and testing deployment into AWS.', '対応リソースのマッピングを検証した上で、YAMLまたはJSONのCloudFormationテンプレート生成とAWSへの展開を検証する計画です。')],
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
  [
    bi('Amazon EC2', 'Amazon EC2'),
    bi('QEMU, Linux', 'QEMU、Linux'),
    'resource',
    ['QEMU', 'Linux'],
  ],
  [
    bi('Compute acceleration', 'コンピュートの高速化'),
    bi('KVM hardware acceleration', 'KVMハードウェアアクセラレーション'),
    'pending-verification',
    ['KVM'],
  ],
  [
    bi('Amazon Machine Image', 'Amazon Machine Image'),
    bi('Base images and metadata', 'ベースイメージとメタデータ'),
    'architectural-reference',
  ],
  [
    bi('Image management', 'イメージ管理'),
    bi('qemu-img', 'qemu-img'),
    'pending-verification',
  ],
  [
    bi('Guest initialization', 'ゲスト初期化'),
    bi('cloud-init and a compatible data source', 'cloud-initと対応するデータソース'),
    'pending-verification',
  ],
  [
    bi('Amazon EBS', 'Amazon EBS'),
    bi('QEMU virtual block devices and disk images', 'QEMUの仮想ブロックデバイスとディスクイメージ'),
    'resource',
  ],
  [
    bi('Amazon VPC', 'Amazon VPC'),
    bi('Linux virtual networking candidates', 'Linuxの仮想ネットワーク機能を候補に'),
    'resource',
    ['Linux'],
  ],
  [
    bi('Subnet', 'サブネット'),
    bi('Virtual segments, bridge or namespaces', '仮想セグメント、ブリッジや名前空間'),
    'resource',
  ],
  [
    bi('Elastic network interface (ENI)', 'Elastic network interface（ENI）'),
    bi('Guest vNIC and host-side TAP', 'ゲストの仮想NICとホスト側のTAP'),
    'pending-verification',
  ],
  [
    bi('Route table', 'ルートテーブル'),
    bi("Linux routing concepts; host route application is a runtime concern", "Linuxルーティングの考え方。ホストへの経路適用は実行時の機能"),
    'resource',
  ],
  [
    bi('Internet Gateway', 'Internet Gateway'),
    bi('Host uplink and IP forwarding concepts', 'ホストの外部接続とIP転送の考え方'),
    'resource',
  ],
  [
    bi('NAT Gateway', 'NAT Gateway'),
    bi("Linux NAT as a possible runtime mechanism", "実行方式の候補としてのLinux NAT"),
    'resource',
  ],
  [
    bi('Security Group', 'セキュリティグループ'),
    bi('Firewall policy, nftables or iptables as candidates', 'ファイアウォールポリシー。候補はnftablesやiptables'),
    'resource',
  ],
  [
    bi('VPN', 'VPN'),
    bi('WireGuard as a candidate', 'WireGuardを候補に検討'),
    'resource',
    ['WireGuard'],
  ],
  [
    bi('SSH access', 'SSHアクセス'),
    bi('SSH, local port forwarding', 'SSH、ローカルポート転送'),
    'resource',
  ],
  [
    bi('AWS CloudFormation', 'AWS CloudFormation'),
    bi('YAML or JSON, Infrastructure as Code', 'YAMLまたはJSON、Infrastructure as Code'),
    'resource',
  ],
];

export const mappingColumns = [
  bi('AWS concept', 'AWSの参照概念'),
  bi('Underlying mechanism', '技術・仕組み'),
  bi('Runtime scope', '実行時の範囲'),
] as const;

export const mappingResource: Partial<Record<string, string>> = {
  'Amazon EC2': 'EC2-style compute', 'Amazon Machine Image': 'AMI', 'Amazon VPC': 'VPC',
  Subnet: 'Subnets', 'Elastic network interface (ENI)': 'Elastic Network Interfaces',
  'Route table': 'Route tables', 'Internet Gateway': 'Internet Gateway', 'NAT Gateway': 'NAT Gateway',
  'Security Group': 'Security Groups', VPN: 'VPN / Virtual Private Gateway', 'SSH access': 'Public access / SSH',
  'Amazon EBS': 'Storage / volumes', 'AWS CloudFormation': 'AWS CloudFormation',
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
  'Amazon EC2': 'compute', 'Compute acceleration': 'compute',
  'Amazon Machine Image': 'images', 'Image management': 'images', 'Guest initialization': 'images', 'Amazon EBS': 'images',
  'Amazon VPC': 'linux', Subnet: 'linux', 'Elastic network interface (ENI)': 'linux', 'Route table': 'linux', 'Internet Gateway': 'linux', 'NAT Gateway': 'linux',
  'Security Group': 'security', VPN: 'security', 'SSH access': 'security',
  'AWS CloudFormation': 'control',
};
export const domainAnchor: Record<EngineDomain, string> = { compute: 'engine-compute', images: 'engine-images', linux: 'engine-linux', security: 'engine-security', control: 'engine-control' };
// Where each catalog service's runtime detail lives in the Infrastructure Engine.
export const serviceDomain: Record<string, EngineDomain> = {
  AMI: 'images', 'Key Pairs': 'security', 'Elastic Network Interfaces': 'linux', 'Virtual Private Gateway': 'security',
  'EC2-style compute': 'compute', VPC: 'linux', Subnets: 'linux', 'Route tables': 'linux', 'Internet Gateway': 'linux', 'NAT Gateway': 'linux', 'Reachability analysis': 'linux',
  'Elastic IP': 'security', 'Public access / SSH': 'security', 'Security Groups': 'security', 'VPN / Virtual Private Gateway': 'security',
  'Storage / volumes': 'images', 'AWS CloudFormation': 'control',
};

export const domainOrder: EngineDomain[] = ['compute', 'images', 'linux', 'security', 'control'];
export const domainTitles: Record<EngineDomain, Localized> = {
  compute: bi('Compute & virtualization', 'コンピュートと仮想化'),
  images: bi('Machine images & guest OS', 'マシンイメージとゲストOS'),
  linux: bi('Linux virtual networking', 'Linux仮想ネットワーク'),
  security: bi('Security & connectivity', 'セキュリティと接続性'),
  control: bi('Control plane & management', '制御プレーンと管理'),
};
// Which responsibility cards (by index in `responsibilities`) belong to each domain.
export const domainResponsibilities: Record<EngineDomain, number[]> = { compute: [0], images: [2], linux: [1], security: [3, 5], control: [4, 6] };
