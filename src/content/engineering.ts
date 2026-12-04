import { bi, type Localized } from '../i18n';

interface CaseStudy {
  title: Localized;
  problem: Localized;
  considerations: Localized;
  approach: Localized;
  value: Localized;
  outcome: Localized;
}

export const cases: CaseStudy[] = [
  {
    title: bi('AWS-inspired resource model', 'AWSを参考にしたリソースモデル'),
    problem: bi('Compute, networking and security resources have shared lifecycle dependencies.', 'コンピュート、ネットワーク、セキュリティの各リソースはライフサイクル上で依存します。'),
    considerations: bi('Ownership and identity must stay consistent across operations and resource types.', '操作やリソース種別をまたいで所属と識別子の整合性を保つ必要があります。'),
    approach: bi('Use typed resource models, consistent identifiers, relationship checks and lifecycle-aware operations.', '型を持つリソースモデル、一貫した識別子、関連付けの検証、ライフサイクルに応じた操作を採用します。'),
    value: bi('Reject invalid associations before they alter infrastructure state.', '不整合な関連付けをインフラ状態の変更前に検出できます。'),
    outcome: bi("The resource model is the foundation for checking dependencies before applying changes.", "構成変更前に依存関係を扱う土台として、リソースモデルを設計しています。"),
  },
  {
    title: bi('QEMU virtual machine lifecycle', 'QEMU仮想マシンのライフサイクル'),
    problem: bi('A console operation has to reach a local VM and track the resulting state.', 'コンソールの操作をローカルの仮想マシンに反映し、その結果の状態を追跡する必要があります。'),
    considerations: bi('Requested state may diverge from the hypervisor process after a partial failure.', '処理が途中で失敗すると、要求した状態とハイパーバイザー側の実態に差が生じます。'),
    approach: bi('Coordinate QEMU operations with instance metadata and connectivity setup.', 'QEMUの操作をインスタンス情報の管理と接続設定に連携させます。'),
    value: bi('Makes VM operations traceable from the control plane to the runtime.', '制御プレーンから実行環境まで、VM操作の結果を追跡できます。'),
    outcome: bi("The QEMU lifecycle is the compute foundation. Supported profiles and recovery paths remain separate work.", "QEMUのライフサイクル管理を仮想化の土台とし、構成プロファイルと障害復旧経路は別に扱います。"),
  },
  {
    title: bi('Network broker and privilege separation', 'ネットワークブローカーと権限の分離'),
    problem: bi('Creating namespaces, bridges and TAP interfaces needs privileges that the control plane should not hold.', '名前空間、ブリッジ、TAPの作成には特権が必要ですが、制御プレーンに特権を持たせたくありません。'),
    considerations: bi('Resources must land in the correct namespace, descriptor ownership must be clear, and unknown outcomes must not be adopted blindly.', 'リソースを正しい名前空間に作る必要があり、ディスクリプタの所有を明確にし、結果が不明な操作を安易に引き継がないことが求められます。'),
    approach: bi('A Python broker accepts authenticated requests over Unix sockets, performs only narrow operations and records transactions in a durable journal.', 'Pythonのブローカーが、Unixソケット上の認証済みリクエストを受け、用途を絞った操作だけを実行し、永続ジャーナルにトランザクションを記録します。'),
    value: bi('Keeps privileged work small and auditable, and separates it from application logic.', '特権が必要な処理を小さく監査しやすい範囲に限定し、アプリケーションの処理から切り離せます。'),
    outcome: bi('The broker foundation is implemented. Integration with the QEMU runtime and its qualification continue for Version 1.', 'ブローカーの基盤は実装済みです。QEMU実行基盤との統合と評価をVersion 1に向けて進めています。'),
  },
  {
    title: bi('NAT route validation', 'NAT向けルートの検証'),
    problem: bi('A NAT route can reference a missing, unusable or cross-VPC gateway.', 'NAT向けルートが、存在しない、利用できない、または別VPCのゲートウェイを参照する可能性があります。'),
    considerations: bi('Target type, resource existence, lifecycle state and ownership all affect validity.', 'ターゲット種別、リソースの存在、状態、所属VPCが妥当性を左右します。'),
    approach: bi('Normalize target types and validate existence, state and VPC consistency.', 'ターゲット種別を正規化し、存在、状態、VPCの整合性を検証します。'),
    value: bi('Surfaces configuration errors before a route is accepted.', 'ルートを受理する前に設定ミスを検出できます。'),
    outcome: bi("NAT route evaluation works at the configuration level. Packet translation and forwarding are separate runtime capabilities.", "NAT向けルートは構成として評価します。パケット変換と転送は別の実行時機能です。"),
  },
  {
    title: bi('Network reachability evaluation', 'ネットワーク到達性の評価'),
    problem: bi('A valid route entry can still belong to an incomplete end-to-end path.', '個々のルートが妥当でも、経路全体が成立しないことがあります。'),
    considerations: bi('Subnet routing, NAT state, VPC ownership and gateway attachments can each break the path.', 'サブネットルート、NATの状態、VPCの所属、ゲートウェイのアタッチが経路の成立に影響します。'),
    approach: bi('Evaluate the linked resources and report which prerequisite fails.', '関連リソースをたどって評価し、不足している前提条件を明らかにします。'),
    value: bi('Helps narrow configuration faults before packet-level troubleshooting.', 'パケットレベルの障害解析の前に、構成上の原因を絞り込めます。'),
    outcome: bi("Configuration analysis produces a candidate path. Packet-level tests measure delivery on the actual path.", "構成分析で経路の候補を示し、実際の到達はパケットレベルのテストで測定します。"),
  },
  {
    title: bi('Test-state isolation', 'テスト状態の分離'),
    problem: bi('Infrastructure tests can contaminate operational resource state.', 'インフラのテストが運用用のリソース状態に影響を与える可能性があります。'),
    considerations: bi('All fixture writes and cleanup must resolve to the same isolated location.', 'フィクスチャの書き込みとクリーンアップが、同じ分離先に限定される必要があります。'),
    approach: bi('Use a dedicated test-state directory through a dedicated state location and review isolation independently.', 'テスト専用の保存先を指定してテスト専用の状態ディレクトリを指定し、隔離動作を独立レビューします。'),
    value: bi('Makes stateful regression tests repeatable without touching operational data.', '運用データに触れず、状態を伴う回帰テストを繰り返せます。'),
    outcome: bi("The design separates test state from operational data. Coverage depends on which operations use the isolated store.", "テスト状態を運用データから分離する設計です。分離の対象範囲は、専用の保存先を使う操作によって決まります。"),
  },
  {
    title: bi('Dependency-safe cleanup', '依存関係を考慮した安全な削除'),
    problem: bi('Removing resource records can affect associated network resources or runtime state.', 'リソース情報の削除が、関連するネットワークリソースや実行時の状態に影響することがあります。'),
    considerations: bi('Dependent resources may need detachment, reassignment or a separately authorized cleanup.', '依存リソースによっては、デタッチ、再割り当て、個別承認による削除が必要です。'),
    approach: bi('Analyze dependencies, produce a dry-run plan and review before destructive actions.', '依存関係を調査し、ドライラン計画を作成して、破壊的な操作の前にレビューします。'),
    value: bi('Operators can review the blast radius before changing infrastructure.', '変更前にインフラへの影響範囲を確認できます。'),
    outcome: bi("The work covers dependency analysis and dry-run planning. The cleanup itself is outside the scope of this work.", "依存関係の分析とドライラン計画までを対象とし、クリーンアップの実行はこの取り組みの範囲に含めません。"),
  },
  {
    title: bi('AWS-inspired console design', 'AWSを参考にしたコンソール設計'),
    problem: bi('Operators need consistent workflows across different infrastructure resource types.', '管理対象のリソース種別が変わっても一貫した操作フローが必要です。'),
    considerations: bi('Resource identity, state and relationships should remain recognizable across lists, details and forms.', '一覧、詳細、入力フォームで識別子、状態、関連付けが把握できる必要があります。'),
    approach: bi('Use Next.js, TypeScript and Cloudscape with reusable icons and shared interaction patterns.', 'Next.js、TypeScript、Cloudscapeを使用し、アイコンと操作パターンを共通化します。'),
    value: bi('Reduces the need to relearn routine infrastructure operations.', '定型のインフラ操作を画面ごとに覚え直す負担を減らせます。'),
    outcome: bi("The approved console captures show the service catalog, launch configuration, VPC management and key pairs.", "公開許諾済みのコンソール画面で、サービス一覧、起動構成、VPC管理、キーペアの操作を示しています。"),
  },
  {
    title: bi('Infrastructure portability', 'インフラ構成の移植性'),
    problem: bi('A local resource model needs explicit mappings to produce deployable AWS definitions.', 'ローカルリソースモデルからAWSにデプロイ可能な定義を作るには明示的な対応付けが必要です。'),
    considerations: bi('Unsupported properties, dependencies and provider defaults can change deployment behavior.', '未対応プロパティ、依存関係、プロバイダー側の既定値でデプロイ時の挙動が変わります。'),
    approach: bi('Define CloudFormation mappings, explicit compatibility boundaries and validation rules.', 'CloudFormationへのマッピング、互換性の境界、検証ルールを設計します。'),
    value: bi('Makes supported definitions transferable and exposes gaps before deployment.', '対応する定義を移植し、デプロイ前に差分を把握できます。'),
    outcome: bi("The next milestone is an explicit resource mapping and template validation for a supported subset.", "次の到達点は、対象リソースの明示的なマッピングとテンプレート検証です。"),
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

export const technologies = [
  [bi('Console and control plane', 'コンソール・制御プレーン'), [
    ['Next.js', bi('Structure console pages and management application routes.', 'コンソール画面と管理アプリのルーティングを構成。')],
    ['React', bi('Compose reusable resource-management views.', '再利用できるリソース管理画面を構成。')],
    ['TypeScript', bi('Type resource models and API contracts.', 'リソースモデルとAPI契約を型で定義。')],
    ['Cloudscape Design System', bi('Provide components for infrastructure management workflows.', 'インフラ管理フローに適したUIコンポーネントを提供。')],
    ['Node.js', bi('Run the control plane, REST APIs and resource orchestration.', '制御プレーン、REST API、リソースのオーケストレーションを実行。')],
  ]],
  [bi('Virtualization, containers and storage', '仮想化・コンテナ・ストレージ'), [
    ['QEMU', bi('Run full guest operating systems, with KVM acceleration where the host supports it.', 'ゲストOSを実行。ホストが対応する場合はKVMで高速化。')],
    ['QMP', bi('Control running guests through the QEMU Machine Protocol.', 'QEMU Machine Protocolで稼働中のゲストを制御。')],
    ['cloud-init', bi('Initialize supported Linux guests with identity and SSH keys.', '対応するLinuxゲストを、識別情報とSSH鍵で初期化。')],
    ['qemu-img', bi('Create and manage QCOW2 and RAW virtual disks.', 'QCOW2とRAWの仮想ディスクを作成・管理。')],
    ['Docker Engine', bi('Run sandbox containers and LocalStack on separate execution paths.', 'サンドボックスのコンテナとLocalStackを、独立した実行経路で動かす。')],
  ]],
  [bi('Native networking and security', 'ネイティブネットワーク・セキュリティ'), [
    ['Python network broker', bi('Perform narrowly authorized privileged network operations.', '権限の必要なネットワーク操作を、用途を絞って認証付きで実行。')],
    ['Network namespaces', bi('Isolate each VPC, including overlapping CIDRs.', 'CIDRが重複する場合も含め、VPCごとに分離。')],
    ['Netlink', bi('Configure links, addresses and routes programmatically.', 'リンク、アドレス、経路をプログラムから設定。')],
    ['Linux bridge · TAP · veth', bi('Segment subnets and connect guests and namespaces.', 'サブネットを分け、ゲストと名前空間を接続。')],
    ['nftables · conntrack', bi('Apply stateful and stateless policy, NAT and address mapping.', 'ステートフル・ステートレスなポリシー、NAT、アドレス変換を適用。')],
  ]],
  [bi('AWS services and portability', 'AWSサービス・移植性'), [
    ['LocalStack', bi('Back supported S3, SQS and SNS operations as a separate path.', '対応するS3、SQS、SNSの操作を、独立した経路で提供。')],
    ['AWS SDK for JavaScript', bi('Call local AWS service endpoints from the control plane.', '制御プレーンからローカルのAWSサービスのエンドポイントを呼び出す。')],
    ['AWS CloudFormation', bi('Existing template engine, and the future export target for portable definitions.', '既存のテンプレートエンジン。移植可能な定義の将来の出力先。')],
    ['Git', bi('Track implementation history and support review.', '実装履歴を管理しレビューを支援。')],
  ]],
] as const;

export const profile = {
  intro: bi('I design and develop CloudLab as an independent infrastructure engineering project, focusing on virtualization, networking, security, resource management and cloud automation.', 'AWSのインフラ構成を参考に、仮想化、ネットワーク、セキュリティ、インフラ管理APIを組み合わせたCloudLabの設計・開発を進めています。'),
  interests: bi('AWS infrastructure, Linux server engineering, network engineering, virtualization, automation, security architecture and full-stack infrastructure tooling.', 'AWSクラウド基盤、Linuxサーバー、ネットワーク、仮想化、インフラ自動化、セキュリティ設計、フルスタックなインフラ管理ツール。'),
  duties: [
    bi('Project concept and development purpose', 'プロジェクトの構想と開発目的'),
    bi('Architecture design and AWS service research', 'アーキテクチャ設計とAWSサービスの調査'),
    bi('Technology selection and infrastructure design', '技術選定とインフラ設計'),
    bi('Resource modeling and development planning', 'リソースモデルの設計と開発計画'),
    bi('Supervision of AI-assisted implementation', 'AIを活用した実装の管理'),
    bi('Technical review, validation and troubleshooting', '技術レビュー、検証、障害調査'),
    bi('Security design decisions', 'セキュリティ設計の判断'),
    bi('Documentation', 'ドキュメントの作成'),
  ],
};
