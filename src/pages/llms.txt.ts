import type { APIRoute } from 'astro';
import { APK, EARLY_ACCESS, PLAY_STORE } from '../components/landing/data';
import en from '../i18n/en';
import text from '../llms.txt?raw';

const github = `- [Android APK](${APK}): latest release, on GitHub`;
const install = EARLY_ACCESS
  ? 'The Android app is installed from its APK on GitHub. It is also in early access on Google Play: contact the publisher to join.'
  : 'The Android app is installed from Google Play, which also delivers its updates, or from its APK on GitHub.';
const downloads = EARLY_ACCESS
  ? `${github}\n- [Google Play early access](${en.steps.offline.more.href}): contact the publisher to join`
  : `- [Google Play](${PLAY_STORE}): the Android app\n${github}`;

export const GET: APIRoute = ({ site }) =>
  new Response(text.replaceAll('{site}', site!.origin).replace('{install}', install).replace('{downloads}', downloads));
