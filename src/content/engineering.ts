import { bi, type Localized } from '../i18n';
import type { Status } from './services';

interface CaseStudy {
  title: Localized;
  problem: Localized;
  considerations: Localized;
  approach: Localized;
  value: Localized;
  verification: Localized;
}

export const cases: CaseStudy[] = [
  {
    title: bi('AWS-inspired resource model', 'AWSを参考にしたリソースモデル'),
    problem: bi('Compute, networking and security resources have shared lifecycle dependencies.', 'コンピュート、ネットワーク、セキュリティの各リソースはライフサイクル上で依存します。'),
    considerations: bi('Ownership and identity must stay consistent across operations and resource types.', '操作やリソース種別をまたいで所属と識別子の整合性を保つ必要があります。'),
    approach: bi('Use typed resource models, consistent identifiers, relationship checks and lifecycle-aware operations.', '型を持つリソースモデル、一貫した識別子、関連付けの検証、ライフサイクルに応じた操作を採用します。'),
    value: bi('Reject invalid associations before they alter infrastructure state.', '不整合な関連付けをインフラ状態の変更前に検出できます。'),
    verification: bi('Recorded design. Confirm validation coverage and error handling in source.', '開発記録に基づく設計。検証範囲と異常系をソースで確認します。'),
  },
  {
    title: bi('QEMU virtual machine lifecycle', 'QEMU仮想マシンのライフサイクル'),
    problem: bi('A console operation has to reach a local VM and track the resulting state.', 'コンソールの操作をローカルの仮想マシンに反映し、その結果の状態を追跡する必要があります。'),
    considerations: bi('Requested state may diverge from the hypervisor process after a partial failure.', '処理が途中で失敗すると、要求した状態とハイパーバイザー側の実態に差が生じます。'),
    approach: bi('Coordinate QEMU operations with instance metadata and connectivity setup.', 'QEMUの操作をインスタンス情報の管理と接続設定に連携させます。'),
    value: bi('Makes VM operations traceable from the control plane to the runtime.', '制御プレーンから実行環境まで、VM操作の結果を追跡できます。'),
    verification: bi('Recorded QEMU work. Test start, stop, restart, termination and recovery paths.', 'QEMU関連の開発記録あり。開始、停止、再起動、終了、復旧経路の確認が必要です。'),
  },
  {
    title: bi('NAT route validation', 'NAT向けルートの検証'),
    problem: bi('A NAT route can reference a missing, unusable or cross-VPC gateway.', 'NAT向けルートが、存在しない、利用できない、または別VPCのゲートウェイを参照する可能性があります。'),
    considerations: bi('Target type, resource existence, lifecycle state and ownership all affect validity.', 'ターゲット種別、リソースの存在、状態、所属VPCが妥当性を左右します。'),
    approach: bi('Normalize target types and validate existence, state and VPC consistency.', 'ターゲット種別を正規化し、存在、状態、VPCの整合性を検証します。'),
    value: bi('Surfaces configuration errors before a route is accepted.', 'ルートを受理する前に設定ミスを検出できます。'),
    verification: bi('Metadata validation is recorded. Actual NAT forwarding requires runtime evidence.', 'メタデータ検証の記録あり。実際のNAT転送は実行環境での確認が必要です。'),
  },
  {
    title: bi('Network reachability evaluation', 'ネットワーク到達性の評価'),
    problem: bi('A valid route entry can still belong to an incomplete end-to-end path.', '個々のルートが妥当でも、経路全体が成立しないことがあります。'),
    considerations: bi('Subnet routing, NAT state, VPC ownership and gateway attachments can each break the path.', 'サブネットルート、NATの状態、VPCの所属、ゲートウェイのアタッチが経路の成立に影響します。'),
    approach: bi('Evaluate the linked resources and report which prerequisite fails.', '関連リソースをたどって評価し、不足している前提条件を明らかにします。'),
    value: bi('Helps narrow configuration faults before packet-level troubleshooting.', 'パケットレベルの障害解析の前に、構成上の原因を絞り込めます。'),
    verification: bi('Recorded configuration analysis. Packet-level behavior needs independent tests.', '構成分析の開発記録あり。パケットレベルの動作は別途確認が必要です。'),
  },
  {
    title: bi('Test-state isolation', 'テスト状態の分離'),
    problem: bi('Infrastructure tests can contaminate operational resource state.', 'インフラのテストが運用用のリソース状態に影響を与える可能性があります。'),
    considerations: bi('All fixture writes and cleanup must resolve to the same isolated location.', 'フィクスチャの書き込みとクリーンアップが、同じ分離先に限定される必要があります。'),
    approach: bi('Use a dedicated test-state directory through CLOUDLAB_STATE_DIR and review isolation independently.', 'CLOUDLAB_STATE_DIRでテスト専用の状態ディレクトリを指定し、隔離動作を独立レビューします。'),
    value: bi('Makes stateful regression tests repeatable without touching operational data.', '運用データに触れず、状態を伴う回帰テストを繰り返せます。'),
    verification: bi('The isolation approach is recorded. Complete coverage remains under review.', '分離方式の開発記録あり。対象範囲全体はレビュー中です。'),
  },
  {
    title: bi('Dependency-safe cleanup', '依存関係を考慮した安全な削除'),
    problem: bi('Removing resource records can affect associated network resources or runtime state.', 'リソース情報の削除が、関連するネットワークリソースや実行時の状態に影響することがあります。'),
    considerations: bi('Dependent resources may need detachment, reassignment or a separately authorized cleanup.', '依存リソースによっては、デタッチ、再割り当て、個別承認による削除が必要です。'),
    approach: bi('Analyze dependencies, produce a dry-run plan and review before destructive actions.', '依存関係を調査し、ドライラン計画を作成して、破壊的な操作の前にレビューします。'),
    value: bi('Operators can review the blast radius before changing infrastructure.', '変更前にインフラへの影響範囲を確認できます。'),
    verification: bi('Planning and review approach only. Cleanup execution remains unverified.', '計画とレビューの方針を記載。削除の実行は未確認です。'),
  },
  {
    title: bi('AWS-inspired console design', 'AWSを参考にしたコンソール設計'),
    problem: bi('Operators need consistent workflows across different infrastructure resource types.', '管理対象のリソース種別が変わっても一貫した操作フローが必要です。'),
    considerations: bi('Resource identity, state and relationships should remain recognizable across lists, details and forms.', '一覧、詳細、入力フォームで識別子、状態、関連付けが把握できる必要があります。'),
    approach: bi('Use Next.js, TypeScript and Cloudscape with reusable icons and shared interaction patterns.', 'Next.js、TypeScript、Cloudscapeを使用し、アイコンと操作パターンを共通化します。'),
    value: bi('Reduces the need to relearn routine infrastructure operations.', '定型のインフラ操作を画面ごとに覚え直す負担を減らせます。'),
    verification: bi('Recorded technology choice. Verify current screens and capture approved screenshots.', '技術選定の開発記録あり。現行画面を確認し、公開可能なキャプチャを取得します。'),
  },
  {
    title: bi('Infrastructure portability', 'インフラ構成の移植性'),
    problem: bi('A local resource model needs explicit mappings to produce deployable AWS definitions.', 'ローカルリソースモデルからAWSにデプロイ可能な定義を作るには明示的な対応付けが必要です。'),
    considerations: bi('Unsupported properties, dependencies and provider defaults can change deployment behavior.', '未対応プロパティ、依存関係、プロバイダー側の既定値でデプロイ時の挙動が変わります。'),
    approach: bi('Define CloudFormation mappings, explicit compatibility boundaries and validation rules.', 'CloudFormationへのマッピング、互換性の境界、検証ルールを設計します。'),
    value: bi('Makes supported definitions transferable and exposes gaps before deployment.', '対応する定義を移植し、デプロイ前に差分を把握できます。'),
    verification: bi('Long-term objective. Export, generation and AWS deployment are planned.', '長期目標。エクスポート、テンプレート生成、AWSへの展開は開発予定です。'),
  },
];

export const quality = {
  lead: bi('The process favors phased design, isolated test state and independent review.', '段階的な設計、テスト状態の分離、独立したレビューを重視した進め方です。'),
  stages: [
    bi('Phase-based implementation and architecture planning', '段階的な実装とアーキテクチャ設計'),
    bi('Feature isolation and safe state management', '機能の切り分けと安全な状態管理'),
    bi('Type checks, build verification and regression tests', '型チェック、ビルド検証、回帰テスト'),
    bi('Independent technical and security reviews', '独立した技術レビューとセキュリティレビュー'),
    bi('Documentation-driven development', 'ドキュメントを軸にした開発'),
  ],
  ai: bi('CloudLab uses AI-assisted software engineering. The developer owns requirements, architecture, technology choices, implementation supervision, technical validation and development direction. Codex and Claude Code are development and review tools.', 'CloudLabは、AIを活用した開発手法を取り入れた個人開発プロジェクトです。要件定義、設計方針、技術選定、実装内容の確認、技術検証、開発方針の管理は開発者が担います。CodexとClaude Codeを開発・レビューに活用しています。'),
};

export const roadmap: { title: Localized; items: Localized; status: Status }[] = [
  { title: bi('Platform foundation', 'プラットフォーム基盤'), items: bi('AWS-inspired console, resource models, compute management and virtualization integration.', 'AWSを参考にした管理コンソール、リソースモデル、コンピュート管理、仮想化との連携。'), status: 'recorded' },
  { title: bi('Virtual networking', '仮想ネットワーク'), items: bi('Resource models for VPC, subnets, route tables, Internet Gateway, Elastic IP and NAT metadata and route evaluation. Runtime forwarding is not verified.', 'VPC、サブネット、ルートテーブル、Internet Gateway、Elastic IP、NATのメタデータとルート評価のリソースモデル。実行時の転送は確認されていません。'), status: 'recorded' },
  { title: bi('Security and reliability', 'セキュリティと信頼性'), items: bi('Security group runtime behavior, resource associations, test-state isolation and dependency-safe operations.', 'セキュリティグループの実行時の挙動、リソースの関連付け、テスト状態の分離、安全な依存リソース操作。'), status: 'developing' },
  { title: bi('Advanced networking', '高度なネットワーク機能'), items: bi('Network ACLs, VPC Endpoints, Transit Gateway and expanded connectivity.', 'Network ACL、VPC Endpoint、Transit Gateway、接続機能の拡張。'), status: 'planned' },
  { title: bi('Infrastructure orchestration', 'インフラ構成管理'), items: bi('Load balancing, Auto Scaling and expanded CloudFormation integration.', '負荷分散、Auto Scaling、CloudFormation連携の拡張。'), status: 'planned' },
  { title: bi('Platform expansion', 'プラットフォーム拡張'), items: bi('Advanced IAM, monitoring, cost management and console modernization.', '高度なIAM、監視、コスト管理、コンソール改修。'), status: 'planned' },
  { title: bi('Local-to-AWS deployment', 'ローカルからAWSへのデプロイ'), items: bi('Export infrastructure definitions, validate compatibility, generate CloudFormation templates and deploy supported configurations to AWS.', '構成定義を出力し、互換性を検証してCloudFormationテンプレートを生成し、対応構成をAWSに展開。'), status: 'planned' },
];

export const technologies = [
  [bi('Console and APIs', 'コンソール・API'), [
    ['Next.js', bi('Structure console pages and management application routes.', 'コンソール画面と管理アプリのルーティングを構成。')],
    ['React', bi('Compose reusable resource-management views.', '再利用できるリソース管理画面を構成。')],
    ['TypeScript', bi('Type resource models and API contracts.', 'リソースモデルとAPI契約を型で定義。')],
    ['Cloudscape Design System', bi('Provide components for infrastructure management workflows.', 'インフラ管理フローに適したUIコンポーネントを提供。')],
    ['Node.js', bi('Run JavaScript tooling and application logic.', 'JavaScriptの開発ツールとアプリケーション処理を実行。')],
    ['pnpm', bi('Manage platform dependencies reproducibly.', 'プラットフォームの依存関係を再現可能な形で管理。')],
  ]],
  [bi('Runtime and networking', '実行環境・ネットワーク'), [
    ['QEMU', bi('Provide guest virtualization for local compute.', 'ローカルコンピュート向けにゲストの仮想化を提供。')],
    ['Linux', bi('Provide the host-side infrastructure environment.', 'ホスト側のインフラ環境を提供。')],
    ['WSL2', bi('Provide a Linux development environment on Windows.', 'Windows上でLinux開発環境を提供。')],
    ['TCP/IP', bi('Define connectivity and transport behavior.', '通信とトランスポートの挙動を定義。')],
    ['IPv4 / CIDR', bi('Express address ranges and subnet boundaries.', 'アドレス範囲とサブネット境界を表現。')],
    ['Routing', bi('Model paths and gateway decisions.', '経路とゲートウェイ選択をモデル化。')],
    ['Virtual networking', bi('Connect and isolate local virtual resources.', 'ローカルの仮想リソースを接続・分離。')],
    ['SSH', bi('Provide controlled administrative access to guests.', 'ゲストへの管理アクセスに使用。')],
  ]],
  [bi('Development and AWS references', '開発・AWS参照技術'), [
    ['Git', bi('Track implementation history and support review.', '実装履歴を管理しレビューを支援。')],
    ['Amazon EC2', bi('Reference for compute resource and lifecycle concepts.', 'コンピュートリソースとライフサイクルの参照。')],
    ['Amazon VPC', bi('Reference for virtual networking and isolation models.', '仮想ネットワークと分離モデルの参照。')],
    ['AWS CloudFormation', bi('Future target for portable infrastructure definitions.', '移植可能なインフラ定義の将来の出力先。')],
  ]],
] as const;

export const profile = {
  interests: bi('AWS infrastructure, Linux server engineering, network engineering, infrastructure design and development, virtualization, automation, security architecture and full-stack infrastructure tooling.', 'AWSクラウド基盤、Linuxサーバー、ネットワーク、インフラ設計・構築、仮想化、インフラ自動化、セキュリティ設計、フルスタックなインフラ管理ツール。'),
  responsibilities: bi('Requirements, system architecture, technology selection, resource design, development direction, implementation supervision, testing, technical review and documentation.', '要件定義、システム設計、技術選定、リソース設計、開発方針、実装内容の確認、テスト、技術レビュー、ドキュメント作成。'),
};
