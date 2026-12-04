import { bi, type Localized } from '../i18n';

/**
 * Centralized development-progress data.
 * Source: the CloudLab technical architecture and roadmap record dated 2026-12-04.
 * The authoritative progress tracker is not part of this repository. When it is available,
 * update `milestoneDistribution` and `domains` from it. Never derive a completion percentage
 * from these counts: reported milestones are not final acceptance.
 */
const stages = {
  foundation: bi('Foundation implemented', '基盤実装済み'),
  partial: bi('Partially implemented', '一部実装済み'),
  developing: bi('In development', '開発中'),
  planned: bi('Planned', '開発予定'),
  proposed: bi('Proposed', '構想段階'),
};
export const developmentStages = stages;

interface Domain {
  id: string;
  title: Localized;
  stage: keyof typeof stages;
  summary: Localized;
  anchor: string;
}

export const progress = {
  title: bi('Development Progress', '開発進捗'),
  method: bi('Progress is shown as release milestones and as the latest recorded stage of each domain. It is a dated snapshot, not a completion percentage.', '進捗は、リリースのマイルストーンと、各領域で記録されている最新の段階で示します。日付つきのスナップショットであり、完了率ではありません。'),
  asOf: bi('As of December 4, 2026', '2026年12月4日時点'),
  methodology: bi('How progress is reported', '進捗の集計方法'),
  sources: bi('Source: the CloudLab architecture and roadmap record dated December 4, 2026. The Version 1 release plan has 26 milestones. Six are reported as implementation milestones, and four form the active development batch. The rest follow the release plan, and operator preparation can proceed in parallel. A reported implementation milestone is not final acceptance. The authoritative progress tracker is separate from this portfolio, so no completion percentage is calculated.', '情報源は、2026年12月4日付のCloudLabのアーキテクチャとロードマップの記録です。Version 1のリリース計画は26のマイルストーンで構成され、6件が実装マイルストーンとして報告され、4件が現在の開発バッチです。残りはリリース計画に沿って進み、運用準備は並行して進められます。報告済みの実装マイルストーンは、最終的な受け入れを意味しません。正式な進捗管理表はこのポートフォリオとは別にあり、完了率は算出していません。'),
};

/** Distribution of the Version 1 release milestones. Counts only; no percentage. */
export const milestoneDistribution = {
  total: 26,
  reported: 6,
  active: 4,
  title: bi('Version 1 release milestones', 'Version 1のリリースマイルストーン'),
  caption: bi('Distribution of the 26 Version 1 release milestones on December 4, 2026. This is not a completion percentage: reported milestones are implementation milestones and are not final acceptance.', '2026年12月4日時点の、Version 1のリリースマイルストーン26件の内訳です。完了率ではありません。報告済みは実装マイルストーンで、最終的な受け入れを意味しません。'),
  legend: {
    reported: bi('Reported implementation milestones', '実装マイルストーンとして報告済み'),
    active: bi('Active development batch', '現在の開発バッチ'),
    upcoming: bi('Following the release plan', 'リリース計画に沿って進行'),
  },
  summary: bi('26 milestones: 6 reported, 4 in the active batch, 16 following the release plan.', '26件のうち、6件が報告済み、4件が現在の開発バッチ、16件がリリース計画に沿って進行します。'),
};

export const domains: Domain[] = [
  { id: 'console', title: bi('Console and resource APIs', 'コンソールとリソースAPI'), stage: 'foundation', summary: bi('Next.js console, REST APIs, resource metadata, authorization and lifecycle orchestration.', 'Next.jsのコンソール、REST API、リソースのメタデータ、認可、ライフサイクル制御。'), anchor: 'system' },
  { id: 'compute', title: bi('Compute and virtualization', 'コンピュートと仮想化'), stage: 'developing', summary: bi('QEMU/KVM lifecycle and Docker sandboxes. Integrating them into the secure, isolated runtime.', 'QEMU/KVMのライフサイクルとDockerサンドボックス。安全で分離された実行基盤への統合を進行中。'), anchor: 'engine-compute' },
  { id: 'images', title: bi('Machine images and storage', 'マシンイメージとストレージ'), stage: 'partial', summary: bi('Image catalog and key pairs are in place. Root and attached volume integration continues.', 'イメージカタログとキーペアは実装済み。ルートボリュームと追加ボリュームの統合を進行中。'), anchor: 'engine-images' },
  { id: 'network', title: bi('VPC networking', 'VPCネットワーク'), stage: 'developing', summary: bi('VPC, subnet and route resources exist. Namespace isolation, bridges, TAP and routing are in development.', 'VPC、サブネット、ルートのリソースは実装済み。名前空間による分離、ブリッジ、TAP、ルーティングを開発中。'), anchor: 'engine-linux' },
  { id: 'security', title: bi('Security and access control', 'セキュリティとアクセス制御'), stage: 'developing', summary: bi('Security group and network ACL rules exist. Stateful and stateless runtime enforcement is in development.', 'セキュリティグループとネットワークACLのルールは実装済み。ステートフル・ステートレスな実行時の適用を開発中。'), anchor: 'engine-security' },
  { id: 'application', title: bi('AWS application services', 'AWSアプリケーションサービス'), stage: 'partial', summary: bi('S3, SQS and SNS console integrations through LocalStack. Genuine API operation is a Version 1 goal.', 'LocalStack経由のS3・SQS・SNSのコンソール連携。実APIでの動作はVersion 1の目標。'), anchor: 'service-s3-sqs-sns' },
  { id: 'advanced', title: bi('Advanced networking', '高度なネットワーク機能'), stage: 'partial', summary: bi('Peering, endpoints, Transit Gateway and VPN modules exist. Advanced runtime is planned for Version 2.', 'ピアリング、エンドポイント、Transit Gateway、VPNのモジュールは実装済み。高度な実行基盤はVersion 2で計画。'), anchor: 'milestone-v2' },
  { id: 'operations', title: bi('Load balancing, IaC, IAM and monitoring', '負荷分散・IaC・IAM・監視'), stage: 'partial', summary: bi('Load balancer, CloudFormation, IAM and monitoring modules exist. Expansion is planned for Version 2.', '負荷分散、CloudFormation、IAM、監視のモジュールは実装済み。拡張はVersion 2で計画。'), anchor: 'service-elastic-load-balancing' },
  { id: 'expansion', title: bi('Terraform, databases and cost management', 'Terraform・データベース・コスト管理'), stage: 'proposed', summary: bi('Version 2 candidates. They are not authorized work today.', 'Version 2の候補です。現時点で着手が承認された作業ではありません。'), anchor: 'milestone-v2' },
];

interface Release {
  id: string;
  version: string;
  stage: keyof typeof stages;
  label: Localized;
  title: Localized;
  goal: Localized;
  items: Localized[];
  anchor: string;
}

export const releases = {
  title: bi('Platform release roadmap', 'プラットフォームのリリースロードマップ'),
  lead: bi('CloudLab platform versions (v0.1.0 and v0.2.0) are separate from the version of this website.', 'CloudLab本体のバージョン（v0.1.0、v0.2.0）は、このWebサイトのバージョンとは別です。'),
  note: bi('Version 2 begins only after Version 1 acceptance. It is a direction and is not yet approved work.', 'Version 2はVersion 1の受け入れ後に始まります。方向性を示すもので、承認済みの作業ではありません。'),
  longTerm: bi('Long-term goal: validate local designs and export a supported subset to AWS through CloudFormation.', '長期目標：ローカルで検証した設計の対応範囲を、CloudFormationでAWSへ出力すること。'),
  items: [
    {
      id: 'v1', version: 'v0.1.0', stage: 'developing',
      label: bi('Version 1 · Current development target', 'Version 1 · 現在の開発目標'),
      title: bi('A secure, reliable, installable local IaaS platform', '安全で信頼できる、導入可能なローカルIaaS基盤'),
      goal: bi('Deliver a working local cloud platform with real QEMU virtualization, isolated VPC networking, enforced security policy, reliable lifecycle, supported persistent storage and genuine LocalStack integration.', '実際のQEMU仮想化、分離されたVPCネットワーク、適用されるセキュリティポリシー、信頼できるライフサイクル、対応する永続ストレージ、LocalStackとの実際の連携を備えた、動くローカルクラウド基盤を完成させます。'),
      items: [
        bi('Management console and resource APIs', '管理コンソールとリソースAPI'),
        bi('Real QEMU virtual machines and instance lifecycle', '実際のQEMU仮想マシンとインスタンスのライフサイクル'),
        bi('AMI catalog and SSH key management', 'AMIカタログとSSHキー管理'),
        bi('Docker sandbox workloads', 'Dockerサンドボックスのワークロード'),
        bi('Isolated VPC networking with public and private subnet routing', '分離されたVPCネットワークと、パブリック・プライベートサブネットのルーティング'),
        bi('Security Group and network ACL enforcement', 'セキュリティグループとネットワークACLの適用'),
        bi('Internet Gateway, NAT Gateway and Elastic IP integration', 'Internet Gateway、NAT Gateway、Elastic IPの統合'),
        bi('Persistent EBS-style storage', '永続的なEBS型ストレージ'),
        bi('Supported LocalStack service integration (S3, SQS, SNS)', '対応するLocalStackサービスの連携（S3、SQS、SNS）'),
        bi('Authentication and authorization baseline', '認証・認可の基本機能'),
        bi('Reliability and reproducible installation', '信頼性と再現できる導入手順'),
      ],
      anchor: 'system',
    },
    {
      id: 'v2', version: 'v0.2.0', stage: 'planned',
      label: bi('Version 2 · Future expansion', 'Version 2 · 今後の拡張'),
      title: bi('Expansion on top of the accepted Version 1 platform', 'Version 1の受け入れ後に進める拡張'),
      goal: bi('Grow the foundation toward infrastructure as code, advanced networking, automation and observability. Backend choices are proposals and database and application services need separate scope approval.', '基盤を、Infrastructure as Code、高度なネットワーク、自動化、監視へと広げます。技術の選定は提案段階で、データベースやアプリケーションサービスの追加には別途、範囲の承認が必要です。'),
      items: [
        bi('Expanded CloudFormation and Terraform', 'CloudFormationの拡張とTerraform'),
        bi('Advanced VPC connectivity: peering, VPN and private endpoints', '高度なVPC接続：ピアリング、VPN、プライベートエンドポイント'),
        bi('Load balancing and Auto Scaling', '負荷分散とAuto Scaling'),
        bi('Advanced IAM with policy evaluation and temporary credentials', 'ポリシー評価と一時認証を備えたIAMの拡張'),
        bi('Monitoring, logging and observability', '監視、ログ、オブザーバビリティ'),
        bi('Cost management and usage reporting', 'コスト管理と使用量レポート'),
        bi('Console modernization', 'コンソールの改修'),
        bi('Proposed managed database and application services', '提案中のマネージドデータベース・アプリケーションサービス'),
      ],
      anchor: 'services',
    },
  ] as Release[],
};
