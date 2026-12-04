import { bi, type Localized } from '../i18n';

/**
 * Single source of truth for implementation status wording and per-resource status.
 * Every badge, legend, table and roadmap entry reads from here. Do not promote a status
 * without recorded evidence (see documentation/FEATURE_VERIFICATION.md).
 */

// Short badge labels (one vocabulary for the whole site).
export const statuses = {
  recorded: bi('Foundation implemented', '基盤実装済み'),
  partial: bi('Partially implemented', '一部実装済み'),
  metadata: bi('Configuration-level implementation', '構成管理・設定機能'),
  developing: bi('In development', '開発中'),
  planned: bi('Planned', '開発予定'),
  pending: bi('Development scope', '開発対象'),
  reference: bi('Design approach', '設計方式'),
} as const;
export type Status = keyof typeof statuses;

// Longer definitions shown once in the shared legend.
export const statusDefinitions: Record<Status, Localized> = {
  recorded: bi('The development record covers foundational implementation for the stated capability.', '記載した機能の土台が開発記録にあります。'),
  partial: bi('A subset is recorded. Coverage gaps remain.', '一部の機能が記録されています。未対応の範囲があります。'),
  metadata: bi('Configuration is stored and checked. Packet forwarding or rule enforcement is not claimed.', '構成を保持して検証します。パケット転送やルール適用は主張していません。'),
  developing: bi('Work is under way.', '開発を進めています。'),
  planned: bi('Future work.', '今後の開発対象です。'),
  pending: bi('The capability is in scope. An implementation stage is not assigned.', '開発対象の機能です。実装段階は設定していません。'),
  reference: bi('Design context or a possible approach, not an implementation claim.', '設計の参照先や候補となる方式です。実装を示すものではありません。'),
};

export const statusAxes = {
  title: bi('How to read the statuses', 'ステータスの見方'),
  model: bi('Resource model', 'リソースモデル'),
  modelBody: bi('Definitions, metadata, management APIs, validation and relationships kept by the management layer.', '管理側が保持する定義、メタデータ、管理API、検証、リソース間の関係。'),
  runtime: bi('Runtime', '実行時の動作'),
  runtimeBody: bi('Whether virtual machines, networks, packet forwarding, firewalls and guest boots actually work.', '仮想マシン、ネットワーク、パケット転送、ファイアウォール、ゲストの起動が実際に動作するか。'),
  note: bi('The configuration model describes what the control plane manages. Runtime describes what executes on the host. The scope reflects selected AWS concepts and does not assert full AWS API compatibility.', '構成モデルは制御プレーンが管理する対象、実行時の動作はホスト側で動く機能を指します。AWSの一部の機能を参考にした開発範囲であり、AWS APIとの完全互換を示すものではありません。'),
};

// Technology-level keys used by the Infrastructure Engine data. Labels come from the table above.
export const technologyStatuses = {
  recorded: statuses.recorded,
  'partially-implemented': statuses.partial,
  'pending-verification': statuses.pending,
  'architectural-reference': statuses.reference,
  planned: statuses.planned,
} as const;
export type TechnologyStatus = keyof typeof technologyStatuses;

export interface ResourceStatus {
  /** Status of the resource model (definitions, metadata, APIs, validation). */
  model: Status;
  /** Status of the runtime technology that would carry the resource out. */
  runtime: TechnologyStatus;
}

export const resourceStatus: Record<string, ResourceStatus> = {
  AMI: { model: 'pending', runtime: 'pending-verification' },
  'Key Pairs': { model: 'pending', runtime: 'pending-verification' },
  'Elastic Network Interfaces': { model: 'pending', runtime: 'pending-verification' },
  'Virtual Private Gateway': { model: 'pending', runtime: 'pending-verification' },
  'EC2-style compute': { model: 'recorded', runtime: 'recorded' },
  VPC: { model: 'recorded', runtime: 'pending-verification' },
  Subnets: { model: 'recorded', runtime: 'pending-verification' },
  'Route tables': { model: 'recorded', runtime: 'pending-verification' },
  'Internet Gateway': { model: 'recorded', runtime: 'pending-verification' },
  'Elastic IP': { model: 'recorded', runtime: 'pending-verification' },
  'Public access / SSH': { model: 'recorded', runtime: 'recorded' },
  'NAT Gateway': { model: 'metadata', runtime: 'pending-verification' },
  'Security Groups': { model: 'partial', runtime: 'pending-verification' },
  'Reachability analysis': { model: 'metadata', runtime: 'pending-verification' },
  'VPN / Virtual Private Gateway': { model: 'pending', runtime: 'pending-verification' },
  'Storage / volumes': { model: 'pending', runtime: 'pending-verification' },
  'Network ACLs': { model: 'planned', runtime: 'planned' },
  'VPC Endpoints': { model: 'planned', runtime: 'planned' },
  'Transit Gateway': { model: 'planned', runtime: 'planned' },
  'Elastic Load Balancing': { model: 'planned', runtime: 'planned' },
  'Auto Scaling': { model: 'planned', runtime: 'planned' },
  'Advanced IAM': { model: 'planned', runtime: 'planned' },
  'CloudWatch-style monitoring': { model: 'planned', runtime: 'planned' },
  'Cost management': { model: 'planned', runtime: 'planned' },
  'AWS CloudFormation': { model: 'planned', runtime: 'planned' },
  'Console modernization': { model: 'planned', runtime: 'planned' },
};
