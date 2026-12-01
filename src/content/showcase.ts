import { bi } from '../i18n';

export interface Screenshot {
  id: string;
  filename: string;
  title: ReturnType<typeof bi>;
  description: ReturnType<typeof bi>;
  available: boolean;
  alt?: ReturnType<typeof bi>;
}

const slots = [
  ['console-home', 'Management console', '管理コンソール', 'Service entry points and infrastructure overview.', 'サービスへの入口とインフラ構成の概要。'],
  ['ec2-dashboard', 'EC2 dashboard', 'EC2ダッシュボード', 'Compute resource summary and common actions.', 'コンピュートリソースの概要と主要操作。'],
  ['ec2-instances', 'EC2 instances', 'EC2インスタンス', 'Instance inventory and state columns.', 'インスタンス一覧と状態列。'],
  ['ec2-launch-instance', 'Launch instance workflow', 'インスタンス起動フロー', 'Instance configuration and launch settings.', 'インスタンスの構成と起動設定。'],
  ['ec2-instance-details', 'Instance details', 'インスタンス詳細', 'Instance identity, state and network relationships.', 'インスタンスの識別情報、状態、ネットワークとの関係。'],
  ['vpc-dashboard', 'VPC dashboard', 'VPCダッシュボード', 'Virtual network resources and navigation.', '仮想ネットワークのリソースとナビゲーション。'],
  ['vpc-subnets', 'Subnets', 'サブネット', 'Address ranges and parent VPC associations.', 'アドレス範囲と所属VPC。'],
  ['vpc-route-tables', 'Route tables', 'ルートテーブル', 'Destination and routing target configuration.', '宛先とルートターゲットの設定。'],
  ['vpc-internet-gateways', 'Internet Gateways', 'Internet Gateway', 'Gateway resources and VPC attachments.', 'ゲートウェイリソースとVPCへのアタッチ。'],
  ['vpc-nat-gateways', 'NAT Gateways', 'NAT Gateway', 'NAT metadata, state and route relationships.', 'NATのメタデータ、状態、ルートとの関係。'],
  ['ec2-elastic-ips', 'Elastic IP addresses', 'Elastic IPアドレス', 'Local public access associations.', 'ローカルの公開アクセスとの関連付け。'],
  ['ec2-security-groups', 'Security Groups', 'セキュリティグループ', 'Rule definitions and resource associations.', 'ルール定義とリソースの関連付け。'],
  ['vpc-reachability', 'Reachability analysis', '到達性分析', 'Configuration path and validation outcomes.', '構成上の経路と検証結果。'],
];

const approvedScreenshots = new Set<string>([]);

export const screenshots: Screenshot[] = slots.map(([id, en, ja, descEn, descJa]) => ({
  id, filename: `${id}.webp`, title: bi(en, ja), description: bi(descEn, descJa), available: approvedScreenshots.has(id),
}));

// Cards are rendered only for approved entries whose image file exists in public/screenshots/.
// With none available the page shows a compact evidence note instead of a gallery (see Showcase.astro).
import { existsSync } from 'node:fs';
export const availableScreenshots = screenshots.filter(shot => shot.available && existsSync(`public/screenshots/${shot.filename}`));
export const hasApprovedScreenshots = availableScreenshots.length > 0;
