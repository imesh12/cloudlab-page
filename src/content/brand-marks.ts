interface Mark {
  asset?: string;
  link?: string;
  fallback?: 'cpu' | 'server' | 'monitor' | 'terminal' | 'disk' | 'disc' | 'shield' | 'layers';
}

// Marks without an asset use generic icons because redistribution or logo-use permission is not established (see ATTRIBUTION.txt).
// Keep this manifest in sync with the third-party asset attribution document.
export const marks: Partial<Record<string, Mark>> = {
  QEMU: { asset: 'qemu.svg', fallback: 'server' },
  Linux: { asset: 'linux.svg', fallback: 'terminal' },
  KVM: { fallback: 'cpu' },
  WSL2: { fallback: 'terminal' },
  WireGuard: { fallback: 'shield' },
  Ubuntu: { fallback: 'terminal' },
  Debian: { asset: 'debian.svg', link: 'https://www.debian.org/', fallback: 'terminal' },
  'Kali Linux': { fallback: 'shield' },
  'Rocky Linux': { fallback: 'server' },
  'AlmaLinux OS': { asset: 'almalinux.svg', link: 'https://almalinux.org/', fallback: 'terminal' },
  Fedora: { fallback: 'terminal' },
  openSUSE: { fallback: 'terminal' },
  'Red Hat Enterprise Linux': { fallback: 'server' },
  'Windows Server': { fallback: 'server' },
  'Windows desktop': { fallback: 'monitor' },
  'Next.js': { fallback: 'layers' },
  React: { fallback: 'layers' },
  TypeScript: { fallback: 'terminal' },
  'Node.js': { fallback: 'server' },
  'Cloudscape Design System': { fallback: 'layers' },
  Git: { asset: 'git.svg', fallback: 'layers' },
};
