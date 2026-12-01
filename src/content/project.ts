import { bi } from '../i18n';
import { hasApprovedScreenshots } from './showcase';

export const project = {
  developerName: '',
  developerTitle: bi('Infrastructure engineer', 'インフラエンジニア'),
  contacts: [] as { label: ReturnType<typeof bi>; url: string }[],
  repositoryUrl: 'https://github.com/imesh12/cloudlab-page',
};

const navItems = [
  ['overview', bi('Overview', '概要')],
  ['services', bi('Services', 'サービス')],
  ['architecture', bi('Architecture', 'アーキテクチャ')],
  ['infrastructure-engine', bi('Infrastructure Engine', '基盤技術')],
  ['showcase', bi('Showcase', '画面紹介')],
  ['engineering', bi('Engineering', '技術課題と設計判断')],
  ['roadmap', bi('Roadmap', 'ロードマップ')],
  ['developer', bi('Developer', '開発者')],
] as const;
// Keep this list in the same order as the sections rendered in Portfolio.astro.
export const nav = navItems.filter(([id]) => id !== 'showcase' || hasApprovedScreenshots);

export const ui = {
  title: bi('CloudLab — Local Cloud Infrastructure Platform', 'CloudLab — AWS互換を目指すローカルクラウド基盤'),
  projectTitle: bi('CloudLab — Local Cloud Infrastructure Platform', 'CloudLab — AWS互換を目指すローカルクラウド基盤'),
  description: bi('An independent infrastructure engineering project working toward AWS compatibility through local virtualization, networking, security and infrastructure management. It implements selected AWS-inspired resource models and operational workflows; full AWS API compatibility is not established.', 'AWSとの互換性を目指し、仮想化、ネットワーク、セキュリティ、インフラ管理機能をローカル環境で実現する個人開発プロジェクトです。現在はAWSを参考にした一部のリソースモデルと運用フローを実装しており、AWS APIとの完全な互換性は確認されていません。'),
  independent: bi('Independent project · Local cloud infrastructure', '個人開発 · ローカルクラウド基盤'),
  headlineA: bi('Build locally.', 'ローカルから、'),
  headlineB: bi('Think cloud.', 'クラウドへ。'),
  hero: bi('An independent infrastructure engineering project working toward AWS compatibility through local virtualization, networking, security and infrastructure management.', 'AWSとの互換性を目指し、仮想化、ネットワーク、セキュリティ、インフラ管理機能をローカル環境で実現する個人開発プロジェクトです。'),
  explore: bi('Explore architecture', 'アーキテクチャを見る'),
  capabilities: bi('Explore AWS resources', 'AWSリソースを見る'),
  heroRole: bi('Designed and directed by one infrastructure engineer. Implementation is AI-assisted.', '設計と開発の方針は開発者1名が担い、実装にはAIを活用しています。'),
  engine: bi('Infrastructure Engine', '基盤技術'),
  preview: bi('Actual CloudLab management console', 'CloudLab 管理コンソールの実装画面'),
  skip: bi('Skip to content', '本文に移動'),
  nav: bi('Main navigation', 'メインナビゲーション'),
  footerNav: bi('Footer navigation', 'フッターナビゲーション'),
  language: bi('Language', '言語'),
  menu: bi('Menu', 'メニュー'),
  top: bi('Back to top', 'ページ上部へ'),
  disclosure: bi('CloudLab is an independent project inspired by selected AWS infrastructure concepts. Amazon Web Services has no affiliation with, sponsorship of, or endorsement of CloudLab. AWS service names appear for technical reference and comparison. Other product names and logos belong to their owners and are shown for identification only; CloudLab is not endorsed by the AlmaLinux OS Foundation or any other owner.', 'CloudLabは、AWSのインフラ設計を参考にした独立プロジェクトです。Amazon Web Servicesとの提携、協賛、推奨はありません。AWSのサービス名は技術的な参照・比較のために使用しています。その他の製品名・ロゴは各権利者に帰属し、識別のみを目的として表示しています。AlmaLinux OS Foundationを含む各権利者の推奨を受けていません。'),
  conceptual: bi('Conceptual architecture · based on recorded development', '開発記録に基づく概念アーキテクチャ'),
  close: bi('Close', '閉じる'),
  repository: bi('Portfolio repository', 'ポートフォリオリポジトリ'),
  evidence: bi('Additional console screenshots and implementation demonstrations will be added following verification in the local CloudLab environment.', 'CloudLabの実環境での確認後、管理コンソールの画面や動作検証の結果を追加予定です。'),
  evidenceTitle: bi('Console screenshots', '管理コンソールの画面'),
};

export const overview = {
  intro: bi('CloudLab implements selected AWS-inspired resource models and operational workflows, with the long-term objective of deploying locally designed infrastructure into real AWS environments. Full AWS API compatibility is not established.', 'AWSのリソース構成や運用方法を参考に機能を実装し、将来的にはローカルで設計したインフラを実際のAWS環境へ展開することを目指しています。AWS APIとの完全な互換性は確認されていません。'),
  body: bi('The engineering spans a web management console, infrastructure APIs, resource lifecycle and state, and the mechanisms below them: virtualization, virtual networking, routing and access control. The runtime behavior of each resource still needs verification against the current platform.', 'Web管理コンソール、インフラ管理API、リソースのライフサイクルと状態管理に加え、その土台となる仮想化、仮想ネットワーク、ルーティング、アクセス制御を設計対象としています。各リソースの実行時の動作は、現行環境での確認が必要です。'),
  role: bi('Requirements, architecture, technology selection and review are directed by the developer. Implementation is AI-assisted (see Engineering).', '要件定義、アーキテクチャ設計、技術選定、レビューは開発者が担い、実装にはAIを活用しています（詳細は「技術課題と設計判断」）。'),
};

export const objectives = [
  [bi('Local cloud infrastructure', 'ローカルクラウド基盤'), bi('Operate selected infrastructure resources on a local host.', 'ローカルホスト上で対象となるインフラリソースを運用する。')],
  [bi('AWS-inspired management', 'AWSを参考にした運用'), bi('Use familiar resource concepts, naming and management workflows.', 'AWSで使われるリソース概念、命名、管理フローを取り入れる。')],
  [bi('Infrastructure engineering', 'インフラ実装'), bi('Build virtualization, resource relationships, virtual networking and security mechanisms.', '仮想化、リソース間の関係、仮想ネットワーク、セキュリティ機構を実装する。')],
  [bi('Infrastructure portability', 'インフラ構成の移植性'), bi('Design resource models for eventual deployment into AWS.', '将来のAWS環境へのデプロイを見据えてリソースモデルを設計する。')],
  [bi('Extensible platform', '拡張可能な基盤'), bi('Support the addition of more AWS-inspired services over time.', 'AWSを参考にしたサービスを段階的に追加できる基盤を整える。')],
] as const;

export const visionFlow = [
  bi('Local design', 'ローカル設計'), bi('Resource configuration', 'リソース設定'), bi('Local deploy & operate', 'ローカル構築・運用'),
  bi('Infrastructure validation', '構成検証'), bi('CloudFormation generation', 'CloudFormation生成'), bi('Deployment into AWS', 'AWS環境へ展開'),
];

