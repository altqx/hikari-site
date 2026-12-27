import { createFileRoute } from '@tanstack/react-router';
import { HomeLayout } from 'fumadocs-ui/layouts/home';
import {
  ArrowRight,
  AudioWaveform,
  CheckCheck,
  Code,
  FileText,
  Languages,
  type LucideIcon,
  Move,
  Music,
  Type,
} from 'lucide-react';
import aiReviewDark from '@/assets/home/ai-review-dark.webp';
import aiReviewLight from '@/assets/home/ai-review-light.webp';
import checkingDark from '@/assets/home/checking-dark.webp';
import checkingLight from '@/assets/home/checking-light.webp';
import heroDark from '@/assets/home/hero-dark.webp';
import heroLight from '@/assets/home/hero-light.webp';
import motionTrackingDark from '@/assets/home/motion-tracking-dark.webp';
import motionTrackingLight from '@/assets/home/motion-tracking-light.webp';
import nodeEffectsDark from '@/assets/home/node-effects-dark.webp';
import nodeEffectsLight from '@/assets/home/node-effects-light.webp';
import pluginsDark from '@/assets/home/plugins-dark.webp';
import pluginsLight from '@/assets/home/plugins-light.webp';
import projectsDark from '@/assets/home/projects-dark.webp';
import projectsLight from '@/assets/home/projects-light.webp';
import typesettingDark from '@/assets/home/typesetting-dark.webp';
import typesettingLight from '@/assets/home/typesetting-light.webp';
import windowsDark from '@/assets/home/windows-dark.webp';
import windowsLight from '@/assets/home/windows-light.webp';
import { parityCounts } from '@/components/aegisub-parity';
import { AssPreview } from '@/components/ass-preview';
import { DownloadButton } from '@/components/download-button';
import { GuideLink } from '@/components/guide-link';
import { PageCredits } from '@/components/page-credits';
import { ThemedImage } from '@/components/themed-image';
import { baseOptions } from '@/lib/layout.shared';
import { pageHead } from '@/lib/seo';
import { appName, appRepoUrl, gitConfig } from '@/lib/shared';
import { formatMessage, getMessages } from '@/lib/site-i18n';

export const Route = createFileRoute('/$lang/')({
  component: Home,
  head: ({ params }) => {
    const m = getMessages(params.lang);
    return pageHead({
      path: `/${params.lang}`,
      title: appName,
      description: m.siteDescription,
      alternates: true,
    });
  },
});

const aegisubTileMeta: { icon: LucideIcon; guide: string }[] = [
  { icon: AudioWaveform, guide: 'basics/timing' },
  { icon: Move, guide: 'typesetting/visual-tools' },
  { icon: Type, guide: 'basics/styles' },
  { icon: Music, guide: 'karaoke/split-and-join' },
  { icon: Languages, guide: 'translation/translation-mode' },
  { icon: CheckCheck, guide: 'checking/spelling' },
  { icon: Code, guide: 'automation/running-scripts' },
  { icon: FileText, guide: 'basics/files-and-formats' },
];

const plusTileMeta: {
  guide: string;
  image: { light: string; dark: string; alt: string };
}[] = [
  {
    guide: 'basics/projects',
    image: {
      light: projectsLight,
      dark: projectsDark,
      alt: "The Explorer beside the Grid on a Sprite Fright frame: the Project's settings, its fonts folder and two subtitle files, with Sprite Fright.ass open to show its video and keyframes.",
    },
  },
  {
    guide: 'customize/windows',
    image: {
      light: windowsLight,
      dark: windowsDark,
      alt: 'Two HikariSub windows on one desktop: Sprite Fright.ass in the Editing layout, and Sprite Fright signs.ass in the Typesetting layout with its sign "Brambleden Woods", each on its own frame of the video.',
    },
  },
  {
    guide: 'ai/agent',
    image: {
      light: aiReviewLight,
      dark: aiReviewDark,
      alt: "An Agent thread asked to shorten the long lines around 1:15: line 3's edit is kept, line 4's is undone, and line 5's still waits in the Review panel.",
    },
  },
  {
    guide: 'karaoke/node-effects',
    image: {
      light: nodeEffectsLight,
      dark: nodeEffectsDark,
      alt: 'Node effects on the sign line Brambleden Woods: a graph of 7 nodes and 7 wires, its Several tags node open in the Node panel, the preview on the video, and the tags it writes on line 2 below.',
    },
  },
  {
    guide: 'typesetting/motion-tracking',
    image: {
      light: motionTrackingLight,
      dark: motionTrackingDark,
      alt: 'A Sprite Fright frame with the sign "Sporeling" placed above a walking mushroom, with the visual typesetting tools down the left.',
    },
  },
  {
    guide: 'typesetting/visual-tools',
    image: {
      light: typesettingLight,
      dark: typesettingDark,
      alt: 'The Perspective tool on a Sprite Fright frame: the sign line "Brambleden Woods" turned in 3D inside the tool\'s quad, with its Plane, Origin and Rotation options below the video.',
    },
  },
  {
    guide: 'checking/grammar',
    image: {
      light: checkingLight,
      dark: checkingDark,
      alt: 'The Spellchecker panel on its Grammar tab, at line 4 of 8 with 6 found so far: it says to use "have" rather than "of" in "We should of brought more marshmallows.", with "should have" to replace it.',
    },
  },
  {
    guide: 'plugins/using-plugins',
    image: {
      light: pluginsLight,
      dark: pluginsDark,
      alt: 'HikariSub on a Sprite Fright frame with the Plugins panel docked in the right side bar on its Marketplace view: Installed, Marketplace, Updates and Disabled views, Search plugins, All categories, official plugins (ASS tags selected, Git line marks, Glossary, Keyframe generator), and ASS tags 2.0.0 details with Install.',
    },
  },
];

const tileClass =
  'flex h-full flex-col gap-1.5 rounded-xl border bg-fd-card p-5 text-fd-card-foreground transition-colors';

function More({
  published,
  guideLabel,
  comingSoonLabel,
}: {
  published: boolean;
  guideLabel: string;
  comingSoonLabel: string;
}) {
  return (
    <span className="mt-auto pt-2 text-sm text-fd-primary">
      {published ? (
        <>
          {guideLabel} <ArrowRight className="inline size-3.5" />
        </>
      ) : (
        <span className="text-fd-muted-foreground">{comingSoonLabel}</span>
      )}
    </span>
  );
}

function Home() {
  const { lang } = Route.useParams();
  const { checked, notYet } = parityCounts();
  const m = getMessages(lang).home;

  return (
    <HomeLayout {...baseOptions(lang)}>
      <main className="mx-auto w-full max-w-[1120px] px-6">
        <section className="flex flex-col gap-10 pt-16 pb-14 md:pt-20" id="download">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight md:text-[2.5rem]">{appName}</h1>
            <p className="mt-3.5 max-w-[680px] text-lg text-fd-muted-foreground">{m.pitch}</p>
            <div className="mt-7">
              <DownloadButton />
            </div>
            <GuideLink
              lang={lang}
              guide="help/whats-new"
              className="mt-3 inline-block text-sm text-fd-primary"
            >
              {(published) =>
                published && (
                  <>
                    {m.whatsNew} <ArrowRight className="inline size-3.5" />
                  </>
                )
              }
            </GuideLink>
          </div>
          <div className="overflow-hidden rounded-xl border bg-fd-card shadow-[0_1px_2px_rgb(0_0_0/0.04),0_8px_24px_rgb(0_0_0/0.06)]">
            <ThemedImage
              light={heroLight}
              dark={heroDark}
              width={1600}
              height={960}
              className="h-auto w-full"
              alt="HikariSub in the Editing layout on a Sprite Fright frame: the video with the line Finally! Time to get that barbecue burning., the audio waveform and the Line editor on the right, and the Grid along the bottom with that line selected."
            />
          </div>
        </section>

        <section>
          <h2 className="mb-6 text-[1.375rem] font-semibold tracking-tight">{m.aegisubHeading}</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {aegisubTileMeta.map((meta, i) => {
              const copy = m.aegisubTiles[i];
              return (
                <GuideLink
                  key={meta.guide}
                  lang={lang}
                  guide={meta.guide}
                  className="group [&>div]:hover:border-fd-primary"
                >
                  {(published) => (
                    <div className={tileClass}>
                      <meta.icon className="size-5 text-fd-primary" />
                      <h3 className="font-semibold">{copy.title}</h3>
                      <p className="text-sm text-fd-muted-foreground">{copy.text}</p>
                      <More published={published} guideLabel={m.guide} comingSoonLabel={m.comingSoon} />
                    </div>
                  )}
                </GuideLink>
              );
            })}
          </div>
          <GuideLink
            lang={lang}
            guide="get-started/coming-from-aegisub"
            className="mt-4 flex flex-col gap-1 rounded-xl border border-l-[3px] border-l-fd-primary bg-fd-secondary/50 px-5 py-3.5 text-sm hover:border-fd-primary sm:flex-row sm:items-center sm:justify-between"
          >
            {(published) => (
              <>
                <span className="text-fd-muted-foreground">
                  <strong className="font-semibold text-fd-foreground">{m.parityLead}</strong> {m.paritySub}
                </span>
                <span className="font-medium text-fd-primary" data-testid="parity-band">
                  {formatMessage(m.parityBand, { checked, notYet })}
                  {published && <ArrowRight className="ms-1 inline size-3.5" />}
                </span>
              </>
            )}
          </GuideLink>
        </section>

        <section className="mt-14">
          <h2 className="mb-6 text-[1.375rem] font-semibold tracking-tight">{m.plusHeading}</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {plusTileMeta.map((meta, i) => {
              const copy = m.plusTiles[i];
              return (
                <GuideLink
                  key={meta.guide}
                  lang={lang}
                  guide={meta.guide}
                  className="group [&>div]:hover:border-fd-primary"
                >
                  {(published) => (
                    <div className={tileClass}>
                      <div className="-mx-1.5 -mt-1.5 mb-1 overflow-hidden rounded-md">
                        <ThemedImage
                          light={meta.image.light}
                          dark={meta.image.dark}
                          alt={meta.image.alt}
                          width={1200}
                          height={502}
                          loading="lazy"
                          className="aspect-[1200/502] w-full object-cover"
                        />
                      </div>
                      <h3 className="font-semibold">{copy.title}</h3>
                      <p className="text-sm text-fd-muted-foreground">{copy.text}</p>
                      <More published={published} guideLabel={m.guide} comingSoonLabel={m.comingSoon} />
                    </div>
                  )}
                </GuideLink>
              );
            })}
          </div>
        </section>

        <section className="mt-14 grid items-start gap-6 md:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-[1.375rem] font-semibold tracking-tight">{m.tryLineHeading}</h2>
            <p className="mt-1.5 text-fd-muted-foreground">{m.tryLineText}</p>
          </div>
          <AssPreview
            line="{\an5\pos(640,360)\t(0,1500,\frz-6\fscx115\fscy115)}Ready when you are"
            duration={3000}
            time={1500}
          />
        </section>

        <section className="my-14 flex flex-col gap-3 rounded-xl border px-6 py-5">
          <h2 className="text-[1.375rem] font-semibold tracking-tight">{m.freeOpenHeading}</h2>
          <p className="text-fd-muted-foreground">
            {m.freeOpenBefore}
            <strong className="font-semibold text-fd-foreground">{m.freeOpenSetting}</strong>
            {m.freeOpenAfter}
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <GuideLink lang={lang} guide="get-started/install" className="text-fd-primary">
              {() => m.freeOpenLinks.install}
            </GuideLink>
            <GuideLink lang={lang} guide="customize/accounts" className="text-fd-primary">
              {() => m.freeOpenLinks.accounts}
            </GuideLink>
            <GuideLink lang={lang} guide="reference/settings#updates-and-privacy" className="text-fd-primary">
              {() => m.freeOpenLinks.updatesPrivacy}
            </GuideLink>
            <a href={appRepoUrl} className="text-fd-primary">
              {m.freeOpenLinks.sourceOnGithub}
            </a>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-[1120px] flex-col gap-2 border-t px-6 py-6 text-sm text-fd-muted-foreground">
        <PageCredits commons />
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <span>{m.footer.license}</span>
          <span className="flex-1" />
          <a href={`${appRepoUrl}/issues/new`} className="hover:text-fd-foreground">
            {m.footer.reportProblem}
          </a>
          <a
            href={`https://github.com/${gitConfig.user}/${gitConfig.repo}`}
            className="hover:text-fd-foreground"
          >
            {m.footer.siteSource}
          </a>
        </div>
      </footer>
    </HomeLayout>
  );
}
