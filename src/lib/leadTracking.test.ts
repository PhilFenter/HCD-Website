import { beforeEach, describe, expect, it, vi } from "vitest";

const invoke = vi.fn();
vi.mock("@/integrations/shopmanager/client", () => ({ shopmanager: { functions: { invoke: (...a: unknown[]) => invoke(...a) } } }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke: vi.fn(async () => ({})) } } }));

import { captureLeadSource, getLeadSource, readLeadSource, trackContactTaps } from "./leadTracking";
import { submitQuoteRequest } from "./submitQuote";

const site = "https://hellscanyondesigns.com";
const gtag = vi.fn();
const fbq = vi.fn();
const quote = { serviceType: "custom_hats", name: "Pat Jones", email: "pat@example.com", phone: "2085550100", details: {} };

beforeEach(() => {
  localStorage.clear();
  vi.clearAllMocks();
  Object.assign(window, { gtag, fbq });
  invoke.mockResolvedValue({ data: { quote_number: "Q-1" }, error: null });
});

describe("where a visit came from", () => {
  it("knows a Google ad click", () => {
    expect(readLeadSource(`${site}/custom-hats?gclid=Abc_123-x&utm_campaign=Patch Hats`, "")).toMatchObject({
      label: "Google ad", campaign: "Patch Hats", gclid: "Abc_123-x", landingPage: "/custom-hats",
    });
    expect(readLeadSource(`${site}/?gbraid=zzz`, "")?.label).toBe("Google ad");
  });
  it("knows tagged links, Facebook and other sites", () => {
    expect(readLeadSource(`${site}/?utm_source=newsletter&utm_medium=email`, "")?.label).toBe("newsletter (email)");
    expect(readLeadSource(`${site}/?fbclid=1`, "")?.label).toBe("Facebook or Instagram");
    expect(readLeadSource(`${site}/`, "https://www.google.com/")?.label).toBe("google.com");
  });
  it("says nothing for a typed address or our own pages", () => {
    expect(readLeadSource(`${site}/`, "")).toBeNull();
    expect(readLeadSource(`${site}/quote`, `https://www.hellscanyondesigns.com/`)).toBeNull();
  });
  it("strips markup out of link tags", () => {
    expect(readLeadSource(`${site}/?utm_source=${encodeURIComponent("<img src=x>")}`, "")?.label).not.toMatch(/[<>=]/);
  });
});

describe("remembering it", () => {
  const day = (n: number) => new Date(Date.UTC(2027, 0, 1 + n));
  it("keeps the ad when they come back through a search, for 90 days", () => {
    captureLeadSource(`${site}/?gclid=a`, "", day(0));
    captureLeadSource(`${site}/`, "https://www.google.com/", day(5));
    expect(getLeadSource(day(89))?.label).toBe("Google ad");
    expect(getLeadSource(day(91))).toBeNull();
  });
  it("lets a newer ad replace an older one", () => {
    captureLeadSource(`${site}/?gclid=old`, "", day(0));
    captureLeadSource(`${site}/?gclid=new`, "", day(5));
    expect(getLeadSource(day(6))?.gclid).toBe("new");
  });
});

describe("quote requests", () => {
  it("reports a saved request once and sends the source privately", async () => {
    captureLeadSource(`${site}/?gclid=a`, "");
    await submitQuoteRequest(quote);
    expect(gtag.mock.calls).toEqual([["event", "generate_lead", { service_type: "custom_hats", lead_source: "Google ad" }]]);
    expect(fbq).toHaveBeenCalledWith("track", "Lead");
    const body = invoke.mock.calls[0][1].body;
    expect(body.lead_source).toMatchObject({ label: "Google ad", gclid: "a" });
    expect(body.notes).not.toMatch(/Google ad/);
  });
  it("never sends the customer's details to Google or Facebook", async () => {
    await submitQuoteRequest(quote);
    expect(JSON.stringify([gtag.mock.calls, fbq.mock.calls])).not.toMatch(/Pat|example\.com|5550100/);
  });
  it("doesn't count a request that failed to save", async () => {
    invoke.mockResolvedValue({ data: null, error: new Error("down") });
    await expect(submitQuoteRequest(quote)).rejects.toThrow("down");
    expect(gtag).not.toHaveBeenCalled();
  });
  it("still saves the request when an ad blocker breaks tracking", async () => {
    Object.assign(window, { gtag: () => { throw new Error("blocked"); }, fbq: undefined });
    await expect(submitQuoteRequest(quote)).resolves.toEqual({ quote_number: "Q-1" });
  });
});

it("reports phone and text taps, and ignores other links", () => {
  trackContactTaps();
  document.body.innerHTML = `<a href="tel:+12087486242"><span id="t">Call</span></a><a id="s" href="sms:+1">Text</a><a id="o" href="#x">Other</a>`;
  for (const id of ["t", "s", "o"]) document.getElementById(id)!.click();
  expect(gtag.mock.calls.map((c) => c[1])).toEqual(["phone_tap", "text_tap"]);
});
