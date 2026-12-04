import { bi } from '../i18n';

export const layers = [
  ['monitor', bi('Management console', '管理コンソール'), bi('Presentation layer', 'プレゼンテーション層'), bi('An administrator works through a browser. Next.js, React, TypeScript and Cloudscape support AWS-inspired management workflows.', '管理者はブラウザーから操作します。Next.js、React、TypeScript、Cloudscapeで、AWSを参考にした管理フローを構成します。')],
  ['braces', bi('Management APIs', 'インフラ管理API'), bi('Management API layer', '管理API層'), bi('Resource operations validate input and relationships, then coordinate lifecycle actions.', 'リソース操作では入力と関連付けを検証し、ライフサイクル処理を調整します。')],
  ['layers', bi('Control plane & state', '制御プレーン・状態管理'), bi('Control plane', '制御プレーン'), bi('Handle resource configuration, infrastructure state, dependencies and configuration evaluation.', 'リソース構成、インフラ状態、依存関係、構成の評価を扱います。')],
  ['server', bi('Compute runtime', 'コンピュート実行環境'), bi('Data plane · compute', 'データプレーン・コンピュート'), bi('QEMU VMs, virtual disks and instance state form the compute data plane.', 'QEMU仮想マシン、仮想ディスク、インスタンスの状態をコンピュート実行層で扱います。')],
  ['network', bi('Network runtime', 'ネットワーク実行環境'), bi('Data plane · network', 'データプレーン・ネットワーク'), bi('Virtual networks, routes, traffic, runtime connectivity and security enforcement where supported.', '仮想ネットワーク、経路、通信、実行時の接続性、対応範囲でのセキュリティルール適用を扱います。')],
  ['terminal', bi('Linux / WSL2 / host', 'Linux / WSL2 / ホスト'), bi('Host infrastructure', 'ホスト基盤'), bi('Linux and the recorded WSL2 development environment provide local compute, storage and networking for QEMU.', 'Linuxおよび開発記録にあるWSL2環境が、QEMU向けのローカル計算資源、ストレージ、ネットワークを提供します。')],
] as const;

export const architecture = {
  system: bi('System architecture', 'システムアーキテクチャ'),
  systemIntro: bi("The design separates console actions, resource state and runtime behavior so a change can be traced from request to execution.", "設計では、管理操作、リソースの状態、実行時の動作を分け、要求から実行まで構成変更を追えるようにしています。"),
  systemAlt: bi('Administrator and console feed management APIs and control-plane state. Compute and network runtimes share the local host.', '管理者がコンソールを操作し、管理APIを経由して制御プレーンの状態を管理します。コンピュートとネットワークの実行環境はローカルホストを共有します。'),
  administrator: bi('Administrator / browser', '管理者 / ブラウザー'),
  runtime: bi('Infrastructure runtime', 'インフラ実行環境'),
  compute: bi('Compute architecture', 'コンピュートアーキテクチャ'),
  computeAlt: bi('Instance management coordinates QEMU on a local host. Two Linux guests have virtual interfaces and disks.', 'ローカルホスト上でインスタンス管理がQEMUを制御し、2台のLinuxゲストに仮想NICとディスクが関連付けられます。'),
  computeBody: bi("An instance ID links CPU and memory settings, virtual disks and network interfaces to VM state. SSH depends on guest readiness and the host network. Supported profiles, disk operations and state transitions are separate parts of the compute design.", "インスタンスIDで、CPU・メモリの設定、仮想ディスク、仮想NICを仮想マシンの状態にひも付けます。SSH接続にはゲストの起動とホスト側のネットワークが必要です。構成プロファイル、ディスク操作、状態遷移はそれぞれ設計対象です。"),
  network: bi('Network architecture', 'ネットワークアーキテクチャ'),
  networkAlt: bi('Example VPC with public and private subnets. Each contains an EC2-style VM and security group. The public route uses the internet gateway and the private route references NAT.', '例示VPCにパブリック・プライベートサブネットがあり、それぞれEC2型VMとセキュリティグループを含みます。公開側のルートはInternet Gateway、非公開側はNATを参照します。'),
  networkBody: bi("The example places a public NAT Gateway in a public subnet. Route evaluation works from gateway and subnet metadata. Linux packet forwarding and address translation are separate runtime capabilities.", "パブリックサブネットにNAT Gatewayを置く構成例です。経路はゲートウェイとサブネットのメタデータから評価します。Linuxによるパケット転送とアドレス変換は別の実行時機能です。"),
  examples: bi('Illustrative CIDRs and routes', '説明用のCIDR・ルート例'),
  publicSubnet: bi('Public subnet', 'パブリックサブネット'),
  privateSubnet: bi('Private subnet', 'プライベートサブネット'),
  publicRoutes: bi('Public route table', 'パブリックルートテーブル'),
  privateRoutes: bi('Private route table', 'プライベートルートテーブル'),
  external: bi('External network', '外部ネットワーク'),
  cloudlabLocal: bi('CloudLab local infrastructure', 'CloudLab ローカル基盤'),
  security: bi('Security architecture', 'セキュリティアーキテクチャ'),
  securityBody: bi('Network isolation starts with explicit boundaries and narrowly scoped inbound and outbound rules. Management safeguards check ownership, state and dependencies before changes. Test-state isolation and dry-run cleanup protect operational state during development.', 'ネットワーク分離の出発点は、境界を明確にし、入出力ルールを必要最小限に絞ることです。変更前には所属、状態、依存関係を確認します。テスト状態の分離とクリーンアップのドライランで、開発中に運用状態へ影響を与えないようにします。'),
  configValidation: bi('Configuration validation', '構成上の検証'),
  configBody: bi('Check rule definitions, direction, association, resource scope and dependencies.', 'ルールの定義と方向、関連付け、対象範囲、依存関係を確認します。'),
  enforcement: bi('Runtime enforcement', '実行時のルール適用'),
  enforcementBody: bi("The runtime design covers allow and deny behavior and connection tracking on live interfaces. Stored security group policy is the input to enforcement.", "実行時の設計では、稼働中のインターフェースで通信の許可・拒否と接続の追跡を扱います。保存したセキュリティグループのポリシーが、その適用処理の入力になります。"),
  securityAlt: bi('The management plane associates policy with the virtual interface used by the guest VM.', '管理プレーンから、仮想マシンが使用する仮想インターフェースにポリシーを関連付けます。'),
  inbound: bi('Illustrative inbound rules', 'インバウンドルールの例'),
  trusted: bi('Trusted administrator', '信頼済みの管理者'),
  authorized: bi('Authorized source', '許可された接続元'),
  lifecycle: bi('Infrastructure resource lifecycle', 'インフラリソースのライフサイクル'),
  lifecycleAlt: bi('VPC dependencies include subnets and instances, route tables and associations, security groups and associations, and both gateway types.', 'VPCにはサブネットとインスタンス、ルートテーブルと関連付け、セキュリティグループと関連付け、2種類のゲートウェイが依存します。'),
  lifecycleBody: bi("A change can invalidate child resources and routes. The lifecycle design checks ownership, relationships and state, then uses a dry-run plan to review deletion impact before any changes.", "構成変更によって配下のリソースや経路が無効になることがあります。ライフサイクルの設計では、所属、依存関係、状態を確認し、削除前にはドライランで影響を把握します。"),
};

export const computeFlow = [
  bi('Select instance configuration', 'インスタンス構成を選択'), bi('Validate resources', 'リソースを検証'),
  bi('Create instance metadata', 'インスタンス情報を作成'), bi('Prepare VM resources', '仮想マシンの資源を準備'),
  bi('Start QEMU VM', 'QEMU仮想マシンを起動'), bi('Configure connectivity', '接続を設定'),
  bi('Manage running instance', '稼働中のインスタンスを管理'), bi('Stop / restart / terminate', '停止・再起動・終了'),
];

export const networkFlow = [
  bi('Resolve subnet and associated route table', 'サブネットと関連ルートテーブルを特定'),
  bi('Match destination and required route', '宛先と必要なルートを照合'),
  bi('Verify target existence and state', 'ターゲットの存在と状態を確認'),
  bi('Check VPC and subnet consistency', 'VPCとサブネットの整合性を確認'),
  bi('Confirm gateway attachment and report path evaluation', 'ゲートウェイのアタッチ状態を確認し、経路の評価結果を提示'),
];

const chips = (...items: string[]) => items;
export const core = {
  badge: bi('Version 1 design', 'Version 1の設計'),
  title: bi('CloudLab Version 1 core architecture', 'CloudLab Version 1のコアアーキテクチャ'),
  intro: bi('One console and one control plane drive four independent execution paths: native virtual machines, native Linux networking, Docker sandboxes and LocalStack-backed AWS services. CloudLab is not a front end for any single backend.', '1つのコンソールと1つの制御プレーンが、4つの独立した実行経路（ネイティブ仮想マシン、ネイティブLinuxネットワーク、Dockerサンドボックス、LocalStack連携のAWSサービス）を制御します。CloudLabは、特定のバックエンドの操作画面にとどまりません。'),
  caption: bi('Conceptual Version 1 architecture. The components describe the selected design and existing work. Release acceptance is tracked separately.', 'Version 1の概念アーキテクチャ。構成要素は、採用した設計と既存の実装を示します。リリース判定は別に管理します。'),
  link: bi('Explore the infrastructure engines', 'インフラ基盤の詳細を見る'),
  targetLink: bi('See the long-term target architecture', '長期の目標アーキテクチャを見る'),
  tiers: [
    { icon: 'monitor', title: bi('Management console', '管理コンソール'), chips: chips('Next.js 16', 'React', 'TypeScript', 'AWS Cloudscape Design System'), note: bi('AWS-style workflows for resources, images and networks', 'リソース、イメージ、ネットワークのためのAWS形式の操作画面') },
    { icon: 'braces', title: bi('Custom control plane', '独自の制御プレーン'), chips: chips('Node.js', 'TypeScript', 'REST APIs'), note: bi('Resource management · authorization · resource state · lifecycle orchestration', 'リソース管理・認可・リソース状態・ライフサイクル制御') },
  ],
  paths: [
    { id: 'vm', icon: 'server', title: bi('Native VM engine', 'ネイティブVMエンジン'), chips: chips('QEMU/KVM', 'QMP', 'cloud-init', 'SSH keys', 'QCOW2', 'RAW', 'qemu-img'), note: bi('VM lifecycle management on full guest operating systems', 'ゲストOSを実行するVMのライフサイクル管理') },
    { id: 'network', icon: 'network', title: bi('Native network infrastructure', 'ネイティブネットワーク基盤'), chips: chips('Python network broker', 'Network namespaces', 'Netlink', 'Linux bridges', 'TAP', 'veth', 'nftables', 'conntrack', 'IPAM'), note: bi('Isolated VPCs, routing and policy evaluation', '分離されたVPC、ルーティング、ポリシー評価') },
    { id: 'docker', icon: 'boxes', title: bi('Docker sandbox engine', 'Dockerサンドボックスエンジン'), chips: chips('Docker Engine'), note: bi('Container sandbox workloads on an execution path separate from QEMU VM networking', 'QEMU VMのネットワークとは別の実行経路で動く、コンテナのサンドボックス') },
    { id: 'aws', icon: 'cloud', title: bi('AWS service integration', 'AWSサービス連携'), chips: chips('LocalStack', 'AWS SDK for JavaScript', 'S3', 'SQS', 'SNS'), note: bi('Supported local AWS service endpoints', '対応するローカルのAWSサービスエンドポイント') },
  ],
  host: { title: bi('Infrastructure host', 'インフラホスト'), chips: [bi('Linux', 'Linux'), bi('Local hardware', 'ローカルのハードウェア'), bi('CPU', 'CPU'), bi('Memory', 'メモリ'), bi('Persistent storage', '永続ストレージ'), bi('Networking', 'ネットワーク')] },
} as const;
