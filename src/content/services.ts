import { bi, type Localized } from '../i18n';

import { statuses, resourceStatus, type Status } from './status';
export { statuses };
export type { Status };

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
  AMI: 'Amazon Machine Image（AMI）',
  'Key Pairs': 'EC2キーペア',
  'Elastic Network Interfaces': 'Elastic Network Interface（ENI）',
  'VPN / Virtual Private Gateway': 'AWS Site-to-Site VPN',
  'EC2-style compute': 'EC2型コンピュート',
  Subnets: 'サブネット',
  'Route tables': 'ルートテーブル',
  'Public access / SSH': '公開アクセス / SSH',
  'Security Groups': 'セキュリティグループ',
  'Reachability analysis': '到達性分析',
  'Storage / volumes': 'Amazon EBS（ストレージ・ボリューム）',
  'Network ACLs': 'ネットワークACL',
  'Advanced IAM': 'AWS IAM（ID・アクセス管理）',
  'CloudWatch-style monitoring': 'Amazon CloudWatch（監視）',
  'Cost management': 'コスト管理',
  'Console modernization': 'コンソール改修',
};
const awsServiceNames: Record<string, string> = {
  'EC2-style compute': 'Amazon EC2',
  AMI: 'Amazon Machine Image (AMI)',
  'Storage / volumes': 'Amazon EBS',
  'Key Pairs': 'EC2 Key Pairs',
  'VPN / Virtual Private Gateway': 'AWS Site-to-Site VPN',
  'Advanced IAM': 'AWS Identity and Access Management (IAM)',
  'CloudWatch-style monitoring': 'Amazon CloudWatch',
  'Cost management': 'AWS Cost Management',
};
export const serviceTitle = (name: string) => bi(awsServiceNames[name] ?? name, japaneseServiceNames[name] ?? awsServiceNames[name] ?? name);

export interface Service {
  name: string;
  category: Category;
  status: Status;
  aws: Localized;
  goal: Localized;
  approach: Localized;
  limit: Localized;
  related: string;
  evidence?: string;
}
type RawService = Omit<Service, 'status'>;
export const serviceAnchor = (name: string) => `service-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;

const rawServices: RawService[] = [
  {
    name: 'EC2-style compute', category: 'compute', evidence: 'launch-workflow',
    aws: bi('Amazon EC2 provides virtual servers on AWS-managed physical infrastructure.', 'Amazon EC2は、AWSが管理する物理基盤上で仮想サーバーを提供します。'),
    goal: bi('Provision and manage Linux virtual machines on a local host.', 'ローカルホストでLinux仮想マシンを構築・管理します。'),
    approach: bi('Recorded work connects QEMU lifecycle operations, instance resources, network configuration and SSH workflows.', '開発記録では、QEMUのライフサイクル操作、インスタンス管理、ネットワーク設定、SSH接続を扱っています。'),
    limit: bi("The foundation covers the recorded Linux VM workflow. AWS instance types, AMI import and snapshots are outside that scope.", "開発の土台はLinux VMの操作フローです。AWS固有のインスタンスタイプ、AMIのインポート、スナップショットは、この範囲に含みません。"),
    related: 'Subnets · Security Groups · SSH · Volumes',
  },
  {
    name: 'AMI', category: 'compute', evidence: 'ami-catalog-shot',
    aws: bi('Amazon Machine Images provide the boot software and configuration for EC2 instances.', 'Amazon Machine Imageは、EC2インスタンスの起動に必要なソフトウェアと構成を提供します。'),
    goal: bi('Select a reusable, locally registered guest image when configuring an instance.', 'ローカルに登録した再利用可能なゲストイメージを、インスタンスの構成時に選択します。'),
    approach: bi('The console lists image metadata by OS, architecture and state, then exposes registered images during instance configuration.', 'コンソールではOS、アーキテクチャ、状態ごとにイメージ情報を一覧化し、インスタンス構成から登録済みのイメージを選べます。'),
    limit: bi('Catalog registration records an image reference. Guest boot and migration into AWS are separate workflows.', 'カタログへの登録はイメージへの参照を保持します。ゲスト起動やAWSへの移行は別のワークフローです。'),
    related: 'EC2 · EBS',
  },
  {
    name: 'Storage / volumes', category: 'storage',
    aws: bi('Amazon EBS provides persistent block storage for Amazon EC2.', 'Amazon EBSは、Amazon EC2向けの永続ブロックストレージを提供します。'),
    goal: bi('Manage virtual disk resources as part of local compute lifecycle.', 'ローカルコンピュートのライフサイクルに合わせて仮想ディスクを管理します。'),
    approach: bi('Verify how QEMU disks, instance metadata and persistent storage are associated.', 'QEMUディスク、インスタンスのメタデータ、永続ストレージの対応関係を確認します。'),
    limit: bi("Volume attachment, retention and snapshots are separate design decisions. Amazon EBS provides the reference model.", "ボリュームの接続、保持、スナップショットはそれぞれ設計対象です。Amazon EBSはリソースモデルの参照先です。"),
    related: 'EC2-style compute · QEMU · Host storage',
  },
  {
    name: 'Key Pairs', category: 'security', evidence: 'key-pair-management',
    aws: bi('EC2 key pairs support access to supported guest operating systems.', 'EC2キーペアは対応するゲストOSへのアクセスに使用します。'),
    goal: bi('Manage the key pair selected for instance access.', 'インスタンスへのアクセスに使うキーペアを管理します。'),
    approach: bi('The console exposes registration, fingerprints and key creation with ED25519 or RSA choices.', 'コンソールで登録済みのキーペアとフィンガープリントを参照でき、ED25519またはRSAを選択して作成できます。'),
    limit: bi('Key management and successful SSH access are separate steps.', 'キーの管理とSSH接続の成立は別の段階です。'),
    related: 'EC2 · SSH',
  },
  {
    name: 'VPC', category: 'networking', evidence: 'vpc-dashboard-shot',
    aws: bi('Amazon VPC supplies isolated virtual networks with configurable address ranges.', 'Amazon VPCは、アドレス範囲を設定できる分離された仮想ネットワークを提供します。'),
    goal: bi('Define the local network and resource ownership boundary.', 'ローカルネットワークとリソース所属の境界を定義します。'),
    approach: bi('The recorded resource model tracks CIDRs, subnet associations and VPC relationships in network management workflows.', '開発記録ではCIDR、サブネットとの関連付け、VPC内のリソース関係をネットワーク管理で扱っています。'),
    limit: bi("VPC relationships define configuration boundaries. Packet isolation belongs to the host networking layer.", "VPCの関連付けで構成上の境界を定義し、パケットの分離はホストネットワーク層で扱います。"),
    related: 'Subnets · Route tables · Gateways',
  },
  {
    name: 'Subnets', category: 'networking',
    aws: bi('AWS subnets divide VPC address space and belong to an Availability Zone.', 'AWSのサブネットはVPCのアドレス空間を分割し、アベイラビリティーゾーンに属します。'),
    goal: bi('Define network segments and instance placement within a VPC.', 'VPC内のネットワーク区画とインスタンス配置を定義します。'),
    approach: bi('Model subnet resources, their parent VPC and their relationship to instances and routing.', 'サブネットと所属VPC、インスタンスやルート設定との関係をモデル化します。'),
    limit: bi("Subnet definitions provide placement context. Host adapters and isolation are separate runtime concerns.", "サブネット定義は配置条件を示します。ホスト側のアダプターと通信分離は別の実行時機能です。"),
    related: 'VPC · EC2-style compute · Route tables',
  },
  {
    name: 'Elastic Network Interfaces', category: 'networking',
    aws: bi('An ENI is a virtual network interface in an Amazon VPC.', 'ENIはAmazon VPC内の仮想ネットワークインターフェースです。'),
    goal: bi('Represent the link between a guest, subnet and network policy.', 'ゲスト、サブネット、ネットワークポリシーの接続関係を表現します。'),
    approach: bi('Model attachment and address ownership separately from wiring a guest NIC into the host network.', 'アタッチとアドレスの所属をモデル化し、ゲストのNICをホストネットワークに接続する処理とは分けて設計します。'),
    limit: bi('Guest NIC and host-side TAP are design mechanisms for runtime attachment.', '実行時の接続方式として、ゲストの仮想NICとホスト側のTAPを検討します。'),
    related: 'EC2 · Subnets · Security Groups',
  },
  {
    name: 'Route tables', category: 'networking',
    aws: bi('VPC route tables map destination ranges to routing targets.', 'VPCのルートテーブルは宛先範囲をルーティング先に対応付けます。'),
    goal: bi('Describe how traffic from a subnet should reach selected destinations.', 'サブネットから対象の宛先までの通信経路を定義します。'),
    approach: bi('Record destination and target type, then validate relationships for Internet Gateway and NAT Gateway targets.', '宛先とターゲット種別を管理し、Internet GatewayやNAT Gatewayとの関係を検証します。'),
    limit: bi("Route checks establish valid configuration relationships. Forwarding depends on how routes are applied to the host.", "ルート検証で構成上の関係を確かめます。パケット転送は、経路をホストに適用する方式に依存します。"),
    related: 'VPC · Subnets · Internet Gateway · NAT Gateway',
  },
  {
    name: 'Internet Gateway', category: 'networking',
    aws: bi('An attached Internet Gateway provides an internet routing target for a VPC.', 'Internet GatewayをVPCにアタッチすると、インターネット向けルートのターゲットとして使用できます。'),
    goal: bi('Represent VPC internet access relationships in the local model.', 'VPCからのインターネット接続に必要な関係をモデル化します。'),
    approach: bi('Manage gateway relationships, check attachments and evaluate public routes.', 'ゲートウェイの関連付けとアタッチ状態を管理し、公開経路を評価します。'),
    limit: bi("The attachment model evaluates an eligible path. The host owns external packet delivery.", "アタッチモデルで経路の成立条件を評価します。外部へのパケット転送はホスト側の機能です。"),
    related: 'VPC · Public subnet · NAT Gateway',
  },
  {
    name: 'NAT Gateway', category: 'networking',
    aws: bi('AWS NAT Gateway provides outbound connections for private resources using address translation.', 'AWSのNAT Gatewayは、アドレス変換によりプライベートリソースからの外向き通信を提供します。'),
    goal: bi('Represent NAT resources, route targets and outbound reachability.', 'NATリソース、ルートターゲット、外向きの到達性を扱います。'),
    approach: bi('Recorded work covers metadata, state validation, target checks, VPC consistency and Internet Gateway dependencies.', '開発記録ではメタデータ管理、状態・ターゲット検証、VPCの整合性、Internet Gatewayへの依存関係を扱っています。'),
    limit: bi("Route evaluation runs on configuration data. Address translation and packet forwarding are separate runtime capabilities.", "ルート評価は構成データに基づきます。アドレス変換とパケット転送は別の実行時機能です。"),
    related: 'Route tables · VPC · Internet Gateway',
  },
  {
    name: 'Elastic IP', category: 'networking',
    aws: bi('AWS Elastic IP addresses are static public IPv4 addresses allocated in AWS.', 'AWSのElastic IPは、AWS環境で割り当てる固定のパブリックIPv4アドレスです。'),
    goal: bi('Model reusable public access associations for local instances.', 'ローカルインスタンス向けに再利用可能な公開アクセスの関連付けを扱います。'),
    approach: bi('Track address-style resources, associations and public-access relationships.', 'アドレスに相当するリソース、その関連付け、公開アクセスとの関係を管理します。'),
    limit: bi('CloudLab models local associations. AWS-owned public IPv4 allocation is outside the scope.', 'CloudLabの対象はローカルの関連付けです。AWS保有のパブリックIPv4アドレスの割り当ては対象外です。'),
    related: 'EC2-style compute · Public access',
  },
  {
    name: 'Security Groups', category: 'security',
    aws: bi('AWS security groups provide stateful inbound and outbound filtering for associated resources.', 'AWSのセキュリティグループは、関連付けたリソースのインバウンド・アウトバウンド通信をステートフルに制御します。'),
    goal: bi('Model least-privilege policy and resource associations.', '最小権限を意識したルールとリソースの関連付けをモデル化します。'),
    approach: bi('Recorded work covers security group resources. Design considers inbound and outbound rules and stateful behavior.', '開発記録にはセキュリティグループ関連リソースがあります。設計では入出力ルールとステートフルな挙動を扱います。'),
    limit: bi("Configuration records policy and associations. Firewall enforcement and connection tracking belong to the runtime design.", "構成ではポリシーと関連付けを扱います。ファイアウォールのルール適用と接続の追跡は実行時の設計対象です。"),
    related: 'VPC · EC2-style compute · Network interfaces',
  },
  {
    name: 'Reachability analysis', category: 'networking',
    aws: bi('VPC Reachability Analyzer evaluates potential paths from network configuration.', 'VPC Reachability Analyzerは、ネットワーク構成から経路上の到達可能性を分析します。'),
    goal: bi('Explain whether selected CloudLab configurations form a potential path.', 'CloudLabの対象構成で経路が成立するかを説明します。'),
    approach: bi('Evaluate subnet routes, target state, VPC consistency and gateway attachments.', 'サブネットのルート、ターゲット状態、VPCの整合性、ゲートウェイのアタッチ状態を評価します。'),
    limit: bi("A configured path is a prediction. Packet transmission is measured separately.", "構成上の経路は予測結果です。実際の通信は別途測定します。"),
    related: 'Subnets · Route tables · NAT Gateway · Internet Gateway',
  },
  {
    name: 'Public access / SSH', category: 'networking',
    aws: bi('Public access in AWS depends on addressing, routes and security policies.', 'AWSでの公開アクセスにはアドレス、経路、セキュリティポリシーの設定が必要です。'),
    goal: bi('Provide controlled connectivity to selected local guests.', '対象のローカルゲストへのアクセスを管理します。'),
    approach: bi('Recorded workflows cover start, stop, repair and local SSH forwarding.', '開始、停止、修復、ローカルSSHポート転送の作業が開発記録にあります。'),
    limit: bi("The forwarding workflow depends on host bindings and guest reachability.", "転送フローはホスト側のバインドとゲストへの到達性に依存します。"),
    related: 'SSH · Elastic IP · EC2-style compute',
  },
  {
    name: 'VPN / Virtual Private Gateway', category: 'networking',
    aws: bi('AWS Site-to-Site VPN connects an external network to AWS over encrypted tunnels, including via a virtual private gateway.', 'AWS Site-to-Site VPNは、Virtual Private Gatewayなどを介して外部ネットワークとAWSを暗号化トンネルで接続します。'),
    goal: bi('Explore VPN-related resources and external-network relationships.', 'VPN関連リソースと外部ネットワークの接続関係を検討します。'),
    approach: bi('Review development history for resource definitions and supported relationships.', 'リソース定義と対応する関連付けを開発履歴とソースから確認します。'),
    limit: bi("The scope covers tunnel and route design. WireGuard is a candidate for local encrypted connectivity.", "トンネルと経路の設計を対象とします。ローカルの暗号化接続にはWireGuardを候補とします。"),
    related: 'VPC · Route tables · External networks',
  },
  {
    name: 'Virtual Private Gateway', category: 'networking',
    aws: bi('A virtual private gateway is a VPC-side gateway option for AWS Site-to-Site VPN.', 'Virtual Private Gatewayは、AWS Site-to-Site VPNで使うVPC側のゲートウェイの選択肢です。'),
    goal: bi('Define the VPC attachment and its relationship to routes for remote networks.', 'VPCへのアタッチと、リモートネットワーク向けの経路との関係を定義します。'),
    approach: bi('Keep gateway and route relationships in the resource model and connect them to tunnel handling as a separate runtime design.', 'ゲートウェイと経路の関連をリソースモデルで扱い、トンネル処理との連携は実行時の設計として分けます。'),
    limit: bi('A gateway attachment alone does not establish an encrypted tunnel.', 'ゲートウェイのアタッチだけでは暗号化トンネルは成立しません。'),
    related: 'VPC · Route Tables · Site-to-Site VPN',
  },
];

const rawFuture: RawService[] = [
  { name: 'Network ACLs', category: 'security',
    aws: bi('Stateless subnet-level traffic rules.', 'サブネット単位のステートレスな通信ルール。'),
    goal: bi('Add subnet-level controls.', 'サブネット単位の制御を追加する。'),
    approach: bi('Design ordered policy and evaluate it with security groups.', '優先順位付きのポリシーを設計し、セキュリティグループとの組み合わせを評価する。'),
    limit: bi('Rule evaluation and runtime enforcement are future work.', 'ルール評価と実行時の適用は今後の課題。'), related: 'Subnets · Security Groups' },
  { name: 'VPC Endpoints', category: 'networking',
    aws: bi('Private paths from VPC resources to supported services.', 'VPCのリソースから対応サービスへプライベート接続を提供。'),
    goal: bi('Model private service access.', 'サービスへのプライベート接続をモデル化する。'),
    approach: bi('Define endpoint resources and route or interface relationships.', 'エンドポイントのリソースと経路・インターフェースの関係を設計する。'),
    limit: bi('Supported endpoint types and service integration are open.', '対応種別とサービス連携は未定。'), related: 'VPC · Route tables' },
  { name: 'Transit Gateway', category: 'networking',
    aws: bi('A regional hub for network attachments and routing.', 'ネットワークの接続とルーティングを集約するリージョン内のハブ。'),
    goal: bi('Explore hub-and-spoke networking for multiple VPCs.', '複数VPCを対象とするハブ＆スポーク構成を検討する。'),
    approach: bi('Define attachments, routing domains and cross-VPC validation.', 'アタッチメント、ルーティングドメイン、VPC間の整合性を設計する。'),
    limit: bi('Attachment and forwarding support are future work.', 'アタッチと転送の対応は今後の課題。'), related: 'VPC · Route tables' },
  { name: 'Elastic Load Balancing', category: 'orchestration',
    aws: bi('Distributes traffic across registered targets.', '登録済みターゲットに通信を分散。'),
    goal: bi('Provide local traffic distribution.', 'ローカル環境で負荷分散を行う。'),
    approach: bi('Explore listeners, target groups and health signals.', 'リスナー、ターゲットグループ、ヘルス情報を検討する。'),
    limit: bi('Protocols and supported health checks are open.', '対応プロトコルとヘルスチェックは未定。'), related: 'EC2-style compute · Auto Scaling' },
  { name: 'Auto Scaling', category: 'orchestration',
    aws: bi('Maintains and adjusts groups of EC2 instances.', 'EC2インスタンスグループを維持し、規模を調整。'),
    goal: bi('Coordinate VM fleet size with operational signals.', '運用状態に応じて仮想マシン群の規模を調整する。'),
    approach: bi('Explore desired capacity, replacement and host resource limits.', '希望容量、インスタンス置換、ホスト上限を検討する。'),
    limit: bi('Automated scaling policies and runtime integration are future work.', '自動スケーリングポリシーと実行環境連携は今後の課題。'), related: 'EC2-style compute · Monitoring' },
  { name: 'Advanced IAM', category: 'security',
    aws: bi('AWS IAM manages identities, roles and permissions.', 'AWS IAMはID、ロール、アクセス権限を管理。'),
    goal: bi('Design granular permissions for management operations.', '管理操作に対するきめ細かい権限を設計する。'),
    approach: bi('Explore policy evaluation and resource-scoped permissions.', 'ポリシー評価とリソース単位の権限を検討する。'),
    limit: bi('Policy coverage and AWS parity have yet to be defined.', 'ポリシーの範囲とAWSとの対応は未定。'), related: 'Management APIs · Resource identifiers' },
  { name: 'CloudWatch-style monitoring', category: 'monitoring',
    aws: bi('CloudWatch collects metrics and logs and supports alarms.', 'CloudWatchはメトリクスとログを収集し、アラームを提供。'),
    goal: bi('Expose useful local infrastructure signals.', 'ローカル基盤の運用に必要な情報を可視化する。'),
    approach: bi('Explore host and guest telemetry with clear resource attribution.', 'ホスト・ゲストのテレメトリをリソース単位で扱う方法を検討する。'),
    limit: bi('Collection and alerting are future work.', '収集とアラートは今後の課題。'), related: 'QEMU · Host · Auto Scaling' },
  { name: 'Cost management', category: 'management',
    aws: bi('AWS billing and cost tools report and track cloud spend.', 'AWSの請求・コスト管理機能はクラウド費用を集計・追跡。'),
    goal: bi('Explore visibility into resource use and deployment cost.', 'リソース消費とデプロイ費用の可視化を検討する。'),
    approach: bi('Evaluate usage attribution and estimation inputs.', '利用量の帰属と見積もりに必要な情報を検討する。'),
    limit: bi('Cost tracking and pricing integrations are future work.', '費用の追跡と料金情報との連携は今後の課題。'), related: 'Monitoring · Resource inventory' },
  { name: 'AWS CloudFormation', category: 'orchestration',
    aws: bi('AWS provisions and updates infrastructure stacks from declarative templates.', 'AWS CloudFormationは宣言的なテンプレートからインフラのスタックを構築・更新。'),
    goal: bi('Export supported local infrastructure definitions for AWS.', '対応するローカルインフラ定義をAWS向けに出力する。'),
    approach: bi('Define explicit mappings, compatibility checks and template validation.', '明示的なマッピング、互換性の確認、テンプレート検証を設計する。'),
    limit: bi('Template generation and AWS deployments are long-term objectives.', 'テンプレート生成とAWSへのデプロイは長期目標。'), related: 'Control plane · AWS resource models' },
  { name: 'Console modernization', category: 'management',
    aws: bi('The AWS Management Console brings service workflows into a web interface.', 'AWS Management Consoleはサービス操作をWeb画面に集約。'),
    goal: bi('Improve consistency across CloudLab console workflows.', 'CloudLabのコンソール操作の一貫性を高める。'),
    approach: bi('Review shared components, accessibility and resource navigation.', '共通コンポーネント、アクセシビリティ、リソース間の移動を見直す。'),
    limit: bi("The scope will follow the needs of resource management and operator workflows.", "改修範囲はリソース管理と運用者の操作フローに合わせて決めます。"), related: 'Next.js · Cloudscape' },
];

const withStatus = (list: RawService[]): Service[] => list.map(service => {
  const entry = resourceStatus[service.name];
  if (!entry) throw new Error(`Missing status for service "${service.name}" in src/content/status.ts`);
  return { ...service, status: entry.model };
});
export const services = withStatus(rawServices);
export const futureServices = withStatus(rawFuture);

export const serviceMechanisms: Record<string, Localized> = {
  "EC2-style compute": bi("QEMU · vCPU · memory · virtual disks and NICs", "QEMU・vCPU・メモリ・仮想ディスクと仮想NIC"),
  "AMI": bi("Image metadata · QCOW2 and RAW disks · ISO installation media", "イメージのメタデータ・QCOW2とRAWの仮想ディスク・ISOインストールメディア"),
  "Key Pairs": bi("ED25519 · RSA · SHA-256 fingerprints", "ED25519・RSA・SHA-256フィンガープリント"),
  "Elastic Network Interfaces": bi("Guest NIC and host TAP (design options)", "ゲスト仮想NICとホスト側TAP（設計候補）"),
  "Virtual Private Gateway": bi("Gateway attachments · route relationships · tunnel endpoint design", "ゲートウェイのアタッチ・経路の関連付け・トンネル終端の設計"),
  "VPC": bi("CIDR resource model · Linux networking design", "CIDRのリソースモデル・Linuxネットワークの設計"),
  "Subnets": bi("CIDR segments · VPC ownership · subnet associations", "CIDRで分けた区画・所属VPC・サブネットの関連付け"),
  "Route tables": bi("Destination CIDRs and typed route targets", "宛先CIDRと種別付きのルートターゲット"),
  "Internet Gateway": bi("VPC attachment and default-route evaluation", "VPCへのアタッチとデフォルトルートの評価"),
  "Elastic IP": bi("Address associations and local public access", "アドレスの関連付けとローカルの公開アクセス"),
  "Public access / SSH": bi("SSH and local port forwarding", "SSHとローカルポート転送"),
  "NAT Gateway": bi("NAT metadata and route checks · Linux NAT as a runtime design option", "NATのメタデータとルート検証・実行方式の候補としてのLinux NAT"),
  "Security Groups": bi("Resource-associated ingress and egress policies · stateful filtering design", "リソースにひも付く入出力ポリシー・ステートフルなフィルタリングの設計"),
  "Reachability analysis": bi("Configuration graph and path evaluation", "構成の依存関係と経路評価"),
  "VPN / Virtual Private Gateway": bi("Encrypted tunnel design · WireGuard as a candidate", "暗号化トンネルの設計・候補技術のWireGuard"),
  "Storage / volumes": bi("QEMU virtual block devices · local image files", "QEMUの仮想ブロックデバイス・ローカルイメージファイル"),
  "Network ACLs": bi("Ordered stateless rules", "優先順位付きのステートレスルール"),
  "VPC Endpoints": bi("Endpoint resources · route or interface associations", "エンドポイントリソース・経路またはインターフェースとの関連付け"),
  "Transit Gateway": bi("Hub attachments and routing domains", "ハブへのアタッチとルーティングドメイン"),
  "Elastic Load Balancing": bi("Listeners · target groups · health checks", "リスナー・ターゲットグループ・ヘルスチェック"),
  "Auto Scaling": bi("Desired-capacity control and replacement policy", "希望容量の制御とインスタンス置換ポリシー"),
  "Advanced IAM": bi("Identity, roles and resource-scoped policy evaluation", "ID・ロール・リソース単位のポリシー評価"),
  "CloudWatch-style monitoring": bi("Host and guest metrics, logs and alarms", "ホストとゲストのメトリクス・ログ・アラーム"),
  "Cost management": bi("Usage attribution and cost estimates", "利用量の帰属と費用の見積もり"),
  "AWS CloudFormation": bi("Resource mappings · YAML or JSON templates · validation", "リソースのマッピング・YAMLまたはJSONテンプレート・構成検証"),
  "Console modernization": bi("Next.js · React · Cloudscape Design System", "Next.js・React・Cloudscape Design System"),
};
