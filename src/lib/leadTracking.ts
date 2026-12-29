/**
 * Tells Google (and the shop) which ads bring in real leads.
 *
 * - `captureLeadSource()` runs once when the site opens. If the visitor came from an ad or a tagged link,
 *   it is remembered in their browser for 90 days, because people often come back later to ask for a quote.
 * - `trackQuoteRequest()` reports a quote request after it has been saved (never on a failed one).
 * - `trackContactTaps()` reports taps on any phone or text link, on every page.
 *
 * Google Analytics gets the events. Mark `generate_lead` and `phone_tap` as key events in GA4 and import
 * them into Google Ads. No names, emails or phone numbers are ever sent to Google or Facebook.
 *
 * Tracking must never get in the way of a customer: everything here fails quietly.
 */

const STORE_KEY = "hcd.leadSource";
const KEEP_DAYS = 90;

export interface LeadSource {
  /** What a person reads: "Google ad", "Facebook or Instagram", "newsletter", "google.com" … */
  label: string;
  campaign?: string;
  /** Google's click id. Lets a paid job be matched back to the ad later. */
  gclid?: string;
  landingPage: string;
  /** When they arrived (ISO date and time). */
  at: string;
}

type TrackedWindow = Window & {
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
};

/** Link text is written by whoever made the link, so keep only plain characters and a short length. */
function clean(value: string | null, max = 80): string | undefined {
  const v = (value ?? "").replace(/[^\w .\-|/&+]/g, "").trim().slice(0, max);
  return v || undefined;
}

/** Works out where a visit came from, or null when there is nothing to say (typed address, our own pages). */
export function readLeadSource(href: string, referrer: string, now = new Date()): LeadSource | null {
  const url = new URL(href);
  const q = url.searchParams;
  const base = { landingPage: url.pathname.slice(0, 100), at: now.toISOString() };
  const campaign = clean(q.get("utm_campaign"));
  const googleClick = q.get("gclid") || q.get("gbraid") || q.get("wbraid");

  if (googleClick) {
    return { label: "Google ad", campaign, gclid: clean(q.get("gclid"), 200), ...base };
  }
  const source = clean(q.get("utm_source"));
  if (source) {
    const medium = clean(q.get("utm_medium"));
    return { label: medium ? `${source} (${medium})` : source, campaign, ...base };
  }
  if (q.get("fbclid")) return { label: "Facebook or Instagram", campaign, ...base };

  try {
    const from = new URL(referrer).hostname.replace(/^www\./, "");
    if (from && from !== url.hostname.replace(/^www\./, "")) return { label: from, ...base };
  } catch {
    /* no referrer */
  }
  return null;
}

/** An ad or tagged link is something we paid for or sent out; a plain referrer isn't. */
const isTagged = (s: LeadSource) => s.label === "Google ad" || !/^[\w-]+(\.[\w-]+)+$/.test(s.label);

export function getLeadSource(now = new Date()): LeadSource | null {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) ?? "null") as LeadSource | null;
    if (!saved?.label || !saved.at) return null;
    const age = now.getTime() - new Date(saved.at).getTime();
    return age >= 0 && age <= KEEP_DAYS * 86_400_000 ? saved : null;
  } catch {
    return null;
  }
}

export function captureLeadSource(href = window.location.href, referrer = document.referrer, now = new Date()): void {
  try {
    const found = readLeadSource(href, referrer, now);
    if (!found) return;
    // Coming back through a plain search shouldn't erase the ad that brought them the first time.
    const saved = getLeadSource(now);
    if (saved && isTagged(saved) && !isTagged(found)) return;
    localStorage.setItem(STORE_KEY, JSON.stringify(found));
  } catch {
    /* private browsing or blocked storage */
  }
}

function send(event: string, params: Record<string, unknown>, facebookEvent: string): void {
  const w = window as TrackedWindow;
  try {
    w.gtag?.("event", event, params);
  } catch {
    /* blocked */
  }
  try {
    w.fbq?.("track", facebookEvent);
  } catch {
    /* blocked */
  }
}

export function trackQuoteRequest(serviceType: string): void {
  send("generate_lead", { service_type: serviceType, lead_source: getLeadSource()?.label ?? "direct" }, "Lead");
}

/** One listener covers every phone and text link, including ones added later. */
export function trackContactTaps(): void {
  document.addEventListener(
    "click",
    (e) => {
      const link = e.target instanceof Element ? e.target.closest("a[href]") : null;
      const href = link?.getAttribute("href") ?? "";
      const event = href.startsWith("tel:") ? "phone_tap" : href.startsWith("sms:") ? "text_tap" : null;
      if (event) send(event, { page_path: window.location.pathname }, "Contact");
    },
    { capture: true },
  );
}
