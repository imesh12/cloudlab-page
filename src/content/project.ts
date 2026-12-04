import { bi } from '../i18n';
import { hasApprovedScreenshots } from './showcase';

export const project = {
  developerName: '',
  developerTitle: bi('Infrastructure engineer', 'インフラエンジニア'),
  contacts: [{ label: bi('GitHub profile', 'GitHubプロフィール'), url: 'https://github.com/imesh12' }] as { label: ReturnType<typeof bi>; url: string }[],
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
  title: bi('CloudLab — Local Cloud Infrastructure Platform', 'CloudLab — AWSを参考にしたローカルクラウド基盤'),
  projectTitle: bi('CloudLab — Local Cloud Infrastructure Platform', 'CloudLab — AWSを参考にしたローカルクラウド基盤'),
  description: bi('CloudLab is an independent AWS-inspired local cloud infrastructure project that combines native virtualization, Linux networking, custom infrastructure management APIs and AWS service emulation.', 'CloudLabは、AWSのサービス構成や管理方式を参考に、仮想化技術、Linuxネットワーク技術、独自のインフラ管理API、AWSサービスエミュレーションを組み合わせたローカルクラウド基盤の個人開発プロジェクトです。'),
  independent: bi('Independent project · Local cloud infrastructure', '個人開発 · ローカルクラウド基盤'),
  headlineA: bi('Build cloud infrastructure', 'AWSのインフラ機能を、'),
  headlineB: bi('from the ground up.', 'ローカル環境から。'),
  hero: bi('CloudLab is my independent AWS-inspired local cloud project. It combines native virtualization, Linux networking, custom infrastructure management APIs and AWS service emulation, so I can design, provision and manage virtual machines, containers, isolated networks, storage and supported cloud services in one environment.', 'CloudLabは、AWSのサービス構成や管理方式を参考に、仮想化技術、Linuxネットワーク技術、独自のインフラ管理API、AWSサービスエミュレーションを組み合わせたローカルクラウド基盤の個人開発プロジェクトです。QEMU/KVMの仮想マシン、Dockerのコンテナ実行環境、ネットワーク分離、ストレージ管理などを統合し、クラウドインフラの設計・構築・運用をローカル環境で実現することを目指しています。'),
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
  conceptual: bi('Conceptual architecture · based on the recorded design', '記録された設計に基づく概念アーキテクチャ'),
  close: bi('Close', '閉じる'),
  repository: bi('Portfolio repository', 'ポートフォリオリポジトリ'),
  evidence: bi('This portfolio documents the console workflows and infrastructure design. Approved screen captures can be added to the relevant sections.', 'コンソールの操作フローとインフラ設計を紹介しています。公開許諾済みの画面は、関連セクションに掲載します。'),
  evidenceTitle: bi('Console screenshots', '管理コンソールの画面'),
};

export const overview = {
  intro: bi('I started CloudLab to understand what happens beneath an AWS console operation. Following a resource from configuration through lifecycle changes, and seeing how it reaches compute, networking and access control, is how I learn the infrastructure behind cloud workflows.', 'AWSのコンソール操作の裏で、インフラがどのように構成・制御されるのかを理解したいと考え、CloudLabの開発を始めました。設定からライフサイクル操作までを追い、コンピュート、ネットワーク、アクセス制御にどう反映されるかを自分の手で実装して学んでいます。'),
  body: bi('The console and a custom control plane sit on top of four separate execution paths: QEMU/KVM virtual machines, native Linux networking controlled by a Python network broker, Docker sandboxes and LocalStack-backed AWS services. A shared resource model lets me reason about dependencies before changing infrastructure.', 'コンソールと独自の制御プレーンが、QEMU/KVMの仮想マシン、Pythonネットワークブローカーが制御するネイティブLinuxネットワーク、Dockerサンドボックス、LocalStack連携のAWSサービスという4つの独立した実行経路を制御します。共通のリソースモデルにより、構成を変更する前に依存関係を把握できます。'),
  role: bi('The long-term goal is to validate local designs and export a supported subset to AWS through CloudFormation. CloudLab is independent of AWS, is not connected to an AWS account by default and does not claim full AWS API compatibility.', '長期目標は、ローカルで設計した構成を検証し、対応範囲をCloudFormationでAWSへ展開することです。CloudLabはAWSから独立したプロジェクトで、既定ではAWSアカウントに接続せず、AWS APIとの完全互換も主張しません。'),
  status: bi('Status: under active development. Virtual machine boot and SSH connectivity were demonstrated during earlier development. The current phase integrates them into a more secure runtime with isolated networking and controlled resource management.', '開発状況：現在も開発を進めています。仮想マシンの起動とSSH接続は過去の開発段階で実現しています。現在は、より安全なネットワーク分離とリソース管理を備えた実行基盤への統合を進めています。'),
};

export const objectives = [
  [bi('Local cloud infrastructure', 'ローカルクラウド基盤'), bi('Run virtual machines, containers, networks and storage on a local Linux host.', 'ローカルのLinuxホスト上で、仮想マシン、コンテナ、ネットワーク、ストレージを運用する。')],
  [bi('AWS-inspired management', 'AWSを参考にした運用'), bi('Use familiar resource concepts, naming and management workflows.', 'AWSで使われるリソース概念、命名、管理フローを取り入れる。')],
  [bi('Native infrastructure engineering', 'ネイティブなインフラ実装'), bi('Build virtualization, isolated networking and security enforcement on Linux technologies rather than mock-ups.', '画面上の模擬ではなく、Linuxの技術で仮想化、ネットワーク分離、セキュリティの適用を実装する。')],
  [bi('AWS service emulation', 'AWSサービスの再現'), bi('Offer supported AWS application services such as S3, SQS and SNS through LocalStack.', 'S3、SQS、SNSなどの対応するAWSアプリケーションサービスをLocalStackで提供する。')],
  [bi('Infrastructure portability', 'インフラ構成の移植性'), bi('Design resource models for eventual deployment into AWS.', '将来のAWS環境へのデプロイを見据えてリソースモデルを設計する。')],
  [bi('Extensible platform', '拡張可能な基盤'), bi('Add services in versions, from a secure IaaS core toward automation and observability.', '安全なIaaSのコアから、自動化や監視へと、バージョンごとにサービスを広げる。')],
] as const;

export const visionFlow = [
  bi('Local design', 'ローカル設計'), bi('Resource configuration', 'リソース設定'), bi('Local deploy & operate', 'ローカル構築・運用'),
  bi('Infrastructure validation', '構成検証'), bi('CloudFormation generation', 'CloudFormation生成'), bi('Deployment into AWS', 'AWS環境へ展開'),
];

