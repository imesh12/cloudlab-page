import { bi, type Localized } from '../i18n';

const stages = {
  foundation: bi('Foundation implemented', '基盤実装済み'),
  console: bi('Console workflow', '管理画面・操作フロー'),
  configuration: bi('Configuration-level implementation', '構成管理・設定機能'),
  developing: bi('In development', '開発中'),
  scope: bi('Development scope', '開発対象'),
  planned: bi('Planned', '開発予定'),
};

interface Domain {
  id: string;
  title: Localized;
  stage: keyof typeof stages;
  summary: Localized;
  anchor: string;
}

export const progress = {
  title: bi('Development Progress', '開発進捗'),
  method: bi('Each domain shows the latest milestone supported by the development record, roadmap or approved console captures. The available records do not define a complete task inventory, so progress is shown by milestone.', '各領域は、開発記録、ロードマップ、公開許諾済みの画面が示す到達点で表示します。全タスクを定義した一覧はないため、進捗はマイルストーン単位で示します。'),
  methodology: bi('How progress is reported', '進捗の集計方法'),
  sources: bi('Sources: CloudLab development notes, the portfolio roadmap and the seven approved console captures. The task total and the counts for completed, in-progress and planned tasks are unavailable. These milestones describe CloudLab itself.', '情報源はCloudLabの開発記録、ポートフォリオのロードマップ、公開許諾済みの画面7点です。総タスク数、完了・進行中・計画済みの各件数は集計できません。この進捗はCloudLab本体の開発を示します。'),
};

export const domains: Domain[] = [
  { id: 'console', title: bi('Management Console', '管理コンソール'), stage: 'foundation', summary: bi('Service navigation and infrastructure configuration workflows.', 'サービスへの入口とインフラの設定フロー。'), anchor: 'hero' },
  { id: 'compute', title: bi('Compute and Virtualization', 'コンピュートと仮想化'), stage: 'foundation', summary: bi('Linux guest lifecycle on QEMU and instance configuration.', 'QEMU上のLinuxゲストのライフサイクルとインスタンス設定。'), anchor: 'engine-compute' },
  { id: 'images', title: bi('Machine Images and Operating Systems', 'マシンイメージとOS'), stage: 'console', summary: bi('Local image registration and launch selection. Guest boot is a separate milestone.', 'ローカルイメージの登録と起動時の選択。ゲストの起動対応は別の到達点。'), anchor: 'ami-catalog-shot' },
  { id: 'storage', title: bi('Storage Management', 'ストレージ管理'), stage: 'scope', summary: bi('Per-instance disk allocation and persistent-volume lifecycle.', 'インスタンス用ディスクの割り当てと永続ボリュームのライフサイクル。'), anchor: 'service-storage-volumes' },
  { id: 'vpc', title: bi('VPC and Networking', 'VPCとネットワーク'), stage: 'configuration', summary: bi('VPC relationships, route targets and configured reachability.', 'VPC内の関連付け、ルートターゲット、構成上の到達性評価。'), anchor: 'network' },
  { id: 'security', title: bi('Security and Access Control', 'セキュリティとアクセス制御'), stage: 'developing', summary: bi('Key pair workflows and security group configuration form the base for runtime policy work.', 'キーペアの操作とセキュリティグループの設定を土台に、実行時のポリシー適用に取り組む。'), anchor: 'engine-security' },
  { id: 'advanced-network', title: bi('Advanced Networking', '高度なネットワーク機能'), stage: 'planned', summary: bi('Subnet policy, private service access and connectivity across networks.', 'サブネット単位の制御、サービスへのプライベート接続、ネットワーク間接続。'), anchor: 'milestone-advanced-networking' },
  { id: 'automation', title: bi('Infrastructure Automation', 'インフラ自動化'), stage: 'planned', summary: bi('Desired capacity, target health and repeatable orchestration.', '希望容量、ターゲットのヘルスチェック、再現可能な構成管理。'), anchor: 'milestone-automation' },
  { id: 'operations', title: bi('Monitoring and Cost Management', '監視とコスト管理'), stage: 'planned', summary: bi('Resource-level telemetry, logs and usage visibility.', 'リソース単位のメトリクス、ログ、使用量の可視化。'), anchor: 'milestone-operations' },
  { id: 'aws', title: bi('Local-to-AWS Deployment', 'ローカルからAWSへの展開'), stage: 'planned', summary: bi('Export a supported subset of designs as CloudFormation templates.', '対応する構成をCloudFormationテンプレートとして出力。'), anchor: 'milestone-aws' },
];

export const developmentStages = stages;

interface Milestone {
  id: string;
  title: Localized;
  stage: keyof typeof stages;
  objective: Localized;
  related: string;
  anchor: string;
}

export const roadmap: Milestone[] = [
  { id: 'foundation', title: bi('Platform Foundation', 'プラットフォーム基盤'), stage: 'foundation', objective: bi('Put resource modeling, state and infrastructure APIs behind a unified console that can manage resource relationships.', '管理コンソールの背後にリソースモデル、状態管理、インフラAPIを設け、リソース間の関係を一元管理する。'), related: 'AWS Management Console', anchor: 'system' },
  { id: 'compute', title: bi('Compute and Machine Images', 'コンピュートとマシンイメージ'), stage: 'console', objective: bi('Connect image selection and per-instance storage to the QEMU lifecycle foundation. Extend installer, boot and guest initialization coverage.', 'イメージ選択とインスタンスのストレージをQEMUのライフサイクル基盤に連携させ、インストール、起動、ゲスト初期化の対応範囲を広げる。'), related: 'EC2 · AMI · EBS', anchor: 'launch-workflow' },
  { id: 'network', title: bi('Virtual Networking', '仮想ネットワーク'), stage: 'configuration', objective: bi('Use the existing network model to validate addresses, attachments and routes. Extend those configurations into local network execution.', '既存のネットワークモデルでアドレス、関連付け、経路を検証し、その構成をローカルの実行環境へ反映する仕組みを設計する。'), related: 'VPC · Route Tables · Internet Gateway · NAT Gateway · Elastic IP', anchor: 'network' },
  { id: 'security', title: bi('Security and Reliability', 'セキュリティと信頼性'), stage: 'developing', objective: bi('Build on key pair and policy workflows to develop runtime enforcement, isolated testing and dependency-safe lifecycle operations.', 'キーペアとポリシー設定を土台に、実行時のルール適用、テスト状態の分離、依存関係に配慮したライフサイクル操作を整備する。'), related: 'EC2 Key Pairs · Security Groups · IAM', anchor: 'security' },
  { id: 'advanced-networking', title: bi('Advanced Networking', '高度なネットワーク機能'), stage: 'planned', objective: bi('Design subnet policy, private service access and routing between network domains.', 'サブネット単位の通信制御、サービスへのプライベート接続、ネットワーク間の経路制御を設計する。'), related: 'Network ACLs · VPC Endpoints · Transit Gateway · Site-to-Site VPN', anchor: 'services' },
  { id: 'automation', title: bi('Infrastructure Automation', 'インフラ自動化'), stage: 'planned', objective: bi('Coordinate fleet size, target health and traffic distribution against declared infrastructure state.', '宣言した構成を基準に、インスタンス数、ターゲットのヘルスチェック、負荷分散を連携させる。'), related: 'Elastic Load Balancing · Auto Scaling', anchor: 'service-elastic-load-balancing' },
  { id: 'operations', title: bi('Monitoring and Cloud Operations', '監視とクラウド運用'), stage: 'planned', objective: bi('Tie metrics, logs and usage estimates back to managed resources and improve console operations.', 'メトリクス、ログ、使用量の見積もりを管理リソースにひも付け、コンソールでの運用を改善する。'), related: 'CloudWatch · AWS Cost Management', anchor: 'service-cloudwatch-style-monitoring' },
  { id: 'aws', title: bi('Local-to-AWS Deployment', 'ローカルからAWSへの展開'), stage: 'planned', objective: bi('Validate supported resource translations, emit YAML or JSON templates and deploy the supported subset to AWS.', '対応するリソースの変換を検証し、YAMLまたはJSONのテンプレートを生成してAWSへ展開する。'), related: 'AWS CloudFormation', anchor: 'service-aws-cloudformation' },
];
