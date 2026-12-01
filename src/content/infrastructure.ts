import { bi, type Localized } from '../i18n';

import { technologyStatuses, resourceStatus, type TechnologyStatus } from './status';
export { technologyStatuses };
export type { TechnologyStatus };

export const infrastructure = {
  title: bi('Infrastructure Engine', 'インフラ基盤・使用技術'),
  intro: bi('How an EC2-style request travels from the management console to a QEMU guest, its disk and its network, in five domains.', '管理コンソールでのインスタンス作成が、QEMUゲスト・仮想ディスク・ネットワークにどう反映されるかを、5つの領域に分けて説明します。'),
  statusNote: bi('Statuses follow the shared legend under Services. Dashed labels are candidate technologies that need source or runtime evidence.', 'ステータスの定義は「サービス」の凡例と共通です。破線のラベルは、ソースや実環境での確認が必要な候補技術です。'),
  expand: bi('Technology and verification details', '使用技術と確認状況の詳細'),
  mapping: bi('AWS concept to local technology', 'AWSの概念とローカル技術の対応'),
  mappingIntro: bi("Each row names the AWS concept, CloudLab's approach, the underlying technology and its runtime status.", 'AWSの概念ごとに、CloudLabの方針、基盤となる技術、実行時の確認状況を示します。'),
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
      ['pending-verification', bi('KVM hardware acceleration, VirtIO device models and accepted CPU/memory profiles depend on host and guest configuration.', 'KVMハードウェアアクセラレーション、VirtIOのデバイス構成、vCPU・メモリの対応プロファイルは、ホストとゲストの条件を含めて確認が必要です。')],
    ],
  },
  {
    icon: 'network', title: bi('Network Engine', 'ネットワーク基盤'),
    summary: bi('VPC resources describe segments and routes. Linux can provide the interfaces and forwarding underneath.', 'VPCリソースでネットワーク区画と経路を定義します。インターフェースや転送はLinuxの機能で構成できます。'),
    technologies: ['VPC', 'CIDR'],
    candidates: ['Linux Bridge', 'TAP / TUN', 'veth', 'iproute2', 'nftables', 'iptables', 'WireGuard'],
    details: [
      ['recorded', bi('VPC, subnet and gateway metadata, NAT route validation and configured-path evaluation.', 'VPC、サブネット、ゲートウェイのメタデータ、NAT向けルートの検証、構成上の経路評価。')],
      ['pending-verification', bi('Linux Bridge, TAP/TUN, veth, network namespaces, iproute2, nftables, iptables and WireGuard. Kernel IP routing and forwarding need host-level evidence.', 'Linux Bridge、TAP/TUN、veth、ネットワーク名前空間、iproute2、nftables、iptables、WireGuard。カーネルのIPルーティングとIP転送はホスト側で確認が必要です。')],
    ],
  },
  {
    icon: 'disk', title: bi('Machine Image Engine', 'マシンイメージ基盤'),
    summary: bi('An AMI-inspired catalog could feed reusable base images into a dedicated disk for each instance.', 'AMIを参考にしたカタログでベースイメージを再利用し、インスタンスごとに専用のディスクを用意する構想です。'),
    technologies: [],
    candidates: ['QCOW2', 'RAW', 'ISO', 'qemu-img', 'cloud-init'],
    details: [
      ['architectural-reference', bi('QCOW2 and RAW represent virtual disks. An ISO is installer media. A per-instance disk holds guest writes.', 'QCOW2とRAWは仮想ディスク形式、ISOはインストールメディアです。ゲストの書き込みはインスタンス専用のディスクに保持します。')],
      ['pending-verification', bi('Catalog implementation, reusable base images, qemu-img operations and cloud-init guest initialization need source and boot verification.', 'カタログ、ベースイメージの再利用、qemu-imgによる操作、cloud-initでのゲスト初期化は、ソースと起動動作の確認が必要です。')],
    ],
  },
  {
    icon: 'shield', title: bi('Security Engine', 'セキュリティ基盤'),
    summary: bi('Separate policy configuration from packet enforcement, and validate resource dependencies before lifecycle changes.', 'ポリシー設定とパケットへの適用を区別し、ライフサイクル操作の前にリソース依存関係を確認します。'),
    technologies: ['Security Groups', 'CLOUDLAB_STATE_DIR'],
    details: [
      ['partially-implemented', bi('Security group resource work, dependency validation and a test-state isolation approach are recorded. Coverage of safe lifecycle operations varies.', 'セキュリティグループ関連の開発、依存関係の検証、テスト状態の分離方式は開発記録にあります。安全なライフサイクル操作の対象範囲は確認が必要です。')],
      ['pending-verification', bi('Network isolation, firewall rule enforcement and packet filtering require dedicated runtime tests.', 'ネットワーク分離、ファイアウォールルールの適用、パケットフィルタリングは実環境でのテストが必要です。')],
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
    summary: bi('Local access workflows connect administrators to selected guests. VPN is a separate design area.', 'ローカルのアクセス管理を通じて管理者が対象ゲストに接続します。VPNは別途検討する設計領域です。'),
    technologies: ['SSH'],
    candidates: ['VPN', 'WireGuard'],
    details: [
      ['recorded', bi('Public access management and SSH forwarding workflows are documented in development history.', '公開アクセス管理とSSH転送のワークフローは開発記録にあります。')],
      ['pending-verification', bi('End-to-end SSH reachability, VPN integration and WireGuard tunnel operation still need testing.', 'SSHのエンドツーエンド到達性、VPN連携、WireGuardトンネル動作は確認が必要です。')],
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
  approach: Localized,
  technology: Localized,
  purpose: Localized,
  status: TechnologyStatus | 'resource',
  marks?: readonly string[],
];
const rawMappings: Mapping[] = [
  [
    bi('Amazon EC2', 'Amazon EC2'),
    bi('Manage locally hosted Linux guests', 'ローカルのLinuxゲストを管理'),
    bi('QEMU, Linux', 'QEMU、Linux'),
    bi('Provision vCPU, memory and VM lifecycle', 'vCPU・メモリの割り当てとVMのライフサイクル管理'),
    'resource',
    ['QEMU', 'Linux'],
  ],
  [
    bi('Compute acceleration', 'コンピュートの高速化'),
    bi('Evaluate host CPU acceleration', 'ホストCPUによる高速化を検証'),
    bi('KVM hardware acceleration', 'KVMハードウェアアクセラレーション'),
    bi('Accelerate compatible guest execution', '対応ゲストの実行を高速化'),
    'pending-verification',
    ['KVM'],
  ],
  [
    bi('Amazon Machine Image', 'Amazon Machine Image'),
    bi('Design a reusable local machine image catalog', '再利用可能なローカルイメージカタログを設計'),
    bi('Base images and metadata', 'ベースイメージとメタデータ'),
    bi('Select a repeatable boot source', '再現可能な起動元を選択'),
    'architectural-reference',
  ],
  [
    bi('Image management', 'イメージ管理'),
    bi('Evaluate disk inspection, creation and conversion', 'ディスクの確認・作成・変換を検討'),
    bi('qemu-img', 'qemu-img'),
    bi('Prepare local disk images offline', '仮想ディスクをオフラインで準備'),
    'pending-verification',
  ],
  [
    bi('Guest initialization', 'ゲスト初期化'),
    bi('Evaluate first-boot settings for compatible images', '対応イメージの初回起動設定を検証'),
    bi('cloud-init and a compatible data source', 'cloud-initと対応するデータソース'),
    bi('Apply hostname, user and access settings', 'ホスト名・ユーザー・アクセス設定を適用'),
    'pending-verification',
  ],
  [
    bi('Amazon EBS', 'Amazon EBS'),
    bi('Evaluate local per-instance block storage', 'インスタンス単位のローカルブロックストレージを検討'),
    bi('QEMU virtual block devices and disk images', 'QEMUの仮想ブロックデバイスとディスクイメージ'),
    bi('Store guest filesystem data', 'ゲストのファイルシステムを保持'),
    'resource',
  ],
  [
    bi('Amazon VPC', 'Amazon VPC'),
    bi('Model CIDR ranges and resource ownership', 'CIDR範囲とリソースの所属を管理'),
    bi('Linux virtual networking candidates', 'Linuxの仮想ネットワーク機能を候補に'),
    bi('Define an isolated network boundary', 'ネットワークの分離境界を定義'),
    'resource',
    ['Linux'],
  ],
  [
    bi('Subnet', 'サブネット'),
    bi('Model address ranges and guest placement', 'アドレス範囲とゲスト配置を管理'),
    bi('Virtual segments, bridge or namespaces', '仮想セグメント、ブリッジや名前空間'),
    bi('Group endpoints within a VPC', 'VPC内の接続先を区画化'),
    'resource',
  ],
  [
    bi('Elastic network interface (ENI)', 'Elastic network interface（ENI）'),
    bi('Evaluate guest and host interface attachment', 'ゲストとホストのインターフェース接続を検討'),
    bi('Guest vNIC and host-side TAP', 'ゲストの仮想NICとホスト側のTAP'),
    bi('Connect a guest to a virtual segment', 'ゲストを仮想セグメントに接続'),
    'pending-verification',
  ],
  [
    bi('Route table', 'ルートテーブル'),
    bi('Validate destinations and target relationships', '宛先とターゲットの関係を検証'),
    bi('Linux routing concepts; kernel rules need verification', 'Linuxルーティングの考え方。カーネルへの反映は確認が必要'),
    bi('Decide the next hop for a destination', '宛先ごとの次ホップを選定'),
    'resource',
  ],
  [
    bi('Internet Gateway', 'Internet Gateway'),
    bi('Model attachment and external route eligibility', 'アタッチ状態と外部経路の条件を管理'),
    bi('Host uplink and IP forwarding concepts', 'ホストの外部接続とIP転送の考え方'),
    bi('Evaluate potential external connectivity', '外部ネットワークへの接続可否を評価'),
    'resource',
  ],
  [
    bi('NAT Gateway', 'NAT Gateway'),
    bi('Validate NAT metadata, route targets and outbound reachability', 'NATメタデータ、ルートターゲット、外向き到達性を評価'),
    bi('Linux NAT is a possible runtime mechanism; forwarding is unverified', 'Linux NATは実行方式の候補。パケット転送は未確認'),
    bi('Evaluate configured egress independently of packet translation', 'パケット変換とは別に、構成上の外向き経路を評価'),
    'resource',
  ],
  [
    bi('Security Group', 'セキュリティグループ'),
    bi('Model policy and resource associations', 'ポリシーとリソースの関連付けを管理'),
    bi('Firewall policy, nftables or iptables as candidates', 'ファイアウォールポリシー。候補はnftablesやiptables'),
    bi('Define allowed traffic; validate enforcement separately', '許可する通信を定義し、適用を別途検証'),
    'resource',
  ],
  [
    bi('VPN', 'VPN'),
    bi('Explore local encrypted tunnel integration', 'ローカルの暗号化トンネル連携を検討'),
    bi('WireGuard as a candidate', 'WireGuardを候補に検討'),
    bi('Connect networks across an external link', '外部回線を介してネットワークを接続'),
    'resource',
    ['WireGuard'],
  ],
  [
    bi('SSH access', 'SSHアクセス'),
    bi('Track local public access and SSH forwarding workflows', 'ローカルの公開アクセスとSSH転送を管理'),
    bi('SSH, local port forwarding', 'SSH、ローカルポート転送'),
    bi('Administer guests remotely where supported', '対応ゲストをリモート管理'),
    'resource',
  ],
  [
    bi('AWS CloudFormation', 'AWS CloudFormation'),
    bi('Plan export of validated local resource definitions', '検証したローカルリソース定義の出力を計画'),
    bi('YAML or JSON, Infrastructure as Code', 'YAMLまたはJSON、Infrastructure as Code'),
    bi('Prepare supported resources for future deployment into AWS', '対応リソースを将来AWSに展開'),
    'resource',
  ],
];

export const mappingColumns = [
  bi('AWS service / resource', 'AWSサービス・リソース'),
  bi('CloudLab approach', 'CloudLabの設計'),
  bi('Underlying technology', '基盤技術'),
  bi('Technical purpose', '技術的な目的'),
  bi('Runtime status', '実行時の確認状況'),
] as const;

const mappingResource: Record<string, string> = {'Amazon EC2': 'EC2-style compute', 'Amazon VPC': 'VPC', 'Subnet': 'Subnets', 'Route table': 'Route tables', 'Internet Gateway': 'Internet Gateway', 'NAT Gateway': 'NAT Gateway', 'Security Group': 'Security Groups', 'VPN': 'VPN / Virtual Private Gateway', 'SSH access': 'Public access / SSH', 'Amazon EBS': 'Storage / volumes', 'AWS CloudFormation': 'AWS CloudFormation'};

export type ResolvedMapping = readonly [Localized, Localized, Localized, Localized, TechnologyStatus, (readonly string[])?];
// 'resource' rows take their runtime status from src/content/status.ts, the single source of truth.
export const mappings: ResolvedMapping[] = rawMappings.map(row => {
  const key = mappingResource[row[0].en];
  if (row[4] === 'resource') {
    if (!key || !resourceStatus[key]) throw new Error(`No resource status for mapping "${row[0].en}"`);
    return [row[0], row[1], row[2], row[3], resourceStatus[key].runtime, row[5]] as ResolvedMapping;
  }
  return row as unknown as ResolvedMapping;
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
