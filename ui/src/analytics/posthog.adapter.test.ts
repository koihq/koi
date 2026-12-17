import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const posthog = vi.hoisted(() => ({
  __loaded: false,
  init: vi.fn(),
  identify: vi.fn(),
  opt_out_capturing: vi.fn(),
  opt_in_capturing: vi.fn(),
  reset: vi.fn(),
}));

vi.mock("posthog-js", () => ({ default: posthog }));

import { createAnalytics } from "@/analytics/analyticsProvider";
import { noopAnalytics } from "@/analytics/noop.adapter";

const config = {
  key: "phc_test",
  apiHost: "/ingest",
  uiHost: "https://eu.posthog.com",
  excludedEmails: ["Team@Example.com"],
};

const settle = () => new Promise((resolve) => setTimeout(resolve, 0));

describe("createAnalytics", () => {
  beforeEach(() => {
    vi.stubGlobal("document", { cookie: "" });
    vi.stubGlobal("window", { location: { hostname: "app.getkoi.co", protocol: "https:" } });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("sends nothing without a configuration", () => {
    expect(createAnalytics(null)).toBe(noopAnalytics);
  });

  it("waits for consent before capturing and recording", async () => {
    createAnalytics(config).start();
    await settle();

    expect(posthog.init).toHaveBeenCalledWith(
      "phc_test",
      expect.objectContaining({
        api_host: "/ingest",
        opt_out_capturing_by_default: true,
        cookieless_mode: "on_reject",
        session_recording: { maskAllInputs: true, maskTextSelector: "[data-ph-mask]" },
      }),
    );

    // Recording is on for every page; the opt-out above holds it until the visitor accepts.
    const { before_send, disable_session_recording } = posthog.init.mock.calls[0][1];
    expect(disable_session_recording).toBeUndefined();
    expect(before_send({ event: "$pageview" })).toEqual({ event: "$pageview" });
  });

  it("drops every event from the team's own browsers instead of identifying them", async () => {
    const analytics = createAnalytics(config);

    analytics.identify({ id: "team", email: "team@example.com" });
    analytics.identify({ id: "customer", email: "customer@example.com" });
    await settle();

    // An opt-out would still send cookieless events.
    expect(posthog.opt_out_capturing).not.toHaveBeenCalled();
    expect(document.cookie).toContain("koi_internal=1");
    expect(document.cookie).toContain("Domain=.getkoi.co");
    expect(posthog.identify).toHaveBeenCalledExactlyOnceWith("customer", {
      email: "customer@example.com",
    });

    const { before_send } = posthog.init.mock.calls[0][1];
    expect(before_send({ event: "$pageview" })).toBeNull();
    expect(before_send({ event: "$snapshot" })).toBeNull();
  });

  it("shares the visitor's choice with the landing and opts in", async () => {
    createAnalytics(config).setConsent("granted");
    await settle();

    expect(document.cookie).toContain("koi_consent=granted");
    expect(document.cookie).toContain("Domain=.getkoi.co");
    expect(posthog.opt_in_capturing).toHaveBeenCalledOnce();
  });
});
