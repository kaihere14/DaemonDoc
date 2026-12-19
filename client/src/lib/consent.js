import posthog from "posthog-js";
import { useSyncExternalStore } from "react";

/**
 * PostHog does not start, or contact its servers, until the visitor accepts.
 * Their answer lives in a first-party cookie on the apex domain, so
 * daemondoc.online and app.daemondoc.online share it. Keep in sync with
 * seo-client/lib/consent.ts.
 */
const CONSENT_COOKIE = "daemondoc_cookie_consent";
const APEX_DOMAIN = "daemondoc.online";
const ONE_YEAR = 60 * 60 * 24 * 365;

const listeners = new Set();
// Held in memory as well, so the banner still closes when cookies are blocked.
let status = "pending";
let settingsOpen = false;

const notify = () => listeners.forEach((listener) => listener());

const subscribe = (listener) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

const onApexDomain = () =>
  location.hostname === APEX_DOMAIN ||
  location.hostname.endsWith(`.${APEX_DOMAIN}`);

const readConsent = () => {
  const value = document.cookie
    .split("; ")
    .find((cookie) => cookie.startsWith(`${CONSENT_COOKIE}=`))
    ?.split("=")[1];
  if (value === "1") return "granted";
  if (value === "0") return "denied";
  return "pending";
};

// PostHog reads and writes this same cookie, so the value, domain and path
// have to match what it uses itself.
const writeConsent = (answer) => {
  const domain = onApexDomain() ? `; domain=.${APEX_DOMAIN}` : "";
  const secure = location.protocol === "https:" ? "; secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${answer === "granted" ? 1 : 0}; path=/; max-age=${ONE_YEAR}; SameSite=Lax${domain}${secure}`;
};

/** Removes what PostHog stored before the visitor was asked or said no. */
const clearAnalyticsStorage = () => {
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!name.startsWith("ph_")) continue;
    document.cookie = `${name}=; path=/; max-age=0`;
    if (onApexDomain()) {
      document.cookie = `${name}=; path=/; max-age=0; domain=.${APEX_DOMAIN}`;
    }
  }
  try {
    for (const storage of [localStorage, sessionStorage]) {
      for (const key of Object.keys(storage)) {
        if (key.startsWith("ph_")) storage.removeItem(key);
      }
    }
  } catch {
    // Storage is blocked, so PostHog could not have written to it either.
  }
};

const initPostHog = () => {
  posthog.init(import.meta.env.VITE_PUBLIC_POSTHOG_PROJECT_TOKEN, {
    api_host: import.meta.env.VITE_PUBLIC_POSTHOG_HOST,
    defaults: "2026-01-30",
    // Lets a visitor who changes their mind stop PostHog without a reload.
    opt_out_capturing_by_default: true,
    opt_out_persistence_by_default: true,
    opt_out_capturing_persistence_type: "cookie",
    consent_persistence_name: CONSENT_COOKIE,
  });
};

/** Call once, before the first render. */
export const startAnalytics = () => {
  status = readConsent();
  if (status === "granted") initPostHog();
  else clearAnalyticsStorage();
};

export const useConsentStatus = () =>
  useSyncExternalStore(subscribe, () => status);

export const useCookieSettingsOpen = () =>
  useSyncExternalStore(subscribe, () => settingsOpen);

export const openCookieSettings = () => {
  settingsOpen = true;
  notify();
};

export const answerConsent = (accepted) => {
  const answer = accepted ? "granted" : "denied";
  if (status !== answer) {
    status = answer;
    writeConsent(answer);
    if (accepted) {
      if (posthog.__loaded) posthog.opt_in_capturing();
      else initPostHog();
    } else {
      if (posthog.__loaded) posthog.opt_out_capturing();
      clearAnalyticsStorage();
    }
  }
  settingsOpen = false;
  notify();
};

/**
 * Forgets the signed-in person. PostHog's own reset() also wipes the consent
 * answer, which would bring the banner back after every logout.
 */
export const resetAnalytics = () => {
  if (!posthog.__loaded) return;
  posthog.reset();
  if (status !== "pending") writeConsent(status);
};
