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
  description: bi('CloudLab is an independent engineering project that brings AWS-inspired compute, networking, storage and security into a unified local infrastructure design.', 'CloudLabは、AWSのサービス構成を参考に、仮想サーバー、ネットワーク、ストレージ、セキュリティをローカルで統合管理するクラウド基盤の個人開発プロジェクトです。'),
  independent: bi('Independent project · Local cloud infrastructure', '個人開発 · ローカルクラウド基盤'),
  headlineA: bi('Build cloud infrastructure', 'AWSのインフラ機能を、'),
  headlineB: bi('from the ground up.', 'ローカル環境から。'),
  hero: bi('CloudLab is my independent engineering project to bring AWS-inspired compute, networking, storage and security together in a local cloud platform. I use QEMU and Linux networking concepts to build toward self-hosted infrastructure design, deployment and operations.', 'CloudLabは、AWSを参考に、仮想サーバー、ネットワーク、ストレージ、セキュリティを統合管理するクラウド基盤の個人開発プロジェクトです。QEMUとLinuxのネットワーク技術を軸に、ローカルでのインフラ設計・構築・運用を目指しています。'),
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
  evidence: bi('This portfolio documents the console workflows and infrastructure design. Approved screen captures can be added to the relevant sections.', 'コンソールの操作フローとインフラ設計を紹介しています。公開許諾済みの画面は、関連セクションに掲載します。'),
  evidenceTitle: bi('Console screenshots', '管理コンソールの画面'),
};

export const overview = {
  intro: bi('I started CloudLab to understand what happens beneath an AWS console operation. A local environment gives me a place to follow a resource from configuration through lifecycle changes and see how it connects to compute, networking and access control.', 'AWSのコンソール操作の裏で、インフラがどのように構成・制御されるのかを理解したいと考え、CloudLabの開発を始めました。ローカル環境で、設定からライフサイクル操作までを追い、コンピュート、ネットワーク、アクセス制御のつながりを設計します。'),
  body: bi('The console is the entry point to the engineering work. Management APIs, resource models and lifecycle rules connect it to QEMU virtualization and the Linux networking design. That shared model makes it possible to reason about dependencies before automating changes.', 'コンソールを入り口に、管理API、リソースモデル、ライフサイクルの制御を、QEMUによる仮想化やLinuxのネットワーク設計につなげます。共通のリソースモデルで依存関係を把握し、安全に構成を変更・自動化するための土台を作ります。'),
  role: bi('The long-term goal is to validate local designs and export a supported subset to AWS through CloudFormation. Today the project covers selected AWS-inspired models and workflows.', '長期目標は、ローカルで設計した構成を検証し、対応範囲をCloudFormationでAWSへ展開することです。現在は、AWSを参考にした一部のリソースモデルと運用フローを対象としています。'),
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

