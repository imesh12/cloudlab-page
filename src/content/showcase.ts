import { bi } from '../i18n';

export interface Screenshot {
  id: string;
  filename: string;
  title: ReturnType<typeof bi>;
  description: ReturnType<typeof bi>;
  available: boolean;
  alt?: ReturnType<typeof bi>;
  /** Intrinsic pixel size of the shipped WebP, so the <img> reserves its real aspect ratio before it loads. */
  width: number;
  height: number;
}

// Intrinsic dimensions of public/screenshots/*.webp (read from the files; update if an image is replaced).
const dimensions: Record<string, readonly [number, number]> = {
  'console-services': [1903, 895],
  'ec2-ami-catalog': [1908, 714],
  'ec2-create-key-pair': [1914, 835],
  'ec2-key-pairs': [1904, 889],
  'ec2-launch-configuration': [1907, 897],
  'ec2-launch-instance': [1906, 875],
  'vpc-dashboard': [1878, 829],
};

const slots = [
  ['console-services', 'Services catalog', 'サービスカタログ', 'The console service menu groups entry points for infrastructure workflows in one place.', 'コンソールのサービスメニューから、複数のインフラ機能の管理画面へ移動できます。'],
  ['console-home', 'Management console', '管理コンソール', 'Service entry points and infrastructure overview.', 'サービスへの入口とインフラ構成の概要。'],
  ['ec2-dashboard', 'EC2 dashboard', 'EC2ダッシュボード', 'Compute resource summary and common actions.', 'コンピュートリソースの概要と主要操作。'],
  ['ec2-instances', 'EC2 instances', 'EC2インスタンス', 'Instance inventory and state columns.', 'インスタンス一覧と状態列。'],
  ['ec2-launch-instance', 'Launch instance — choose a machine image', 'インスタンス起動 — マシンイメージの選択', 'Selecting a CloudLab-local machine image from the Quick Start catalog.', 'Quick Startカタログからローカルのマシンイメージを選択する画面。'],
  ['ec2-launch-configuration', 'Launch instance — review configuration', 'インスタンス起動 — 構成の確認', 'The complete instance configuration — image, type, key pair, network and storage — before launch.', 'イメージ・インスタンスタイプ・キーペア・ネットワーク・ストレージなど、起動前のインスタンス構成全体。'],
  ['ec2-instance-details', 'Instance details', 'インスタンス詳細', 'Instance identity, state and network relationships.', 'インスタンスの識別情報、状態、ネットワークとの関係。'],
  ['ec2-ami-catalog', 'AMI Catalog', 'AMIカタログ', 'Registered local machine images, filterable by operating system, architecture and state.', 'OS・アーキテクチャ・状態で絞り込める、登録済みのローカルマシンイメージ一覧。'],
  ['ec2-key-pairs', 'Key Pairs', 'キーペア', 'Registered SSH key pairs, listed by fingerprint and public key only.', 'フィンガープリントと公開鍵のみで一覧表示される、登録済みのSSHキーペア。'],
  ['ec2-create-key-pair', 'Create key pair', 'キーペアの作成', 'Naming a new key pair and choosing its type (ED25519 or RSA).', '新しいキーペアの名前と種類（ED25519またはRSA）を指定する画面。'],
  ['vpc-dashboard', 'VPC dashboard', 'VPCダッシュボード', 'Virtual network resources and navigation.', '仮想ネットワークのリソースとナビゲーション。'],
  ['vpc-subnets', 'Subnets', 'サブネット', 'Address ranges and parent VPC associations.', 'アドレス範囲と所属VPC。'],
  ['vpc-route-tables', 'Route tables', 'ルートテーブル', 'Destination and routing target configuration.', '宛先とルートターゲットの設定。'],
  ['vpc-internet-gateways', 'Internet Gateways', 'Internet Gateway', 'Gateway resources and VPC attachments.', 'ゲートウェイリソースとVPCへのアタッチ。'],
  ['vpc-nat-gateways', 'NAT Gateways', 'NAT Gateway', 'NAT metadata, state and route relationships.', 'NATのメタデータ、状態、ルートとの関係。'],
  ['ec2-elastic-ips', 'Elastic IP addresses', 'Elastic IPアドレス', 'Local public access associations.', 'ローカルの公開アクセスとの関連付け。'],
  ['ec2-security-groups', 'Security Groups', 'セキュリティグループ', 'Rule definitions and resource associations.', 'ルール定義とリソースの関連付け。'],
  ['vpc-reachability', 'Reachability analysis', '到達性分析', 'Configuration path and validation outcomes.', '構成上の経路と検証結果。'],
];

// Approved for public display in portfolio v1.3.0: real CloudLab console captures, privacy-reviewed.
// All other slots stay defined (future candidates) but unapproved, per documentation/SCREENSHOT_GUIDE.md.
const approvedScreenshots = new Set<string>([
  'console-services',
  'ec2-launch-instance',
  'ec2-launch-configuration',
  'ec2-ami-catalog',
  'ec2-key-pairs',
  'ec2-create-key-pair',
  'vpc-dashboard',
]);

export const screenshots: Screenshot[] = slots.map(([id, en, ja, descEn, descJa]) => ({
  id, filename: `${id}.webp`, title: bi(en, ja), description: bi(descEn, descJa), available: approvedScreenshots.has(id),
  width: dimensions[id]?.[0] ?? 1920, height: dimensions[id]?.[1] ?? 840,
}));

// Cards are rendered only for approved entries whose image file exists in public/screenshots/.
// With none available the page shows a compact evidence note instead of a gallery (see Showcase.astro).
import { existsSync } from 'node:fs';
export const availableScreenshots = screenshots.filter(shot => shot.available && existsSync(`public/screenshots/${shot.filename}`));
export const hasApprovedScreenshots = availableScreenshots.length > 0;

// Convenience lookup used by sections that embed one specific approved screenshot inline
// (Hero, Infrastructure Engine domains) instead of in a gallery.
export const screenshotById: Record<string, Screenshot> = Object.fromEntries(screenshots.map(shot => [shot.id, shot]));

// Where each embedded screenshot actually lives on the page. Drives the compact "Showcase" evidence index
// (Showcase.astro) so the index can link to the primary location instead of duplicating the image.
export interface EvidenceLocation { anchor: string; icon: 'monitor' | 'cpu' | 'disk' | 'network' | 'shield'; label: ReturnType<typeof bi>; ids: readonly string[]; }
const allEvidenceLocations: EvidenceLocation[] = [
  { anchor: 'hero', icon: 'monitor', label: bi('Management console', '管理コンソール'), ids: ['console-services'] },
  { anchor: 'launch-workflow', icon: 'cpu', label: bi('Launch instance workflow', 'インスタンス起動フロー'), ids: ['ec2-launch-instance', 'ec2-launch-configuration'] },
  { anchor: 'ami-catalog-shot', icon: 'disk', label: bi('AMI catalog', 'AMIカタログ'), ids: ['ec2-ami-catalog'] },
  { anchor: 'vpc-dashboard-shot', icon: 'network', label: bi('VPC dashboard', 'VPCダッシュボード'), ids: ['vpc-dashboard'] },
  { anchor: 'key-pair-management', icon: 'shield', label: bi('Key pair management', 'キーペア管理'), ids: ['ec2-key-pairs', 'ec2-create-key-pair'] },
];
export const evidenceLocations: EvidenceLocation[] = allEvidenceLocations.filter(location => location.ids.every(id => approvedScreenshots.has(id)));
