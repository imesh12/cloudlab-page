import { bi, type Localized } from '../i18n';

export const infrastructureArchitecture = {
  conceptual: bi("Conceptual design", "設計上の構成"),
  machine: {
    title: bi('AMI-style machine image architecture', 'AMI型マシンイメージの設計'),
    intro: bi('A reusable image provides the starting point. Each guest writes to a disk prepared for its own instance.', '再利用可能なイメージを起動元にし、ゲストの書き込みはインスタンス専用のディスクに保存します。'),
    alt: bi('Installation media or base image feeds a local catalog, instance configuration, disk preparation, a QEMU VM, guest initialization, and a running instance.', 'インストールメディアまたはベースイメージから、ローカルカタログ、構成選択、ディスク準備、QEMU仮想マシン、ゲスト初期化を経てインスタンスが稼働します。'),
    formats: bi('Disk and media formats', 'ディスクとメディアの形式'),
    lifecycle: bi('Image metadata and lifecycle', 'イメージのメタデータとライフサイクル'),
    comparison: bi('AWS AMI and CloudLab local image', 'AWS AMIとCloudLabのローカルイメージ'),
    aws: bi('An Amazon Machine Image supplies the software needed to boot an EC2 instance and includes configuration such as block-device mappings. AWS uses AMIs to launch instances and governs their visibility and launch permissions.', 'Amazon Machine Imageは、EC2インスタンスの起動に必要なソフトウェアと、ブロックデバイスマッピングなどの設定を提供します。AWSではAMIを使ってインスタンスを起動し、公開範囲や起動権限を管理します。'),
    local: bi('The CloudLab catalog references local base disks or installer media and records OS family, CPU architecture, boot mode, format and provenance. QEMU attaches an instance-specific writable disk.', 'CloudLabのカタログは、ローカルのベースディスクまたはインストールメディアを参照し、OS系統、CPUアーキテクチャ、起動方式、形式、取得元を記録します。QEMUはインスタンス専用の書き込み可能なディスクを接続します。'),
    migration: bi('An AWS migration requires separate validation of the guest OS, boot mode, drivers, licensing and import requirements, plus format conversion where needed. Local images have no automatic AMI compatibility.', 'AWSへの移行では、ゲストOS、起動方式、ドライバー、ライセンス、インポート要件を個別に検証し、必要に応じて形式を変換します。ローカルイメージにAMI互換性が自動的に付与されることはありません。'),
  },
  provisioning: {
    title: bi('EC2-style provisioning workflow', 'EC2型インスタンスのプロビジョニング'),
    intro: bi('Instance creation ties compute sizing, an image and network resources to a local QEMU guest.', 'インスタンス作成では、コンピュートの割り当て、イメージ、ネットワークリソースをローカルのQEMUゲストにひも付けます。'),
    alt: bi('Image, sizing and network inputs pass through validation, disk preparation and QEMU startup. Outputs are guest execution, instance state and connectivity where supported.', 'イメージ、リソース割り当て、ネットワークの入力から、検証、ディスク準備、QEMU起動を経て、ゲスト稼働、インスタンス状態、対応範囲での接続性につながります。'),
    caveat: bi("The compute foundation covers the Linux QEMU lifecycle. Image and instance profiles, Windows boot and host attachment are separate development scopes.", "コンピュート基盤ではLinux上のQEMU VMのライフサイクルを扱います。イメージとインスタンスの構成プロファイル、Windowsの起動、ホストネットワークへの接続は別の開発範囲です。"),
  },
  linux: {
    title: bi('Linux-Based Virtual Networking', 'Linuxベースの仮想ネットワーク基盤'),
    intro: bi('The VPC control plane models configuration. The Linux data plane built on namespaces, bridges, TAP interfaces and nftables attaches guests to isolated segments and carries packets.', 'VPC制御プレーンが構成を管理します。名前空間、ブリッジ、TAP、nftablesで構成するLinuxのデータプレーンが、ゲストを分離されたネットワーク区画につなぎ、パケットを転送します。'),
    alt: bi('The VPC control plane feeds Linux networking, virtual segments, virtual interfaces and QEMU guests. Dashed connections mark design paths for guest attachment, firewall enforcement and external connectivity.', 'VPC制御プレーンからLinuxネットワーク、仮想セグメント、仮想インターフェース、QEMUゲストにつながります。破線はゲスト接続、ファイアウォール適用、外部接続の設計上の経路を示します。'),
    solid: bi('Conceptual relationship', '構成上の関係（概念）'),
    dashed: bi("Runtime design path", "実行時の設計経路"),
  },
};

export const imageFormats = [
  ['QCOW2', bi('Virtual disk', '仮想ディスク'), bi('A QEMU format that can grow on demand and support copy-on-write backing images. Backing image relationships must be preserved.', '必要に応じて拡張でき、コピーオンライトでベースディスクを参照できるQEMU形式です。参照関係の維持が必要です。')],
  ['RAW', bi('Virtual disk', '仮想ディスク'), bi('A direct representation of the disk’s blocks without a container-specific metadata layer.', 'コンテナ形式固有のメタデータを持たず、ディスクのブロックをそのまま表現します。')],
  ['ISO', bi('Installation media', 'インストールメディア'), bi('Bootable installer media can be attached to a VM to install the operating system onto a separate writable disk.', '起動可能なインストーラーをVMに接続し、OSを別の書き込み可能なディスクにインストールします。')],
] as const;

export const imageLifecycle = [
  [bi('Register and verify', '登録・検証'), bi('Record the source, checksum, version, architecture, firmware requirements, format and license before admitting an image to a catalog.', 'カタログへ登録する前に取得元、チェックサム、バージョン、アーキテクチャ、ファームウェア要件、形式、ライセンスを記録します。')],
  [bi('Reuse and allocate', '再利用・ディスク割り当て'), bi('Keep the base image immutable. Allocate a fresh disk for an ISO, clone a base, or create a copy-on-write overlay where supported. qemu-img performs offline disk operations.', 'ベースイメージは変更せず、ISO向けの新規ディスク、ベースの複製、または対応環境でのコピーオンライトを用意します。オフラインのディスク操作にはqemu-imgを使います。')],
  [bi('Initialize the guest', 'ゲスト初期化'), bi('A compatible prebuilt guest can use cloud-init and an appropriate data source for first-boot identity and access settings. Installer-based guests follow the OS installation workflow.', '対応する構築済みゲストでは、cloud-initと適切なデータソースで初回起動時の識別情報やアクセスを設定できます。インストールメディアからの起動ではOSのインストール手順を使用します。')],
  [bi('Retire safely', '安全に廃止'), bi('Track which instances and overlays depend on a base. Retire outdated images only after resolving those references and checking retention requirements.', 'インスタンスとオーバーレイが参照するベースを追跡します。参照関係を解消し、保持要件を確認してから旧イメージを廃止します。')],
] as const;

interface ProvisioningStage {
  title: Localized;
  items: Localized[];
}
export const provisioningStages: ProvisioningStage[] = [
  { title: bi('Inputs', '入力'), items: [
    bi('Operating system image and instance type or profile', 'OSイメージとインスタンスタイプまたは構成プロファイル'),
    bi('vCPU, memory and virtual disk', 'vCPU、メモリ、仮想ディスク'),
    bi('VPC, subnet and security group', 'VPC、サブネット、セキュリティグループ'),
    bi('Remote access configuration', 'リモートアクセス設定'),
  ] },
  { title: bi('Processing', '処理'), items: [
    bi('Validate resources and manage the instance record', 'リソースを検証し、インスタンス情報を管理'),
    bi('Prepare the virtual disk and QEMU configuration', '仮想ディスクとQEMUの起動構成を準備'),
    bi('Attach networking where supported and start the guest', '対応範囲でネットワークを接続し、ゲストを起動'),
  ] },
  { title: bi('Outputs', '出力'), items: [
    bi('Linux VM; Windows VM is a target workload', 'Linux VM。Windows VMは対応を想定する用途'),
    bi('Instance state', 'インスタンスの状態'),
    bi('Network connectivity where supported', '対応範囲でのネットワーク接続性'),
  ] },
];

export const networkingLayers = [
  [bi('AWS-inspired configuration', 'AWSを参考にしたリソース構成'), bi('The control plane records VPCs, CIDRs, subnet membership, security policies and route targets. Metadata analysis can assess possible paths from these relationships.', '制御プレーンにVPC、CIDR、サブネットの所属、セキュリティポリシー、ルートターゲットを記録します。リソース間の関係から構成上の到達性を評価できます。')],
  [bi('Segments and guest interfaces', 'セグメントとゲストインターフェース'), bi('A Linux bridge switches Ethernet frames between virtual interfaces, and each subnet maps to a bridge inside its VPC namespace. A TAP interface connects a QEMU virtual NIC to the host side, and veth pairs link separate network namespaces.', 'Linuxブリッジが仮想インターフェース間でEthernetフレームを転送し、各サブネットはVPC名前空間内のブリッジに対応します。TAPがQEMUの仮想NICをホスト側に接続し、vethペアが別々のネットワーク名前空間をつなぎます。')],
  [bi('Forwarding, policy and uplink', '転送・ポリシー・外部接続'), bi('Linux routing and forwarding steer traffic toward the uplink, and Netlink configures links and routes. nftables with conntrack applies stateful filtering, stateless ACL rules and NAT. WireGuard-related modules support encrypted VPN paths.', 'LinuxのルーティングとIP転送でアップリンクへの経路を構成し、Netlinkでリンクと経路を設定します。nftablesとconntrackで、ステートフルなフィルタリング、ステートレスなACL、NATを行います。暗号化VPNにはWireGuard関連のモジュールを使います。')],
  [bi('Runtime verification', '実行時の検証'), bi('Check the actual host interfaces, route tables, packet captures, firewall policy enforcement, NAT translation and VPN tunnels. A metadata reachability result cannot establish that packets reach the guest or exit the host.', '実環境のインターフェース、ルートテーブル、パケットキャプチャ、ファイアウォールの適用、NAT変換、VPNトンネルを確認します。メタデータ上の到達性評価では、ゲストへの到達やホストからの転送は確認できません。')],
] as const;
