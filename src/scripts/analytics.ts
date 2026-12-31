import type { PostHog } from 'posthog-js/dist/module.no-external';

// The PostHog project's public, write-only key.
const PROJECT_KEY = 'phc_uccVqABTgcCHZ6yZiZe7ebh7VEJ93FCVvR8xFHU7q86L';

// Where PostHog keeps the answer to the banner: 1 or 0.
const CONSENT_KEY = 'cookies';

let posthog: PostHog | undefined;

// Bundled with the site: no script loads from PostHog's servers.
const loadRecorder = () => import('posthog-js/dist/posthog-recorder');

const accepted = () => {
  try {
    return localStorage.getItem(CONSENT_KEY) === '1';
  } catch {
    // Storage blocked by the browser: no answer can be kept.
    return false;
  }
};

/** Starts PostHog, without cookies or recordings until the visitor accepts them. Returns their answer. */
export async function start(): Promise<'granted' | 'denied' | 'pending'> {
  // Before init, which looks for the recorder only once.
  if (accepted()) await loadRecorder();
  const { default: client } = await import('posthog-js/dist/module.no-external');
  client.init(PROJECT_KEY, {
    api_host: 'https://eu.i.posthog.com',
    ui_host: 'https://eu.posthog.com',
    defaults: '2026-08-30',
    // Together: no answer counts as a refusal, and a refusal is counted without cookies.
    // Needs "Enable cookieless tracking" in the PostHog project, or these events are dropped.
    cookieless_mode: 'on_reject',
    opt_out_capturing_by_default: true,
    consent_persistence_name: CONSENT_KEY,
    disable_external_dependency_loading: true,
    disable_surveys: true,
    advanced_disable_feature_flags: true,
    session_recording: { maskAllInputs: true },
  });
  posthog = client;
  return client.get_explicit_consent_status();
}

export async function acceptCookies(): Promise<void> {
  await loadRecorder();
  posthog?.opt_in_capturing();
}

export function declineCookies(): void {
  if (!posthog) return;
  posthog.opt_out_capturing();
  // PostHog leaves its window and tab identifiers behind.
  try {
    for (const key of Object.keys(sessionStorage)) if (key.startsWith(`ph_${PROJECT_KEY}`)) sessionStorage.removeItem(key);
  } catch {
    // Storage blocked by the browser: nothing was kept.
  }
}
