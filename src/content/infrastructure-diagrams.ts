import { bi, type Localized } from '../i18n';

export type InfrastructureDiagramKind = 'image-flow' | 'provisioning-flow' | 'linux-flow';
type Label = readonly [Localized, Localized];
type Point = readonly [number, number];
type Wire = readonly [string, boolean?];

const imageLabels: Label[] = [
  [bi('Install media', 'OSメディア'), bi('or base image', 'またはベース')],
  [bi('Local image', 'ローカルの'), bi('catalog', 'イメージカタログ')],
  [bi('Instance', 'インスタンス'), bi('configuration', '構成')],
  [bi('Instance disk', 'インスタンス'), bi('preparation', 'ディスク準備')],
  [bi('QEMU', 'QEMU'), bi('virtual machine', '仮想マシン')],
  [bi('Guest', 'ゲスト'), bi('initialization', '初期化')],
  [bi('Running', '稼働中の'), bi('instance', 'インスタンス')],
];

const provisioningLabels: Label[] = [
  [bi('Inputs', '入力'), bi('Image, sizing, network', 'イメージ・構成・接続')],
  [bi('Processing', '処理'), bi('Validate, prepare, start', '検証・準備・起動')],
  [bi('Outputs', '出力'), bi('Guest, state, connectivity', 'ゲスト・状態・接続性')],
];

const linuxLabels: Label[] = [
  [bi('CloudLab VPC control plane', 'CloudLab VPC制御プレーン'), bi('VPC, subnet and route metadata', 'VPC・サブネット・経路のメタデータ')],
  [bi('Linux networking', 'Linuxネットワーク'), bi('Routing · Netlink', 'ルーティング・Netlink')],
  [bi('Virtual network segments', '仮想ネットワーク区画'), bi('Namespaces · Linux bridge', 'ネットワーク名前空間・Linuxブリッジ')],
  [bi('Virtual interfaces', '仮想ネットワークIF'), bi('TAP / TUN · veth', 'TAP / TUN・veth')],
  [bi('QEMU virtual machines', 'QEMU仮想マシン'), bi('Guest virtual NIC', 'ゲスト仮想NIC')],
  [bi('Firewall policy', 'ファイアウォール'), bi('nftables · conntrack', 'nftables・conntrack')],
  [bi('External connectivity', '外部接続'), bi('Physical NIC · VPN', '物理NIC・VPN')],
];

interface DiagramLayout {
  width: number;
  height: number;
  cardWidth: number;
  cardHeight: number;
  points: Point[];
  wires: Wire[];
}

const horizontal = (count: number, cardWidth: number, gap: number): DiagramLayout => ({
  width: count * cardWidth + (count - 1) * gap + 16,
  height: 94,
  cardWidth,
  cardHeight: 74,
  points: Array.from({ length: count }, (_, i) => [8 + i * (cardWidth + gap), 10]),
  wires: Array.from({ length: count - 1 }, (_, i) => [`M${8 + i * (cardWidth + gap) + cardWidth} 47h${gap - 3}`]),
});

const vertical = (count: number): DiagramLayout => ({
  width: 320,
  height: count * 62 + 4,
  cardWidth: 288,
  cardHeight: 46,
  points: Array.from({ length: count }, (_, i) => [16, 10 + i * 62]),
  wires: Array.from({ length: count - 1 }, (_, i) => [`M160 ${56 + i * 62}v13`]),
});

const linuxWide: DiagramLayout = {
  width: 800, height: 380, cardWidth: 310, cardHeight: 54,
  points: [[14, 10], [14, 84], [14, 158], [14, 232], [14, 306], [475, 84], [475, 232]],
  wires: [['M169 64v17'], ['M169 138v17'], ['M169 212v17', true], ['M169 286v17', true],
    ['M324 111h148', true], ['M630 138v91', true]],
};

const linuxCompact: DiagramLayout = {
  width: 320, height: 477, cardWidth: 288, cardHeight: 46,
  points: [[16, 10], [16, 72], [16, 134], [16, 196], [16, 258], [16, 346], [16, 414]],
  wires: [['M160 56v13'], ['M160 118v13'], ['M160 180v13', true], ['M160 242v13', true],
    ['M304 95h10v274h-7', true], ['M160 392v19', true]],
};

export const infrastructureDiagrams = {
  'image-flow': { labels: imageLabels, wide: horizontal(7, 140, 22), compact: vertical(7) },
  'provisioning-flow': { labels: provisioningLabels, wide: horizontal(3, 248, 32), compact: vertical(3) },
  'linux-flow': { labels: linuxLabels, wide: linuxWide, compact: linuxCompact },
};
