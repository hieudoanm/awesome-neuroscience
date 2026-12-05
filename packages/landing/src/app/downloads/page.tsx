import type { Metadata } from 'next';
import type { FC } from 'react';

import {
  PiAppleLogo,
  PiBrain,
  PiCode,
  PiLinuxLogo,
  PiPuzzlePiece,
  PiTerminal,
  PiWindowsLogo,
} from 'react-icons/pi';

import { SiJetbrains } from 'react-icons/si';
import DownloadsTemplate from '@/components/templates/DownloadsTemplate';
import type { DownloadCell } from '@/components/templates/DownloadsTemplate';

export const metadata: Metadata = {
  title: 'Downloads',
  description:
    'Download the Monkey C toolchain CLI and editor extensions for Garmin Connect IQ development.',
  alternates: { canonical: '/downloads/' },
};

const GITHUB = 'https://github.com/hieudoanm/monkey';
const RELEASES = `${GITHUB}/releases/latest/download`;
const RELEASE_PAGE = `${GITHUB}/releases/latest`;

const CLI: DownloadCell[] = [
  {
    name: 'macOS (Silicon)',
    icon: PiAppleLogo,
    desc: 'Apple Silicon Macs — M1 and later.',
    assets: [
      {
        label: 'Apple Silicon',
        href: `${RELEASES}/cli-monkey-aarch64-apple-darwin`,
      },
    ],
  },
  {
    name: 'macOS (Intel)',
    icon: PiAppleLogo,
    desc: 'Intel-based Macs.',
    assets: [
      { label: 'Intel', href: `${RELEASES}/cli-monkey-x86_64-apple-darwin` },
    ],
  },
  {
    name: 'Linux',
    icon: PiLinuxLogo,
    desc: 'x86_64 GNU/Linux distributions.',
    assets: [
      {
        label: 'x86_64',
        href: `${RELEASES}/cli-monkey-x86_64-unknown-linux-gnu`,
      },
    ],
  },
  {
    name: 'Windows',
    icon: PiWindowsLogo,
    desc: 'Windows 10/11, x86_64.',
    assets: [
      {
        label: '.exe',
        href: `${RELEASES}/cli-monkey-x86_64-pc-windows-msvc.exe`,
      },
    ],
  },
];

const EDITOR_EXT: DownloadCell[] = [
  {
    name: 'VS Code',
    icon: PiCode,
    desc: 'Visual Studio Code extension.',
    assets: [
      {
        label: 'VS Code (.vsix)',
        href: `${RELEASES}/extension-vscode-monkey-c.vsix`,
      },
    ],
  },
  {
    name: 'Zed',
    icon: PiTerminal,
    desc: 'Zed editor extension.',
    assets: [
      {
        label: 'Zed (.tar.gz)',
        href: `${RELEASES}/extension-zed-monkey-c.tar.gz`,
      },
    ],
  },
  {
    name: 'JetBrains',
    icon: SiJetbrains,
    desc: 'IntelliJ Platform plugin for JetBrains IDEs.',
    assets: [
      {
        // Versioned asset name — bump together with pluginVersion in
        // packages/extensions/editors/jetbrains/gradle.properties.
        label: 'JetBrains (.zip)',
        href: `${RELEASES}/extension-jetbrains-monkey-c-0.0.1.zip`,
      },
    ],
  },
];

const MODELS: DownloadCell[] = [];

const Downloads: FC = () => (
  <DownloadsTemplate
    title="Download Monkey"
    tagline="The Monkey C toolchain for Garmin Connect IQ — CLI binaries and editor extensions."
    releaseUrl={RELEASE_PAGE}
    sections={[
      { icon: PiTerminal, title: 'CLI', cells: CLI, dropdown: true },
      { icon: PiPuzzlePiece, title: 'Editor Extensions', cells: EDITOR_EXT },
      ...(MODELS.length > 0
        ? [{ icon: PiBrain, title: 'Models', cells: MODELS }]
        : []),
    ]}
  />
);

export default Downloads;
