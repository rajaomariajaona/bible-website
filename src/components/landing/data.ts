import type en from '../../i18n/en';

export const RELEASES = 'https://github.com/rajaomariajaona/bible-db/releases/latest';
export const APK = `${RELEASES}/download/bible-by-tout-est-accompli.apk`;
// The web app's own page: in a browser tab it is the install guide, for each browser.
export const WEB_APP = '/app/';

export type StepId = keyof typeof en.steps;
export interface Step {
  id: StepId;
  shot: string;
  demo?: boolean;
  pose?: string;
}

// Each chapter is one page, or a row of side pages turned sideways (scrolling walks through them too).
export const chapters: Step[][] = [
  [{ id: 'tabs', shot: 'tabs' }],
  [{ id: 'goto', shot: 'goto', demo: true, pose: 'goto' }],
  [{ id: 'highlights', shot: 'reader' }],
  [
    { id: 'parallel', shot: 'parallel' },
    { id: 'search', shot: 'search' },
    { id: 'library', shot: 'library' },
  ],
  [{ id: 'offline', shot: 'downloads' }],
  [
    { id: 'styles', shot: 'reader-crayon' },
    { id: 'dark', shot: 'reader-dark' },
  ],
  [
    { id: 'daily', shot: 'daily-verse' },
    { id: 'widget', shot: 'widget' },
  ],
];

type Copy = typeof en;

export const chapterLabel = (t: Copy, c: Step[]) => (c[0].id === 'parallel' ? t.rail.study : t.steps[c[0].id].kicker);

// One rail mark per chapter, in page order; side pages share their chapter's mark.
export const rail = (t: Copy) => [
  { id: 'top', label: 'Bible' },
  ...chapters.flatMap((c) => [
    { id: c[0].id, label: chapterLabel(t, c) },
    ...(c[0].id === 'daily' ? [{ id: 'about', label: t.about.title }] : []),
  ]),
  { id: 'download', label: t.nav.download },
];
