import { bi, type Localized } from '../i18n';

/**
 * Single source of truth for implementation status wording and per-resource status.
 * Every badge, legend, table and roadmap entry reads from here. Do not promote a status
 * without recorded evidence (see documentation/FEATURE_VERIFICATION.md).
 */

// Short badge labels (one vocabulary for the whole site).
export const statuses = {
  recorded: bi('Recorded', '開発記録あり'),
  partial: bi('Partial', '一部実装'),
  metadata: bi('Metadata & validation', 'メタデータ・検証'),
  developing: bi('In development', '開発中'),
  planned: bi('Planned', '開発予定'),
  pending: bi('Pending verification', '確認待ち'),
  reference: bi('Reference', '関連技術'),
} as const;
export type Status = keyof typeof statuses;

// Longer definitions shown once in the shared legend.
export const statusDefinitions: Record<Status, Localized> = {
  recorded: bi('Implementation is recorded in the supplied development history. It has not been independently verified in source or at runtime.', '提供された開発記録に実装が残っています。ソースや実行環境での独立した検証は未実施です。'),
  partial: bi('A subset is recorded. Coverage gaps remain.', '一部の機能が記録されています。未対応の範囲があります。'),
  metadata: bi('Configuration is stored and checked. Packet forwarding or rule enforcement is not claimed.', '構成を保持して検証します。パケット転送やルール適用は主張していません。'),
  developing: bi('Work is under way.', '開発を進めています。'),
  planned: bi('Future work.', '今後の開発対象です。'),
  pending: bi('Needs source or runtime evidence before any implementation claim.', '実装を主張する前に、ソースや実環境での確認が必要です。'),
  reference: bi('Design context or a possible approach, not an implementation claim.', '設計の参照先や候補となる方式です。実装を示すものではありません。'),
};

export const statusAxes = {
  title: bi('How to read the statuses', 'ステータスの見方'),
  model: bi('Resource model', 'リソースモデル'),
  modelBody: bi('Definitions, metadata, management APIs, validation and relationships kept by the management layer.', '管理側が保持する定義、メタデータ、管理API、検証、リソース間の関係。'),
  runtime: bi('Runtime', '実行時の動作'),
  runtimeBody: bi('Whether virtual machines, networks, packet forwarding, firewalls and guest boots actually work.', '仮想マシン、ネットワーク、パケット転送、ファイアウォール、ゲストの起動が実際に動作するか。'),
  note: bi('A resource can be recorded as a model while its runtime is still pending verification. "-style" and "-inspired" mean modeled on the AWS concept, not API-compatible.', 'リソースモデルが記録されていても、実行時の動作は確認待ちの場合があります。「〜型」「AWSを参考にした」は、AWSの考え方を参考にしたことを示し、API互換を意味しません。'),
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

export const techStatusKey: Record<TechnologyStatus, Status> = { recorded: 'recorded', 'partially-implemented': 'partial', 'pending-verification': 'pending', 'architectural-reference': 'reference', planned: 'planned' };

export interface ResourceStatus {
  /** Status of the resource model (definitions, metadata, APIs, validation). */
  model: Status;
  /** Status of the runtime technology that would carry the resource out. */
  runtime: TechnologyStatus;
  /** What is and is not established at runtime. */
  runtimeNote: Localized;
}

const future = bi('Future work. No runtime claim.', '今後の開発対象です。実行時の動作は主張していません。');

export const resourceStatus: Record<string, ResourceStatus> = {
  'EC2-style compute': { model: 'recorded', runtime: 'recorded', runtimeNote: bi('Linux QEMU VM lifecycle is recorded. KVM acceleration, accepted instance profiles and Windows startup need verification.', 'Linux上のQEMU仮想マシンのライフサイクルは記録されています。KVM高速化、対応インスタンスの構成、Windowsの起動は確認が必要です。') },
  VPC: { model: 'recorded', runtime: 'pending-verification', runtimeNote: bi('How far VPC definitions are carried out on host networking is not yet verified.', 'VPCの定義がホスト側のネットワークにどこまで反映されるかは、確認待ちです。') },
  Subnets: { model: 'recorded', runtime: 'pending-verification', runtimeNote: bi('Guest placement on host network segments is not yet verified.', 'ゲストがホスト側のネットワーク区画にどう配置されるかは、確認待ちです。') },
  'Route tables': { model: 'recorded', runtime: 'pending-verification', runtimeNote: bi('Routes are validated as configuration. Kernel routing behavior is not yet verified.', 'ルートは構成として検証します。カーネルでの経路制御は確認待ちです。') },
  'Internet Gateway': { model: 'recorded', runtime: 'pending-verification', runtimeNote: bi('Attachments and public routes are evaluated from metadata. External connectivity and host forwarding are not yet verified.', 'アタッチ状態と公開ルートはメタデータから評価します。外部接続とホストでの転送は確認待ちです。') },
  'Elastic IP': { model: 'recorded', runtime: 'pending-verification', runtimeNote: bi('Address associations are recorded. Bindings and access behavior need runtime checks.', 'アドレスの関連付けは記録されています。バインドとアクセス動作は実環境での確認が必要です。') },
  'Public access / SSH': { model: 'recorded', runtime: 'recorded', runtimeNote: bi('SSH forwarding workflows are recorded. End-to-end reachability still needs testing.', 'SSH転送のワークフローは記録されています。エンドツーエンドの到達性は確認が必要です。') },
  'NAT Gateway': { model: 'metadata', runtime: 'pending-verification', runtimeNote: bi('Packet forwarding and address translation are not verified.', 'パケット転送とアドレス変換は確認されていません。') },
  'Security Groups': { model: 'partial', runtime: 'pending-verification', runtimeNote: bi('Allow/deny enforcement and connection tracking are not verified.', '許可・拒否ルールの適用とコネクション追跡は確認されていません。') },
  'Reachability analysis': { model: 'metadata', runtime: 'pending-verification', runtimeNote: bi('Predicted paths have not yet been compared with real traffic.', '予測した経路は、実際の通信とまだ照合されていません。') },
  'VPN / Virtual Private Gateway': { model: 'pending', runtime: 'pending-verification', runtimeNote: bi('Resources, tunnels and WireGuard integration are not verified.', 'リソース、トンネル、WireGuard連携は確認されていません。') },
  'Storage / volumes': { model: 'pending', runtime: 'pending-verification', runtimeNote: bi('Association of disks, instance metadata and persistent storage is not verified.', 'ディスク、インスタンス情報、永続ストレージの関連付けは確認されていません。') },
  'Network ACLs': { model: 'planned', runtime: 'planned', runtimeNote: future },
  'VPC Endpoints': { model: 'planned', runtime: 'planned', runtimeNote: future },
  'Transit Gateway': { model: 'planned', runtime: 'planned', runtimeNote: future },
  'Elastic Load Balancing': { model: 'planned', runtime: 'planned', runtimeNote: future },
  'Auto Scaling': { model: 'planned', runtime: 'planned', runtimeNote: future },
  'Advanced IAM': { model: 'planned', runtime: 'planned', runtimeNote: future },
  'CloudWatch-style monitoring': { model: 'planned', runtime: 'planned', runtimeNote: future },
  'Cost management': { model: 'planned', runtime: 'planned', runtimeNote: future },
  'AWS CloudFormation': { model: 'planned', runtime: 'planned', runtimeNote: future },
  'Console modernization': { model: 'planned', runtime: 'planned', runtimeNote: future },
};
