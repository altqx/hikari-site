import { useParams } from '@tanstack/react-router';
import { Download } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  type Arch,
  archNames,
  aurPackages,
  aurPublished,
  aurUrl,
  type Channel,
  detectArch,
  detectOs,
  formatSize,
  mainChannel,
  type Os,
  type Package,
  packageKinds,
  primaryKind,
  primaryKindFor,
  releasesUrl,
} from '@/lib/downloads';
import { downloads } from '@/lib/downloads-data';
import { formatMessage, getMessages, type SiteMessages } from '@/lib/site-i18n';

const osNames: Record<Os, string> = { windows: 'Windows', linux: 'Linux' };

interface UserAgentData {
  platform?: string;
  getHighEntropyValues?: (hints: string[]) => Promise<{ architecture?: string }>;
}

function useVisitorTarget() {
  // Detected after hydration, so the pre-rendered page and the first render agree.
  const [target, setTarget] = useState<{ os?: Os; arch?: Arch }>({});
  useEffect(() => {
    let cancelled = false;
    const nav = navigator as Navigator & { userAgentData?: UserAgentData };
    const os = detectOs(nav.userAgent, nav.userAgentData?.platform);
    const arch = detectArch(nav.userAgent);
    setTarget({ os, arch });
    if (os && nav.userAgentData?.getHighEntropyValues) {
      nav.userAgentData
        .getHighEntropyValues(['architecture'])
        .then(({ architecture }) => {
          if (cancelled) return;
          const hinted = detectArch(nav.userAgent, architecture);
          if (hinted && hinted !== arch) setTarget({ os, arch: hinted });
        })
        .catch(() => {});
    }
    return () => {
      cancelled = true;
    };
  }, []);
  return target;
}

const buttonClass =
  'inline-flex items-center gap-2 rounded-lg bg-fd-primary px-4 py-2.5 text-sm font-medium text-fd-primary-foreground';
const linkClass = 'underline decoration-fd-border underline-offset-4 hover:text-fd-foreground';

export function localizedKindLabel(kind: Package['kind'], m: SiteMessages['downloads']): string {
  switch (kind) {
    case 'nsis':
    case 'nsis-windows-arm64':
      return m.installer;
    case 'portable-windows':
    case 'portable-windows-arm64':
    case 'portable-linux':
    case 'portable-linux-arm64':
      return m.portable;
    case 'deb':
    case 'deb-linux-arm64':
      return m.debianUbuntu;
    case 'rpm':
    case 'rpm-linux-arm64':
      return m.fedoraOpenSuse;
    default:
      return packageKinds[kind].label;
  }
}

function localizedPrerelease(version: string, m: SiteMessages['downloads'], short = false): string {
  const isRc = /-rc(?:\.|$)/i.test(version);
  if (short) return isRc ? m.rcShort : m.betaShort;
  return isRc ? m.releaseCandidate : m.beta;
}

function kindName(pkg: Package, showArch: boolean, m: SiteMessages['downloads']) {
  const { arch, format } = packageKinds[pkg.kind];
  const label = localizedKindLabel(pkg.kind, m);
  const base = label === format ? label : `${label} (${format})`;
  return showArch ? `${base} · ${archNames[arch]}` : base;
}

function FormatLink({ pkg, showArch, m }: { pkg: Package; showArch: boolean; m: SiteMessages['downloads'] }) {
  return (
    <a href={pkg.url} className={linkClass} title={`${pkg.name}, ${formatSize(pkg.size)}`}>
      {kindName(pkg, showArch, m)}
    </a>
  );
}

function Formats({ channel, m }: { channel: Channel; m: SiteMessages['downloads'] }) {
  const aur = channel.prerelease ? aurPackages.beta : aurPackages.stable;
  const column = (os: Os) => channel.packages.filter((pkg) => packageKinds[pkg.kind].os === os);

  return (
    <div className="mt-5 grid grid-cols-1 gap-4 text-sm text-fd-muted-foreground sm:grid-cols-3">
      {(['windows', 'linux'] as const).map((os) => {
        const pkgs = column(os);
        const showArch = pkgs.some((pkg) => packageKinds[pkg.kind].arch === 'arm64');
        return (
          <div key={os} className="flex flex-col gap-1">
            <span className="font-medium text-fd-foreground">{osNames[os]}</span>
            {pkgs.map((pkg) => (
              <FormatLink key={pkg.kind} pkg={pkg} showArch={showArch} m={m} />
            ))}
          </div>
        );
      })}
      {(aurPublished || channel.checksumsUrl) && (
        <div className="flex flex-col gap-1">
          <span className="font-medium text-fd-foreground">{aurPublished ? m.archLinux : m.checksums}</span>
          {aurPublished && (
            <a href={aurUrl(aur)} className={linkClass}>
              AUR: {aur}
            </a>
          )}
          {channel.checksumsUrl && (
            <a href={channel.checksumsUrl} className={linkClass}>
              {m.sha256Checksums}
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export function DownloadButton() {
  const { lang } = useParams({ strict: false });
  const m = getMessages(lang).downloads;
  const { os, arch } = useVisitorTarget();
  const channel = mainChannel(downloads);

  if (!channel) {
    return (
      <div className="flex flex-col items-start gap-2">
        <a href={releasesUrl} className={buttonClass} data-testid="download-button">
          <Download className="size-4" />
          {m.comingSoonButton}
        </a>
        <span className="text-sm text-fd-muted-foreground">{m.comingSoonNote}</span>
      </div>
    );
  }

  const primary =
    os &&
    (channel.packages.find((pkg) => pkg.kind === primaryKindFor(os, arch ?? 'x64')) ??
      channel.packages.find((pkg) => pkg.kind === primaryKind[os]));
  const showPrimaryArch =
    !!os &&
    channel.packages.some(
      (pkg) => packageKinds[pkg.kind].os === os && packageKinds[pkg.kind].arch === 'arm64',
    );
  const beta = downloads.stable && downloads.beta;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3">
        <a
          href={primary ? primary.url : '#download-formats'}
          className={buttonClass}
          data-testid="download-button"
        >
          <Download className="size-4" />
          {primary && os ? (
            <>
              {formatMessage(m.downloadFor, { os: osNames[os] })}
              <span className="font-normal opacity-80">
                {localizedKindLabel(primary.kind, m)}
                {showPrimaryArch && ` · ${archNames[packageKinds[primary.kind].arch]}`}
              </span>
            </>
          ) : (
            m.download
          )}
        </a>
        <span className="text-sm text-fd-muted-foreground">
          {channel.version}
          {channel.prerelease && ` · ${localizedPrerelease(channel.version, m, true)}`} ·{' '}
          <a href={channel.notesUrl} className={linkClass}>
            {m.releaseNotes}
          </a>
        </span>
      </div>
      <div id="download-formats">
        <Formats channel={channel} m={m} />
      </div>
      {beta && (
        <p className="mt-4 text-sm text-fd-muted-foreground">
          {localizedPrerelease(beta.version, m)}: {beta.version} ·{' '}
          <a href={beta.notesUrl} className={linkClass}>
            {m.releaseNotesAndDownloads}
          </a>
        </p>
      )}
    </div>
  );
}
