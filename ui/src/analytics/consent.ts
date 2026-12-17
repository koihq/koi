import type { ConsentChoice } from "@/analytics/analytics";

const consentCookie = "koi_consent";
const internalCookie = "koi_internal";
const maxAgeSeconds = 180 * 24 * 60 * 60;

/** The landing and the app share one choice through a cookie on the parent domain. */
export function readConsent(cookie = document.cookie): ConsentChoice | null {
  const value = readCookie(cookie, consentCookie);

  return value === "granted" || value === "denied" ? value : null;
}

export function writeConsent(choice: ConsentChoice, hostname = window.location.hostname) {
  writeCookie(consentCookie, choice, hostname);
}

/** The team's own browsers send nothing. The app marks them at sign-in; the landing reads the mark. */
export function isInternal(cookie = document.cookie) {
  return readCookie(cookie, internalCookie) === "1";
}

export function markInternal(hostname = window.location.hostname) {
  writeCookie(internalCookie, "1", hostname);
}

function readCookie(cookie: string, cookieName: string) {
  for (const part of cookie.split(";")) {
    const [name, value] = part.trim().split("=");

    if (name === cookieName) return value;
  }

  return null;
}

function writeCookie(name: string, value: string, hostname: string) {
  const domain = consentDomain(hostname);
  const secure = window.location.protocol === "https:" ? "; Secure" : "";

  // biome-ignore lint/suspicious/noDocumentCookie: the Cookie Store API is missing in Safari.
  document.cookie = `${name}=${value}; Max-Age=${maxAgeSeconds}; Path=/; SameSite=Lax${domain}${secure}`;
}

/** Shows the banner again so a visitor can change an earlier choice, as the law requires. */
export const consentReopenEvent = "koi:consent-reopen";

export function reopenConsent() {
  window.dispatchEvent(new Event(consentReopenEvent));
}

/** `app.getkoi.co` and `getkoi.co` share `.getkoi.co`; localhost keeps a host-only cookie. */
export function consentDomain(hostname: string) {
  const labels = hostname.split(".");

  if (labels.length < 2 || /^[\d.]+$/.test(hostname)) {
    return "";
  }

  return `; Domain=.${labels.slice(-2).join(".")}`;
}
