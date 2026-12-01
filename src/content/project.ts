import { bi } from '../i18n';

export const project = {
  developerName: '',
  developerTitle: bi('Infrastructure engineer', 'インフラエンジニア'),
  contacts: [] as { label: ReturnType<typeof bi>; url: string }[],
  repositoryUrl: '',
};

export const nav = [
  ['overview', bi('Overview', '概要')],
  ['services', bi('Services', 'サービス')],
  ['architecture', bi('Architecture', 'アーキテクチャ')],
  ['technology', bi('Technology', '使用技術')],
  ['showcase', bi('Showcase', '画面紹介')],
  ['engineering', bi('Engineering', '技術的な取り組み')],
  ['roadmap', bi('Roadmap', 'ロードマップ')],
] as const;

export const ui = {
  title: bi('CloudLab — Local Cloud Infrastructure Platform', 'CloudLab — AWS互換を目指すローカルクラウド基盤'),
  projectTitle: bi('CloudLab — Local Cloud Infrastructure Platform', 'CloudLab — AWS互換を目指すローカルクラウド基盤'),
  description: bi('An independent infrastructure engineering project working toward AWS compatibility through local virtualization, networking, security and infrastructure management. It implements selected AWS-inspired resource models and operational workflows; full AWS API compatibility is not established.', 'AWSとの互換性を目指し、仮想化、ネットワーク、セキュリティ、インフラ管理機能をローカル環境で実現する個人開発プロジェクトです。現在はAWSを参考にした一部のリソースモデルと運用フローを実装しており、AWS APIとの完全な互換性は確認されていません。'),
  independent: bi('Independent infrastructure engineering project', '個人開発のインフラエンジニアリングプロジェクト'),
  headlineA: bi('Build locally.', 'ローカルから、'),
  headlineB: bi('Think cloud.', 'クラウドへ。'),
  hero: bi('An independent infrastructure engineering project working toward AWS compatibility through local virtualization, networking, security and infrastructure management.', 'AWSとの互換性を目指し、仮想化、ネットワーク、セキュリティ、インフラ管理機能をローカル環境で実現する個人開発プロジェクトです。'),
  explore: bi('Explore architecture', 'アーキテクチャを見る'),
  capabilities: bi('View platform capabilities', '基盤の機能を見る'),
  capabilitiesHeading: bi('Platform capabilities', '基盤の機能'),
  preview: bi('Illustrative console preview', 'コンソールのイメージ図'),
  skip: bi('Skip to content', '本文に移動'),
  nav: bi('Main navigation', 'メインナビゲーション'),
  footerNav: bi('Footer navigation', 'フッターナビゲーション'),
  language: bi('Language', '言語'),
  menu: bi('Menu', 'メニュー'),
  top: bi('Back to top', 'ページ上部へ'),
  disclosure: bi('CloudLab is an independent project inspired by selected AWS infrastructure concepts. Amazon Web Services has no affiliation with, sponsorship of, or endorsement of CloudLab. AWS service names appear for technical reference and comparison. Other product names and logos belong to their owners and are shown for identification only; CloudLab is not endorsed by the AlmaLinux OS Foundation or any other owner.', 'CloudLabは、AWSのインフラ設計を参考にした独立プロジェクトです。Amazon Web Servicesとの提携、協賛、推奨はありません。AWSのサービス名は技術的な参照・比較のために使用しています。その他の製品名・ロゴは各権利者に帰属し、識別のみを目的として表示しています。AlmaLinux OS Foundationを含む各権利者の推奨を受けていません。'),
  conceptual: bi('Conceptual architecture · based on recorded development', '開発記録に基づく概念アーキテクチャ'),
  close: bi('Close', '閉じる'),
  reserved: bi('Screenshot pending', '実画面の掲載準備中'),
  repository: bi('Portfolio repository', 'ポートフォリオリポジトリ'),
};

export const overview = {
  intro: bi('CloudLab implements selected AWS-inspired resource models and operational workflows, with the long-term objective of deploying locally designed infrastructure into real AWS environments. Full AWS API compatibility is not established.', 'AWSのリソース構成や運用方法を参考に機能を実装し、将来的にはローカルで設計したインフラを実際のAWS環境へ展開することを目指しています。AWS APIとの完全な互換性は確認されていません。'),
  body: bi('The engineering spans a web management console, infrastructure APIs, resource lifecycle and state, and the mechanisms below them: virtualization, virtual networking, routing and access control. Runtime integration depends on the resource and requires verification against the current platform.', 'Web管理コンソール、インフラ管理API、リソースのライフサイクルと状態管理に加え、その土台となる仮想化、仮想ネットワーク、ルーティング、アクセス制御を設計対象としています。実行環境との連携範囲はリソースによって異なり、現行環境での確認が必要です。'),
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

export const capabilities = [
  ['server', bi('Virtual compute', '仮想コンピューティング'), bi('QEMU-backed Linux VMs and EC2-style instance configuration, state and lifecycle.', 'QEMU上のLinux仮想マシンと、EC2を参考にしたインスタンス設定・状態・ライフサイクル管理。'), 'EC2 · QEMU', 'recorded'],
  ['network', bi('Virtual networking', '仮想ネットワーク'), bi('VPCs, CIDRs, subnets, routes, gateway relationships and placement.', 'VPC、CIDR、サブネット、ルート、ゲートウェイの関連付けと配置。'), 'VPC · Subnets · Route tables', 'recorded'],
  ['shield', bi('Security management', 'セキュリティ管理'), bi('Security group rules and associations. Runtime isolation and enforcement coverage remain open for verification.', 'セキュリティグループのルールと関連付け。実行時の隔離・ルール適用範囲は要確認。'), 'Security Groups', 'partial'],
  ['waypoints', bi('Infrastructure connectivity', 'インフラ接続性'), bi('Local public access, SSH forwarding, Elastic IP-style associations and configuration reachability.', 'ローカルの公開アクセス、SSH転送、Elastic IPを参考にした関連付け、構成上の到達性分析。'), 'SSH · Elastic IP · Reachability', 'recorded'],
  ['layers', bi('Resource management', 'リソース管理'), bi('Management APIs, identifiers, state, dependency validation and lifecycle operations.', '管理API、リソース識別子、状態、依存関係の検証、ライフサイクル操作。'), 'Management API · Resource state', 'recorded'],
  ['file', bi('Infrastructure portability', 'インフラ構成の移植'), bi('Export supported infrastructure definitions for future deployment to AWS.', '対応するインフラ定義をエクスポートし、将来的にAWS環境へ展開する構想。'), 'AWS CloudFormation · IaC', 'planned'],
] as const;
