import { bi, type Localized } from '../i18n';
import type { TechnologyStatus } from './infrastructure';

export const guestFamilies = {
  windows: bi('Windows', 'Windows'),
  linux: bi('Linux', 'Linux'),
  custom: bi('Custom images', 'カスタムイメージ'),
} as const;
type GuestFamily = keyof typeof guestFamilies;
export const guestFamilyIcons = { windows: 'monitor', linux: 'terminal', custom: 'layers' } as const;
export const guestDefaultIcons = { ...guestFamilyIcons, custom: 'disk' } as const;

interface GuestTarget {
  name: Localized;
  family: GuestFamily;
  workload: Localized;
  image: Localized;
  status: TechnologyStatus;
  icon?: 'server' | 'disc';
  verifiedVersions?: readonly string[];
}
const linuxImage = bi('Installer ISO or a compatible prebuilt disk image.', 'インストールISO、または互換性のある構築済みディスクイメージ。');
const pending = 'pending-verification';

export const guestTargets: GuestTarget[] = [
  {
    name: bi('Windows Server', 'Windows Server'),
    family: 'windows',
    icon: 'server',
    workload: bi('Windows server applications and enterprise workloads.', 'Windows向けサーバーアプリケーションや企業システム。'),
    image: bi('Licensed installer ISO with a dedicated virtual disk.', '利用許諾を確認したインストールISOと専用の仮想ディスク。'),
    status: pending,
  },
  {
    name: bi('Windows desktop', 'Windows デスクトップ'),
    family: 'windows',
    workload: bi('Virtual desktops and desktop application testing.', '仮想デスクトップやデスクトップアプリのテスト。'),
    image: bi('Licensed desktop installation media and compatible virtual hardware.', '利用許諾を確認したインストールメディアと互換性のある仮想ハードウェア。'),
    status: pending,
  },
  {
    name: bi('Ubuntu', 'Ubuntu'),
    family: 'linux',
    workload: bi('Web servers, cloud applications and general Linux infrastructure.', 'Webサーバー、クラウドアプリケーション、一般的なLinux基盤。'),
    image: linuxImage,
    status: pending,
  },
  {
    name: bi('Debian', 'Debian'),
    family: 'linux',
    workload: bi('Stable Linux servers and infrastructure services.', '安定性を重視したLinuxサーバーや基盤サービス。'),
    image: linuxImage,
    status: pending,
  },
  {
    name: bi('Kali Linux', 'Kali Linux'),
    family: 'linux',
    workload: bi('Authorized security testing and cybersecurity research.', '許可を得たセキュリティテストやサイバーセキュリティ研究。'),
    image: linuxImage,
    status: pending,
  },
  {
    name: bi('Rocky Linux', 'Rocky Linux'),
    family: 'linux',
    workload: bi('Enterprise Linux server workloads.', 'エンタープライズ向けLinuxサーバー用途。'),
    image: linuxImage,
    status: pending,
  },
  {
    name: bi('AlmaLinux OS', 'AlmaLinux OS'),
    family: 'linux',
    workload: bi('Enterprise Linux-compatible server workloads.', 'エンタープライズLinuxとの互換性を求めるサーバー用途。'),
    image: linuxImage,
    status: pending,
  },
  {
    name: bi('Red Hat Enterprise Linux', 'Red Hat Enterprise Linux'),
    family: 'linux',
    workload: bi('Enterprise server environments under applicable license and entitlement terms.', 'ライセンスと利用資格の条件に従う企業向けサーバー環境。'),
    image: bi('Authorized installation media or vendor image.', '利用が認められたインストールメディア、またはベンダー提供イメージ。'),
    status: pending,
  },
  {
    name: bi('Fedora', 'Fedora'),
    family: 'linux',
    workload: bi('Development and testing of Linux technologies.', '開発や新しいLinux技術の検証。'),
    image: linuxImage,
    status: pending,
  },
  {
    name: bi('openSUSE', 'openSUSE'),
    family: 'linux',
    workload: bi('Linux development and server environments.', 'Linux環境での開発やサーバー用途。'),
    image: linuxImage,
    status: pending,
  },
  {
    name: bi('ISO installation media', 'ISOインストールメディア'),
    family: 'custom',
    icon: 'disc',
    workload: bi('Install a user-provided OS onto a separate guest disk.', 'ユーザーが用意したOSを別のゲストディスクにインストール。'),
    image: bi('Bootable optical media image attached as virtual installation media.', '仮想インストールメディアとして接続する起動可能な光学ディスクイメージ。'),
    status: pending,
  },
  {
    name: bi('QCOW2 disk image', 'QCOW2ディスクイメージ'),
    family: 'custom',
    workload: bi('Reuse a compatible prepared guest disk as a base image.', '互換性のある構築済みゲストディスクをベースとして再利用。'),
    image: bi('QEMU disk format with optional backing files and copy-on-write.', 'バッキングファイルやコピーオンライトに対応するQEMUのディスク形式。'),
    status: pending,
  },
  {
    name: bi('RAW disk image', 'RAWディスクイメージ'),
    family: 'custom',
    workload: bi('Use a user-provided disk with a simple block layout.', 'シンプルなブロック構造を持つ持ち込みディスクを利用。'),
    image: bi('Byte-for-byte virtual disk data with no image-format metadata.', '形式固有のメタデータを持たない、ブロック内容をそのまま格納した仮想ディスク。'),
    status: pending,
  },
];

export const guestCopy = {
  title: bi('Target guest OS and machine image scope', '対象ゲストOSとマシンイメージ'),
  note: bi('Machine images provide a boot source or installer for a virtual machine.', 'マシンイメージは、仮想マシンの起動元やインストールメディアになります。'),
  shared: bi('These families define the target scope. Catalog entries do not establish image availability or successful boot for every guest.', '一覧は開発の対象範囲です。カタログへの掲載は、すべてのイメージの入手やゲストの起動を保証するものではありません。'),
  licensing: bi('Windows and commercial distributions require applicable virtualization, media-use and redistribution rights. Verify licensing, subscriptions or entitlements with the provider before acquiring, publishing or using images.', 'Windowsや商用ディストリビューションの仮想化、メディア利用、再配布には、それぞれの利用条件が適用されます。イメージの取得・公開・利用前に、ライセンスやサブスクリプション、利用資格を提供元に確認してください。'),
  image: bi('Image concept', '利用を想定するイメージ'),
  versions: bi('Verified versions', '確認済みバージョン'),
};
