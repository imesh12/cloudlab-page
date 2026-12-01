import { bi, type Localized } from '../i18n';

export const statuses = {
  recorded: bi('Implemented in recorded development history', '開発履歴上で実装済み'),
  partial: bi('Partial implementation', '一部実装済み'),
  metadata: bi('Metadata and validation', 'メタデータ・検証機能'),
  developing: bi('Under development', '開発中'),
  planned: bi('Planned', '開発予定'),
  pending: bi('Pending verification', '確認待ち'),
} as const;
export type Status = keyof typeof statuses;

export const categories = {
  compute: bi('Compute', 'コンピューティング'),
  networking: bi('Networking', 'ネットワーク'),
  storage: bi('Storage', 'ストレージ'),
  security: bi('Security and identity', 'セキュリティ・ID'),
  monitoring: bi('Monitoring', '監視'),
  orchestration: bi('Infrastructure orchestration', 'インフラ構成管理'),
  management: bi('Management', '運用管理'),
} as const;
export type Category = keyof typeof categories;

const japaneseServiceNames: Record<string, string> = {
  'EC2-style compute': 'EC2型コンピュート',
  Subnets: 'サブネット',
  'Route tables': 'ルートテーブル',
  'Public access / SSH': '公開アクセス / SSH',
  'Security Groups': 'セキュリティグループ',
  'Reachability analysis': '到達性分析',
  'Storage / volumes': 'ストレージ / ボリューム',
  'Network ACLs': 'ネットワークACL',
  'Advanced IAM': '高度なIAM',
  'CloudWatch-style monitoring': 'CloudWatch型の監視',
  'Cost management': 'コスト管理',
  'Console modernization': 'コンソール改修',
};
export const serviceTitle = (name: string) => bi(name, japaneseServiceNames[name] ?? name);

interface Service {
  name: string;
  category: Category;
  status: Status;
  aws: Localized;
  goal: Localized;
  approach: Localized;
  limit: Localized;
  related: string;
}

export const services: Service[] = [
  {
    name: 'EC2-style compute', category: 'compute', status: 'recorded',
    aws: bi('Amazon EC2 provides virtual servers on AWS-managed physical infrastructure.', 'Amazon EC2は、AWSが管理する物理基盤上で仮想サーバーを提供します。'),
    goal: bi('Provision and manage Linux virtual machines on a local host.', 'ローカルホストでLinux仮想マシンを構築・管理します。'),
    approach: bi('Recorded work connects QEMU lifecycle operations, instance resources, network configuration and SSH workflows.', '開発記録では、QEMUのライフサイクル操作、インスタンス管理、ネットワーク設定、SSH接続を扱っています。'),
    limit: bi('Current runtime coverage, available configurations and state transitions require testing. AWS instance types, AMIs and snapshots are outside verified coverage.', '現在の稼働範囲、構成の選択肢、状態遷移は要検証です。AWS固有のインスタンスタイプ、AMI、スナップショットは確認対象外です。'),
    related: 'Subnets · Security Groups · SSH · Volumes',
  },
  {
    name: 'VPC', category: 'networking', status: 'recorded',
    aws: bi('Amazon VPC supplies isolated virtual networks with configurable address ranges.', 'Amazon VPCは、アドレス範囲を設定できる分離された仮想ネットワークを提供します。'),
    goal: bi('Define the local network and resource ownership boundary.', 'ローカルネットワークとリソース所属の境界を定義します。'),
    approach: bi('The recorded resource model tracks CIDRs, subnet associations and VPC relationships in network management workflows.', '開発記録ではCIDR、サブネットとの関連付け、VPC内のリソース関係をネットワーク管理で扱っています。'),
    limit: bi('Packet-level isolation and host integration need runtime verification.', 'パケットレベルの分離とホスト連携は実行環境で確認が必要です。'),
    related: 'Subnets · Route tables · Gateways',
  },
  {
    name: 'Subnets', category: 'networking', status: 'recorded',
    aws: bi('AWS subnets divide VPC address space and belong to an Availability Zone.', 'AWSのサブネットはVPCのアドレス空間を分割し、アベイラビリティーゾーンに属します。'),
    goal: bi('Define network segments and instance placement within a VPC.', 'VPC内のネットワーク区画とインスタンス配置を定義します。'),
    approach: bi('Model subnet resources, their parent VPC and their relationship to instances and routing.', 'サブネットと所属VPC、インスタンスやルート設定との関係をモデル化します。'),
    limit: bi('Host-side adapters and isolation behavior require testing. Availability Zones are an AWS reference concept.', 'ホスト側のアダプターと分離動作は要検証です。アベイラビリティーゾーンはAWS側の参照概念です。'),
    related: 'VPC · EC2-style compute · Route tables',
  },
  {
    name: 'Route tables', category: 'networking', status: 'recorded',
    aws: bi('VPC route tables map destination ranges to routing targets.', 'VPCのルートテーブルは宛先範囲をルーティング先に対応付けます。'),
    goal: bi('Describe how traffic from a subnet should reach selected destinations.', 'サブネットから対象の宛先までの通信経路を定義します。'),
    approach: bi('Record destination and target type, then validate relationships for Internet Gateway and NAT Gateway targets.', '宛先とターゲット種別を管理し、Internet GatewayやNAT Gatewayとの関係を検証します。'),
    limit: bi('Accepted route definitions indicate valid configuration relationships. Packet forwarding requires runtime tests.', 'ルート定義の受理は構成上の関係が妥当であることを示します。パケット転送は実行環境で要検証です。'),
    related: 'VPC · Subnets · Internet Gateway · NAT Gateway',
  },
  {
    name: 'Internet Gateway', category: 'networking', status: 'recorded',
    aws: bi('An attached Internet Gateway provides an internet routing target for a VPC.', 'Internet GatewayをVPCにアタッチすると、インターネット向けルートのターゲットとして使用できます。'),
    goal: bi('Represent VPC internet access relationships in the local model.', 'VPCからのインターネット接続に必要な関係をモデル化します。'),
    approach: bi('Manage gateway relationships, check attachments and evaluate public routes.', 'ゲートウェイの関連付けとアタッチ状態を管理し、公開経路を評価します。'),
    limit: bi('Host reachability and actual routing behavior require separate tests.', 'ホストからの到達性と実際のルーティング動作は別途検証が必要です。'),
    related: 'VPC · Public subnet · NAT Gateway',
  },
  {
    name: 'Elastic IP', category: 'networking', status: 'recorded',
    aws: bi('AWS Elastic IP addresses are static public IPv4 addresses allocated in AWS.', 'AWSのElastic IPは、AWS環境で割り当てる固定のパブリックIPv4アドレスです。'),
    goal: bi('Model reusable public access associations for local instances.', 'ローカルインスタンス向けに再利用可能な公開アクセスの関連付けを扱います。'),
    approach: bi('Track address-style resources, associations and public-access relationships.', 'アドレスに相当するリソース、その関連付け、公開アクセスとの関係を管理します。'),
    limit: bi('CloudLab models local associations. AWS-owned public IPv4 allocation is outside the scope.', 'CloudLabの対象はローカルの関連付けです。AWS保有のパブリックIPv4アドレスの割り当ては対象外です。'),
    related: 'EC2-style compute · Public access',
  },
  {
    name: 'Public access / SSH', category: 'networking', status: 'recorded',
    aws: bi('Public access in AWS depends on addressing, routes and security policies.', 'AWSでの公開アクセスにはアドレス、経路、セキュリティポリシーの設定が必要です。'),
    goal: bi('Provide controlled connectivity to selected local guests.', '対象のローカルゲストへのアクセスを管理します。'),
    approach: bi('Recorded workflows cover start, stop, repair and local SSH forwarding.', '開始、停止、修復、ローカルSSHポート転送の作業が開発記録にあります。'),
    limit: bi('Forwarding depends on the local host and must be tested end to end.', '転送はローカルホストの構成に依存し、エンドツーエンドでの検証が必要です。'),
    related: 'SSH · Elastic IP · EC2-style compute',
  },
  {
    name: 'NAT Gateway', category: 'networking', status: 'metadata',
    aws: bi('AWS NAT Gateway provides outbound connections for private resources using address translation.', 'AWSのNAT Gatewayは、アドレス変換によりプライベートリソースからの外向き通信を提供します。'),
    goal: bi('Represent NAT resources, route targets and outbound reachability.', 'NATリソース、ルートターゲット、外向きの到達性を扱います。'),
    approach: bi('Recorded work covers metadata, state validation, target checks, VPC consistency and Internet Gateway dependencies.', '開発記録ではメタデータ管理、状態・ターゲット検証、VPCの整合性、Internet Gatewayへの依存関係を扱っています。'),
    limit: bi('Packet translation and forwarding remain unverified. Confirm with outbound runtime tests.', '実際のパケット変換・転送は未確認です。外向き通信の実機テストが必要です。'),
    related: 'Route tables · VPC · Internet Gateway',
  },
  {
    name: 'Security Groups', category: 'security', status: 'partial',
    aws: bi('AWS security groups provide stateful inbound and outbound filtering for associated resources.', 'AWSのセキュリティグループは、関連付けたリソースのインバウンド・アウトバウンド通信をステートフルに制御します。'),
    goal: bi('Model least-privilege policy and resource associations.', '最小権限を意識したルールとリソースの関連付けをモデル化します。'),
    approach: bi('Recorded work covers security group resources. Design considers inbound and outbound rules and stateful behavior.', '開発記録にはセキュリティグループ関連リソースがあります。設計では入出力ルールとステートフルな挙動を扱います。'),
    limit: bi('Association coverage, firewall enforcement and connection tracking require verification.', '関連付けの対象範囲、ファイアウォール適用、接続追跡は要検証です。'),
    related: 'VPC · EC2-style compute · Network interfaces',
  },
  {
    name: 'Reachability analysis', category: 'networking', status: 'metadata',
    aws: bi('VPC Reachability Analyzer evaluates potential paths from network configuration.', 'VPC Reachability Analyzerは、ネットワーク構成から経路上の到達可能性を分析します。'),
    goal: bi('Explain whether selected CloudLab configurations form a potential path.', 'CloudLabの対象構成で経路が成立するかを説明します。'),
    approach: bi('Evaluate subnet routes, target state, VPC consistency and gateway attachments.', 'サブネットのルート、ターゲット状態、VPCの整合性、ゲートウェイのアタッチ状態を評価します。'),
    limit: bi('These results describe configuration. Verify traffic independently with packet-level tests.', '得られる結果は構成上の評価です。実際の通信はパケットレベルのテストで確認します。'),
    related: 'Subnets · Route tables · NAT Gateway · Internet Gateway',
  },
  {
    name: 'VPN / Virtual Private Gateway', category: 'networking', status: 'pending',
    aws: bi('AWS Site-to-Site VPN connects an external network to AWS over encrypted tunnels, including via a virtual private gateway.', 'AWS Site-to-Site VPNは、Virtual Private Gatewayなどを介して外部ネットワークとAWSを暗号化トンネルで接続します。'),
    goal: bi('Explore VPN-related resources and external-network relationships.', 'VPN関連リソースと外部ネットワークの接続関係を検討します。'),
    approach: bi('Review development history for resource definitions and supported relationships.', 'リソース定義と対応する関連付けを開発履歴とソースから確認します。'),
    limit: bi('Tunnel establishment, encryption and operational coverage remain unverified.', 'トンネルの確立、暗号化、運用機能は未確認です。'),
    related: 'VPC · Route tables · External networks',
  },
  {
    name: 'Storage / volumes', category: 'storage', status: 'pending',
    aws: bi('Amazon EBS provides persistent block storage for Amazon EC2.', 'Amazon EBSは、Amazon EC2向けの永続ブロックストレージを提供します。'),
    goal: bi('Manage virtual disk resources as part of local compute lifecycle.', 'ローカルコンピュートのライフサイクルに合わせて仮想ディスクを管理します。'),
    approach: bi('Verify how QEMU disks, instance metadata and persistent storage are associated.', 'QEMUディスク、インスタンスのメタデータ、永続ストレージの対応関係を確認します。'),
    limit: bi('Attach, detach, retention and snapshot behavior require verification. EBS compatibility is unverified.', '接続、切り離し、保持、スナップショットの挙動とEBS互換性は未確認です。'),
    related: 'EC2-style compute · QEMU · Host storage',
  },
];

export const futureServices: Service[] = [
  { name: 'Network ACLs', category: 'security', status: 'planned',
    aws: bi('Stateless subnet-level traffic rules.', 'サブネット単位のステートレスな通信ルール。'),
    goal: bi('Add subnet-level controls.', 'サブネット単位の制御を追加する。'),
    approach: bi('Design ordered policy and evaluate it with security groups.', '優先順位付きのポリシーを設計し、セキュリティグループとの組み合わせを評価する。'),
    limit: bi('Rule evaluation and runtime enforcement are future work.', 'ルール評価と実行時の適用は今後の課題。'), related: 'Subnets · Security Groups' },
  { name: 'VPC Endpoints', category: 'networking', status: 'planned',
    aws: bi('Private paths from VPC resources to supported services.', 'VPCのリソースから対応サービスへプライベート接続を提供。'),
    goal: bi('Model private service access.', 'サービスへのプライベート接続をモデル化する。'),
    approach: bi('Define endpoint resources and route or interface relationships.', 'エンドポイントのリソースと経路・インターフェースの関係を設計する。'),
    limit: bi('Supported endpoint types and service integration are open.', '対応種別とサービス連携は未定。'), related: 'VPC · Route tables' },
  { name: 'Transit Gateway', category: 'networking', status: 'planned',
    aws: bi('A regional hub for network attachments and routing.', 'ネットワークの接続とルーティングを集約するリージョン内のハブ。'),
    goal: bi('Explore hub-and-spoke networking for multiple VPCs.', '複数VPCを対象とするハブ＆スポーク構成を検討する。'),
    approach: bi('Define attachments, routing domains and cross-VPC validation.', 'アタッチメント、ルーティングドメイン、VPC間の整合性を設計する。'),
    limit: bi('Attachment and forwarding support are future work.', 'アタッチと転送の対応は今後の課題。'), related: 'VPC · Route tables' },
  { name: 'Elastic Load Balancing', category: 'orchestration', status: 'planned',
    aws: bi('Distributes traffic across registered targets.', '登録済みターゲットに通信を分散。'),
    goal: bi('Provide local traffic distribution.', 'ローカル環境で負荷分散を行う。'),
    approach: bi('Explore listeners, target groups and health signals.', 'リスナー、ターゲットグループ、ヘルス情報を検討する。'),
    limit: bi('Protocols and supported health checks are open.', '対応プロトコルとヘルスチェックは未定。'), related: 'EC2-style compute · Auto Scaling' },
  { name: 'Auto Scaling', category: 'orchestration', status: 'planned',
    aws: bi('Maintains and adjusts groups of EC2 instances.', 'EC2インスタンスグループを維持し、規模を調整。'),
    goal: bi('Coordinate VM fleet size with operational signals.', '運用状態に応じて仮想マシン群の規模を調整する。'),
    approach: bi('Explore desired capacity, replacement and host resource limits.', '希望容量、インスタンス置換、ホスト上限を検討する。'),
    limit: bi('Automated scaling policies and runtime integration are future work.', '自動スケーリングポリシーと実行環境連携は今後の課題。'), related: 'EC2-style compute · Monitoring' },
  { name: 'Advanced IAM', category: 'security', status: 'planned',
    aws: bi('AWS IAM manages identities, roles and permissions.', 'AWS IAMはID、ロール、アクセス権限を管理。'),
    goal: bi('Design granular permissions for management operations.', '管理操作に対するきめ細かい権限を設計する。'),
    approach: bi('Explore policy evaluation and resource-scoped permissions.', 'ポリシー評価とリソース単位の権限を検討する。'),
    limit: bi('Policy coverage and AWS parity have yet to be defined.', 'ポリシーの範囲とAWSとの対応は未定。'), related: 'Management APIs · Resource identifiers' },
  { name: 'CloudWatch-style monitoring', category: 'monitoring', status: 'planned',
    aws: bi('CloudWatch collects metrics and logs and supports alarms.', 'CloudWatchはメトリクスとログを収集し、アラームを提供。'),
    goal: bi('Expose useful local infrastructure signals.', 'ローカル基盤の運用に必要な情報を可視化する。'),
    approach: bi('Explore host and guest telemetry with clear resource attribution.', 'ホスト・ゲストのテレメトリをリソース単位で扱う方法を検討する。'),
    limit: bi('Collection and alerting are future work.', '収集とアラートは今後の課題。'), related: 'QEMU · Host · Auto Scaling' },
  { name: 'Cost management', category: 'management', status: 'planned',
    aws: bi('AWS billing and cost tools report and track cloud spend.', 'AWSの請求・コスト管理機能はクラウド費用を集計・追跡。'),
    goal: bi('Explore visibility into resource use and deployment cost.', 'リソース消費とデプロイ費用の可視化を検討する。'),
    approach: bi('Evaluate usage attribution and estimation inputs.', '利用量の帰属と見積もりに必要な情報を検討する。'),
    limit: bi('Cost tracking and pricing integrations are future work.', '費用の追跡と料金情報との連携は今後の課題。'), related: 'Monitoring · Resource inventory' },
  { name: 'AWS CloudFormation', category: 'orchestration', status: 'planned',
    aws: bi('AWS provisions and updates infrastructure stacks from declarative templates.', 'AWS CloudFormationは宣言的なテンプレートからインフラのスタックを構築・更新。'),
    goal: bi('Export supported local infrastructure definitions for AWS.', '対応するローカルインフラ定義をAWS向けに出力する。'),
    approach: bi('Define explicit mappings, compatibility checks and template validation.', '明示的なマッピング、互換性の確認、テンプレート検証を設計する。'),
    limit: bi('Template generation and AWS deployments are long-term objectives.', 'テンプレート生成とAWSへのデプロイは長期目標。'), related: 'Control plane · AWS resource models' },
  { name: 'Console modernization', category: 'management', status: 'planned',
    aws: bi('The AWS Management Console brings service workflows into a web interface.', 'AWS Management Consoleはサービス操作をWeb画面に集約。'),
    goal: bi('Improve consistency across CloudLab console workflows.', 'CloudLabのコンソール操作の一貫性を高める。'),
    approach: bi('Review shared components, accessibility and resource navigation.', '共通コンポーネント、アクセシビリティ、リソース間の移動を見直す。'),
    limit: bi('The modernization scope will depend on current console verification.', '改修範囲は現行コンソールの確認後に決定する。'), related: 'Next.js · Cloudscape' },
];

export const comparison = [
  [bi('Management console', '管理コンソール'), bi('AWS web console for service management.', '各サービスを管理するWebコンソール。'), bi('Cloudscape-based local console workflows.', 'Cloudscapeを採用したローカル管理画面。'), 'recorded'],
  [bi('Compute virtualization', 'コンピュート仮想化'), bi('AWS-managed compute infrastructure.', 'AWSが管理するコンピュート基盤。'), bi('QEMU virtual machines on a local host.', 'ローカルホスト上のQEMU仮想マシン。'), 'recorded'],
  [bi('EC2 lifecycle', 'EC2のライフサイクル'), bi('Launch, start, stop and terminate instances.', 'インスタンスの起動、開始、停止、終了。'), bi('Local lifecycle coordination with QEMU. Verify each transition.', 'QEMUと連携したライフサイクル制御。個別の状態遷移は要検証。'), 'recorded'],
  ...services.filter(service => !['EC2-style compute', 'Public access / SSH'].includes(service.name)).map(service => [serviceTitle(service.name), service.aws, service.name === 'NAT Gateway' ? bi('Metadata management, target validation and reachability evaluation. Runtime forwarding requires verification.', 'メタデータ管理、ターゲット検証、到達性評価。実行時の転送は要検証。') : service.approach, service.status] as const),
  ...futureServices.filter(service => ['Advanced IAM', 'CloudWatch-style monitoring', 'AWS CloudFormation'].includes(service.name)).map(service => [serviceTitle(service.name), service.aws, service.goal, service.status] as const),
  [bi('Physical infrastructure', '物理インフラ'), bi('AWS operates the underlying data centers.', 'AWSがデータセンターを運用。'), bi('The local operator provides compute, storage and networking.', '運用者がローカルの計算資源、ストレージ、ネットワークを用意する。'), 'pending'],
] as const;
