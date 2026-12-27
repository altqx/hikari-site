import type { Translations } from 'fumadocs-ui/i18n';
import type { ParityStatus } from '@/lib/parity';

export interface TileCopy {
  title: string;
  text: string;
}

export type SidebarSection =
  | 'get-started'
  | 'basics'
  | 'typesetting'
  | 'karaoke'
  | 'translation'
  | 'checking'
  | 'automation'
  | 'plugins'
  | 'ai'
  | 'customize'
  | 'reference'
  | 'help';

export interface SiteMessages {
  displayName: string;
  siteDescription: string;
  nav: {
    guides: string;
    download: string;
  };
  ui: Partial<Translations>;
  home: {
    pitch: string;
    whatsNew: string;
    guide: string;
    comingSoon: string;
    aegisubHeading: string;
    aegisubTiles: [TileCopy, TileCopy, TileCopy, TileCopy, TileCopy, TileCopy, TileCopy, TileCopy];
    parityLead: string;
    paritySub: string;
    parityBand: string;
    plusHeading: string;
    plusTiles: [TileCopy, TileCopy, TileCopy, TileCopy, TileCopy, TileCopy, TileCopy, TileCopy];
    tryLineHeading: string;
    tryLineText: string;
    freeOpenHeading: string;
    freeOpenBefore: string;
    freeOpenSetting: string;
    freeOpenAfter: string;
    freeOpenLinks: {
      install: string;
      accounts: string;
      updatesPrivacy: string;
      sourceOnGithub: string;
    };
    footer: {
      license: string;
      reportProblem: string;
      siteSource: string;
    };
  };
  downloads: {
    download: string;
    downloadFor: string;
    releaseNotes: string;
    releaseNotesAndDownloads: string;
    checksums: string;
    sha256Checksums: string;
    archLinux: string;
    stable: string;
    beta: string;
    releaseCandidate: string;
    rcShort: string;
    betaShort: string;
    installer: string;
    portable: string;
    debianUbuntu: string;
    fedoraOpenSuse: string;
    comingSoonButton: string;
    comingSoonNote: string;
    downloadsComingBefore: string;
    downloadsComingAfter: string;
    publishedOn: string;
    tableHeaders: {
      system: string;
      format: string;
      size: string;
      sha256: string;
    };
    builtFromTarGz: string;
    releaseStatusNone: string;
    releaseStatusPrerelease: string;
    releaseStatusStable: string;
    releaseStatusAlsoAvailable: string;
    releaseStatusSee: string;
    releaseStatusOr: string;
    installLink: string;
    releaseNotesLower: string;
  };
  parity: {
    all: string;
    notYetOnly: string;
    betterOnly: string;
    show: string;
    inAegisub: string;
    inHikariSub: string;
    where: string;
    why: string;
    nothingInArea: string;
    checkedAgainst: string;
    reportIt: string;
    statusLabel: Record<ParityStatus, string>;
    statusMeaning: Record<ParityStatus, string>;
  };
  docs: {
    draftBanner: string;
    fallbackBanner: string;
    helpTranslate: string;
    editOnGitHub: string;
    reportProblem: string;
    subtitles: string;
    wikimediaContributors: string;
  };
  preview: {
    play: string;
    pause: string;
    time: string;
    assLine: string;
    copyLine: string;
    copied: string;
    copyTitle: string;
    frameLabel: string;
    stillNote: string;
    playClip: string;
    pauseClip: string;
  };
  reference: {
    generatedFromRelease: string;
    generatedFromDev: string;
    command: string;
    keys: string;
    inMenus: string;
    setting: string;
    default: string;
    canBe: string;
    range: string;
    choices: string;
    whatThisComputerHas: string;
    anyColor: string;
  };
  sidebar: Record<SidebarSection, string>;
}

/** Simple `{key}` placeholder substitution for UI strings. */
export function formatMessage(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in vars ? String(vars[key]) : `{${key}}`,
  );
}
