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
  systemIntro: bi("The current design separates console actions, resource state and runtime behavior so a change can be traced from request to execution.", "現在の設計では、管理操作、リソースの状態、実行時の動作を分け、要求から実行まで構成変更を追えるようにしています。"),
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
