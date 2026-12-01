/*
 * Google Ads conversions, with the visitor's consent (CNIL rules).
 * index.html denies everything by default and only loads gtag.js when consent was given on an earlier visit;
 * the cookie banner calls setAdsConsent() for a new choice.
 */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    __gfAdsLoaded?: boolean;
  }
}

const ADS_ID = "AW-18154868285";
export const CONSENT_KEY = "gf-cookie-consent";
/** Fired on window when the visitor asks to change their choice (link in the footer). */
export const OPEN_CONSENT_EVENT = "gf-open-cookie-consent";

export type AdsConsent = "granted" | "denied";

/** The choice is asked again after 6 months (CNIL recommendation). */
const CONSENT_MAX_AGE_MS = 182 * 24 * 60 * 60 * 1000;

/** Stored as "granted|1764000000000" (choice and date). */
export function getAdsConsent(): AdsConsent | null {
  try {
    const [value, date] = (localStorage.getItem(CONSENT_KEY) ?? "").split("|");
    if (value !== "granted" && value !== "denied") return null;
    if (!date || Date.now() - Number(date) > CONSENT_MAX_AGE_MS) return null;
    return value;
  } catch {
    return null;
  }
}

function loadGoogleTag() {
  if (window.__gfAdsLoaded || typeof window.gtag !== "function") return;
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${ADS_ID}`;
  document.head.appendChild(script);
  window.gtag("js", new Date());
  window.gtag("config", ADS_ID);
  window.__gfAdsLoaded = true;
}

/** Saves the visitor's choice. Accepting loads the tag; refusing keeps everything denied. */
export function setAdsConsent(consent: AdsConsent) {
  try {
    localStorage.setItem(CONSENT_KEY, `${consent}|${Date.now()}`);
  } catch {
    // Private browsing: the choice only lasts for this page.
  }
  if (typeof window.gtag !== "function") return;
  const state = consent === "granted" ? "granted" : "denied";
  window.gtag("consent", "update", { ad_storage: state, ad_user_data: state, ad_personalization: state });
  if (consent === "granted") loadGoogleTag();
}

export function openConsentBanner() {
  window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));
}

const PHONE_CONVERSION = "AW-18154868285/wT98CPahl98cEL2c9dBD";
const FORM_CONVERSION = "AW-18154868285/K9KxCJ_QpbYdEL2c9dBD";

/** Digits of the business number; other tel: links (e.g. the host in the legal notice) are not leads. */
const BUSINESS_PHONE_DIGITS = "765256792";

/** Call only after the contact form service confirmed the submission. */
export function trackFormConversion() {
  if (typeof window.gtag === "function" && getAdsConsent() === "granted") {
    window.gtag("event", "conversion", { send_to: FORM_CONVERSION, value: 1.0, currency: "EUR" });
  }
}

/**
 * One document-level listener, registered once at startup: it also covers tel: links rendered later
 * and clicks on an icon or text inside the link. It never prevents the call.
 */
export function trackPhoneClicks() {
  document.addEventListener(
    "click",
    (event) => {
      const link = event.target instanceof Element ? event.target.closest('a[href^="tel:"]') : null;
      if (!link || !link.getAttribute("href")?.replace(/\D/g, "").endsWith(BUSINESS_PHONE_DIGITS)) return;
      if (typeof window.gtag === "function" && getAdsConsent() === "granted") {
        window.gtag("event", "conversion", { send_to: PHONE_CONVERSION });
      }
    },
    true,
  );
}
