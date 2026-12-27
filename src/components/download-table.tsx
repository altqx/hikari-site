import { useParams } from '@tanstack/react-router';
import {
  archNames,
  aurPackages,
  aurPublished,
  aurUrl,
  type Channel,
  formatSize,
  packageKinds,
  releasesUrl,
} from '@/lib/downloads';
import { downloads } from '@/lib/downloads-data';
import { normalizeLocale } from '@/lib/i18n';
import { formatMessage, getMessages, type SiteMessages } from '@/lib/site-i18n';
import { localizedKindLabel } from './download-button';

function localizedPrerelease(version: string, m: SiteMessages['downloads']): string {
  return /-rc(?:\.|$)/i.test(version) ? m.releaseCandidate : m.beta;
}

function ChannelTable({
  channel,
  title,
  m,
}: {
  channel: Channel;
  title: string;
  m: SiteMessages['downloads'];
}) {
  const aur = channel.prerelease ? aurPackages.beta : aurPackages.stable;
  const hasArm64 = channel.packages.some((pkg) => packageKinds[pkg.kind].arch === 'arm64');

  return (
    <div data-testid={`downloads-${channel.prerelease ? 'beta' : 'stable'}`}>
      <p>
        <strong>{title}</strong>: {channel.version},{' '}
        {formatMessage(m.publishedOn, { date: channel.published.slice(0, 10) })} ·{' '}
        <a href={channel.notesUrl}>{m.releaseNotes}</a>
        {channel.checksumsUrl && (
          <>
            {' '}
            · <a href={channel.checksumsUrl}>SHA256SUMS</a>
          </>
        )}
      </p>
      <table>
        <thead>
          <tr>
            <th>{m.tableHeaders.system}</th>
            <th>{m.tableHeaders.format}</th>
            <th>{m.tableHeaders.size}</th>
            <th>{m.tableHeaders.sha256}</th>
          </tr>
        </thead>
        <tbody>
          {channel.packages.map((pkg) => {
            const kind = packageKinds[pkg.kind];
            const label = localizedKindLabel(pkg.kind, m);
            const osLabel = kind.os === 'windows' ? 'Windows' : 'Linux';
            const systemLabel = hasArm64 ? `${osLabel} (${archNames[kind.arch]})` : osLabel;
            return (
              <tr key={pkg.kind}>
                <td>{systemLabel}</td>
                <td>
                  <a href={pkg.url}>{label === kind.format ? label : `${label} (${kind.format})`}</a>
                </td>
                <td>{formatSize(pkg.size)}</td>
                <td>
                  <code className="break-all text-xs">{pkg.sha256}</code>
                </td>
              </tr>
            );
          })}
          {aurPublished && (
            <tr>
              <td>{m.archLinux}</td>
              <td>
                <a href={aurUrl(aur)}>AUR: {aur}</a>
              </td>
              <td colSpan={2}>{m.builtFromTarGz}</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

/** Every download of the newest releases, for the install guide. */
export function DownloadTable() {
  const { lang } = useParams({ strict: false });
  const m = getMessages(lang).downloads;
  const { stable, beta } = downloads;

  if (!stable && !beta) {
    return (
      <p data-testid="downloads-coming">
        {m.downloadsComingBefore}
        <a href={releasesUrl}>GitHub</a>
        {m.downloadsComingAfter}
      </p>
    );
  }

  return (
    <>
      {stable && <ChannelTable channel={stable} title={m.stable} m={m} />}
      {beta && <ChannelTable channel={beta} title={localizedPrerelease(beta.version, m)} m={m} />}
    </>
  );
}

/** The FAQ's answer to whether 0.1 is out, from the same release data as the download table. */
export function ReleaseStatus() {
  const { lang } = useParams({ strict: false });
  const locale = normalizeLocale(lang);
  const m = getMessages(locale).downloads;
  const { stable, beta } = downloads;

  if (!stable && !beta) {
    return <p data-testid="release-status">{m.releaseStatusNone}</p>;
  }
  if (!stable && beta) {
    const label = localizedPrerelease(beta.version, m).toLowerCase();
    return (
      <p data-testid="release-status">
        {formatMessage(m.releaseStatusPrerelease, {
          label,
          version: beta.version,
          date: beta.published.slice(0, 10),
        })}{' '}
        {m.releaseStatusSee} <a href={`/${locale}/docs/get-started/install`}>{m.installLink}</a>{' '}
        {m.releaseStatusOr} <a href={beta.notesUrl}>{m.releaseNotesLower}</a>.
      </p>
    );
  }
  return (
    <p data-testid="release-status">
      {formatMessage(m.releaseStatusStable, {
        version: stable?.version ?? '',
        date: stable?.published.slice(0, 10) ?? '',
      })}
      {beta &&
        ` ${formatMessage(m.releaseStatusAlsoAvailable, {
          label: localizedPrerelease(beta.version, m),
          version: beta.version,
        })}`}{' '}
      {m.releaseStatusSee} <a href={`/${locale}/docs/get-started/install`}>{m.installLink}</a>.
    </p>
  );
}
