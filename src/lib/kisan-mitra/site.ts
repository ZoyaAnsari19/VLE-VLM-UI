/**
 * Canonical origin for absolute URLs (sitemap, robots, Open Graph).
 * Overridable per environment so preview deploys don't advertise production.
 * Link previews (WhatsApp, Facebook, X) read og:image / og:url from here, so it
 * must be the domain people actually share and that really serves /images/*.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://kisan-sathi.kisanmitraapp.com"
).replace(/\/$/, "");

/** Direct link to the Android app (APK). Change here if the file moves or the version query changes. */
export const APP_APK_URL = "https://api.rkf.co.in/downloads/exam-app.apk?v=2";
