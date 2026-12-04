import { bi, type Localized } from '../i18n';

/**
 * Single source of truth for implementation status wording and per-resource status.
 * Every badge, legend, table and roadmap entry reads from here. Do not promote a status
 * without recorded evidence (see documentation/FEATURE_VERIFICATION.md).
 * Status reflects the dated architecture record (December 2026), not release acceptance.
 */

// Short badge labels (one vocabulary for the whole site).
export const statuses = {
  recorded: bi('Foundation implemented', '基盤実装済み'),
  partial: bi('Partially implemented', '一部実装済み'),
  metadata: bi('Configuration-level implementation', '構成管理・設定機能'),
  developing: bi('In development', '開発中'),
  planned: bi('Planned', '開発予定'),
  proposed: bi('Proposed', '構想段階'),
  selected: bi('Selected design', '採用設計'),
  pending: bi('Development scope', '開発対象'),
  reference: bi('Design approach', '設計方式'),
} as const;
export type Status = keyof typeof statuses;

// Longer definitions shown once in the shared legend.
export const statusDefinitions: Record<Status, Localized> = {
  recorded: bi('Existing implementation recorded in the development history for the stated capability.', '記載した機能について、開発記録に実装があります。'),
  partial: bi('Part of the capability exists. Integration and coverage continue.', '機能の一部が実装済みで、統合と対応範囲の拡大を進めています。'),
  metadata: bi('Configuration is stored and checked. Packet forwarding or rule enforcement is not claimed.', '構成を保持して検証します。パケット転送やルール適用は主張していません。'),
  developing: bi('Work is under way.', '開発を進めています。'),
  planned: bi('Required or intended future work within the platform roadmap.', 'ロードマップに含まれる今後の開発対象です。'),
  proposed: bi('A candidate for a later version. Scope and technology are not final.', '将来のバージョンの候補です。範囲と技術は確定していません。'),
  selected: bi('The architecture and mechanism chosen for the Version 1 design. Release acceptance is tracked separately.', 'Version 1の設計で採用した方式です。リリース判定は別に管理します。'),
  pending: bi('The capability is in scope. An implementation stage is not assigned.', '開発対象の機能です。実装段階は設定していません。'),
  reference: bi('Design context or a possible approach, not an implementation claim.', '設計の参照先や候補となる方式です。実装を示すものではありません。'),
};

export const statusAxes = {
  title: bi('How to read the statuses', 'ステータスの見方'),
  model: bi('Resource model', 'リソースモデル'),
  modelBody: bi('Definitions, metadata, management APIs, validation and relationships kept by the control plane.', '制御プレーンが保持する定義、メタデータ、管理API、検証、リソース間の関係。'),
  runtime: bi('Runtime design', '実行基盤'),
  runtimeBody: bi('The mechanism that carries the resource out on the host: virtual machines, networks, firewalls and storage.', '仮想マシン、ネットワーク、ファイアウォール、ストレージなど、リソースをホスト上で動かす仕組み。'),
  note: bi('The resource model describes what the control plane manages. The runtime design describes the host mechanism chosen for it. The scope reflects selected AWS concepts and does not assert full AWS API compatibility.', 'リソースモデルは制御プレーンが管理する対象、実行基盤はそれをホスト上で動かす方式を指します。AWSの一部の機能を参考にした開発範囲であり、AWS APIとの完全互換を示すものではありません。'),
};

// Technology-level keys used by the Infrastructure Engine data. Labels come from the table above.
export const technologyStatuses = {
  recorded: statuses.recorded,
  'partially-implemented': statuses.partial,
  'pending-verification': statuses.pending,
  'architectural-reference': statuses.reference,
  selected: statuses.selected,
  planned: statuses.planned,
  proposed: statuses.proposed,
} as const;
export type TechnologyStatus = keyof typeof technologyStatuses;

export interface ResourceStatus {
  /** Status of the resource model (definitions, metadata, APIs, validation). */
  model: Status;
  /** Status of the runtime technology that carries the resource out. */
  runtime: TechnologyStatus;
}

const r = (model: Status, runtime: TechnologyStatus): ResourceStatus => ({ model, runtime });

export const resourceStatus: Record<string, ResourceStatus> = {
  // Version 1 scope and existing inventory
  'EC2-style compute': r('recorded', 'selected'),
  'Docker sandbox': r('recorded', 'selected'),
  AMI: r('recorded', 'selected'),
  'Key Pairs': r('recorded', 'recorded'),
  'Storage / volumes': r('partial', 'selected'),
  VPC: r('metadata', 'selected'),
  Subnets: r('metadata', 'selected'),
  'Elastic Network Interfaces': r('partial', 'selected'),
  'Route tables': r('metadata', 'selected'),
  'Internet Gateway': r('partial', 'selected'),
  'NAT Gateway': r('metadata', 'selected'),
  'Elastic IP': r('partial', 'selected'),
  'DNS / Route 53': r('partial', 'selected'),
  'Reachability analysis': r('partial', 'partially-implemented'),
  'Public access / SSH': r('partial', 'selected'),
  'Security Groups': r('partial', 'selected'),
  'Network ACLs': r('partial', 'selected'),
  IAM: r('partial', 'partially-implemented'),
  'S3 / SQS / SNS': r('partial', 'selected'),
  'VPC Peering': r('partial', 'planned'),
  'VPC Endpoints': r('partial', 'planned'),
  'Transit Gateway': r('partial', 'planned'),
  'VPN / Virtual Private Gateway': r('partial', 'planned'),
  'Hybrid and diagnostic services': r('metadata', 'planned'),
  'VPC Flow Logs': r('partial', 'planned'),
  'Elastic Load Balancing': r('partial', 'planned'),
  'AWS CloudFormation': r('partial', 'partially-implemented'),
  'CloudWatch-style monitoring': r('partial', 'planned'),
  // Version 2 expansion
  Terraform: r('planned', 'planned'),
  'Auto Scaling': r('planned', 'planned'),
  'Advanced IAM': r('planned', 'planned'),
  'Advanced VPC connectivity': r('planned', 'planned'),
  'Observability and audit': r('planned', 'planned'),
  'Cost management': r('planned', 'planned'),
  'Console modernization': r('planned', 'planned'),
  'Managed databases': r('proposed', 'proposed'),
  'Serverless and integration services': r('proposed', 'proposed'),
  'Secrets and configuration': r('proposed', 'proposed'),
  'Containers and shared storage': r('proposed', 'proposed'),
};
