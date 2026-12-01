import { bi, type Localized } from '../i18n';

export const technologyStatuses = {
  recorded: bi('Recorded in development history', '開発履歴で確認済み'),
  'partially-implemented': bi('Partially implemented', '一部実装済み'),
  'pending-verification': bi('Pending verification', '実装確認待ち'),
  'architectural-reference': bi('Architectural reference', '関連技術'),
  planned: bi('Planned', '開発予定'),
} as const;
export type TechnologyStatus = keyof typeof technologyStatuses;

export const infrastructure = {
  title: bi('Infrastructure Engine', 'インフラ基盤・使用技術'),
  intro: bi('Follow an EC2-style request from the management console to a QEMU guest, its disk and its network.', 'EC2を参考にしたインスタンス作成が、管理コンソールからQEMUゲスト、仮想ディスク、ネットワークにつながる仕組みを紹介します。'),
  statusNote: bi('Recorded work comes from the supplied development history. Reference technologies describe possible designs. Dashed technology labels mark candidates whose use needs source or runtime evidence.', '「開発履歴で確認済み」は提供された開発記録に基づきます。「関連技術」は設計の候補です。破線で囲んだ技術は、利用状況をソースや実環境で確認する必要があります。'),
  overview: bi('Technical Overview', '技術概要'),
  overviewIntro: bi('Technical interview topics', '技術面談の項目'),
  interviewSummary: bi('CloudLab is a local infrastructure platform built to explore how cloud resources are provisioned and connected. It models EC2 and VPC workflows with a TypeScript console, QEMU virtual machines, and Linux networking concepts.', 'CloudLabは、クラウドのリソースを作成・接続する仕組みを手元で検証するための基盤です。EC2とVPCを参考に、TypeScriptの管理コンソール、QEMU仮想マシン、Linuxのネットワーク技術を軸に設計しています。'),
  goal: bi('Long-term goal', '長期目標'),
  interviewGoal: bi('Validate local resource definitions and export supported configurations to AWS CloudFormation.', 'ローカルで定義したリソースを検証し、対応する構成をAWS CloudFormation向けに出力する。'),
  expand: bi('Technology and verification details', '使用技術と確認状況の詳細'),
  mapping: bi('How AWS Concepts Map to Local Infrastructure', 'AWSサービスとローカル基盤技術の対応'),
  mappingIntro: bi('AWS operates managed services. CloudLab implements or targets selected comparable behaviors with local building blocks, each with its own scope and verification needs.', 'AWSはマネージドサービスとして機能を提供します。CloudLabでは、対応する機能の一部をローカル技術の組み合わせで実装、または設計対象としています。対象範囲と確認状況は項目ごとに異なります。'),
};

export const technicalLinks = [
  ['overview', 'layers', bi('Project overview', 'プロジェクト概要')],
  ['infrastructure-engine', 'cpu', infrastructure.title],
  ['compute', 'server', bi('EC2 & virtualization', 'EC2・仮想化')],
  ['operating-systems', 'disk', bi('AMI & operating systems', 'AMI・ゲストOS')],
  ['linux-networking', 'network', bi('Linux networking', 'Linuxネットワーク')],
  ['security', 'shield', bi('Security', 'セキュリティ')],
  ['aws-comparison', 'layers', bi('AWS comparison', 'AWSとの比較')],
  ['system', 'boxes', bi('System architecture', 'システムアーキテクチャ')],
  ['engineering', 'braces', bi('Engineering challenges', '技術課題と設計判断')],
] as const;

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
      ['pending-verification', bi('KVM hardware acceleration, VirtIO device models and accepted CPU/memory profiles depend on host and guest configuration.', 'KVMハードウェアアクセラレーション、VirtIOのデバイス構成、vCPU・メモリの対応プロファイルは、ホストとゲストの条件を含めて要確認です。')],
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
      ['partially-implemented', bi('Security group resource work, dependency validation and a test-state isolation approach are recorded. Coverage of safe lifecycle operations varies.', 'セキュリティグループ関連の開発、依存関係の検証、テスト状態の分離方式は開発記録にあります。安全なライフサイクル操作の対象範囲は要確認です。')],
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
      ['pending-verification', bi('End-to-end SSH reachability, VPN integration and WireGuard tunnel operation still need testing.', 'SSHのエンドツーエンド到達性、VPN連携、WireGuardトンネル動作は要検証です。')],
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
  status: TechnologyStatus,
  marks?: readonly string[],
];
export const mappings: Mapping[] = [
  [
    bi('Amazon EC2', 'Amazon EC2'),
    bi('Manage locally hosted Linux guests', 'ローカルのLinuxゲストを管理'),
    bi('QEMU, Linux', 'QEMU、Linux'),
    bi('Provision vCPU, memory and VM lifecycle', 'vCPU・メモリの割り当てとVMのライフサイクル管理'),
    'recorded',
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
    'pending-verification',
  ],
  [
    bi('Amazon VPC', 'Amazon VPC'),
    bi('Model CIDR ranges and resource ownership', 'CIDR範囲とリソースの所属を管理'),
    bi('Linux virtual networking candidates', 'Linuxの仮想ネットワーク機能を候補に'),
    bi('Define an isolated network boundary', 'ネットワークの分離境界を定義'),
    'partially-implemented',
    ['Linux'],
  ],
  [
    bi('Subnet', 'サブネット'),
    bi('Model address ranges and guest placement', 'アドレス範囲とゲスト配置を管理'),
    bi('Virtual segments, bridge or namespaces', '仮想セグメント、ブリッジや名前空間'),
    bi('Group endpoints within a VPC', 'VPC内の接続先を区画化'),
    'partially-implemented',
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
    bi('Linux routing concepts; kernel rules need verification', 'Linuxルーティングの考え方。カーネルへの反映は要確認'),
    bi('Decide the next hop for a destination', '宛先ごとの次ホップを選定'),
    'partially-implemented',
  ],
  [
    bi('Internet Gateway', 'Internet Gateway'),
    bi('Model attachment and external route eligibility', 'アタッチ状態と外部経路の条件を管理'),
    bi('Host uplink and IP forwarding concepts', 'ホストの外部接続とIP転送の考え方'),
    bi('Evaluate potential external connectivity', '外部ネットワークへの接続可否を評価'),
    'partially-implemented',
  ],
  [
    bi('NAT Gateway', 'NAT Gateway'),
    bi('Validate NAT metadata, route targets and outbound reachability', 'NATメタデータ、ルートターゲット、外向き到達性を評価'),
    bi('Linux NAT is a possible runtime mechanism; forwarding is unverified', 'Linux NATは実行方式の候補。パケット転送は未確認'),
    bi('Evaluate configured egress independently of packet translation', 'パケット変換とは別に、構成上の外向き経路を評価'),
    'partially-implemented',
  ],
  [
    bi('Security Group', 'セキュリティグループ'),
    bi('Model policy and resource associations', 'ポリシーとリソースの関連付けを管理'),
    bi('Firewall policy, nftables or iptables as candidates', 'ファイアウォールポリシー。候補はnftablesやiptables'),
    bi('Define allowed traffic; validate enforcement separately', '許可する通信を定義し、適用を別途検証'),
    'partially-implemented',
  ],
  [
    bi('VPN', 'VPN'),
    bi('Explore local encrypted tunnel integration', 'ローカルの暗号化トンネル連携を検討'),
    bi('WireGuard as a candidate', 'WireGuardを候補に検討'),
    bi('Connect networks across an external link', '外部回線を介してネットワークを接続'),
    'pending-verification',
    ['WireGuard'],
  ],
  [
    bi('SSH access', 'SSHアクセス'),
    bi('Track local public access and SSH forwarding workflows', 'ローカルの公開アクセスとSSH転送を管理'),
    bi('SSH, local port forwarding', 'SSH、ローカルポート転送'),
    bi('Administer guests remotely where supported', '対応ゲストをリモート管理'),
    'recorded',
  ],
  [
    bi('AWS CloudFormation', 'AWS CloudFormation'),
    bi('Plan export of validated local resource definitions', '検証したローカルリソース定義の出力を計画'),
    bi('YAML or JSON, Infrastructure as Code', 'YAMLまたはJSON、Infrastructure as Code'),
    bi('Prepare supported resources for future deployment into AWS', '対応リソースを将来AWSに展開'),
    'planned',
  ],
];

export const mappingColumns = [
  bi('AWS service / resource', 'AWSサービス・リソース'),
  bi('CloudLab approach', 'CloudLabの設計'),
  bi('Underlying technology', '基盤技術'),
  bi('Technical purpose', '技術的な目的'),
  bi('Verification status', '確認状況'),
] as const;
