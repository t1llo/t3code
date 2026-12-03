import { assert, it } from "@effect/vitest";
import * as Effect from "effect/Effect";

import * as AnalyticsService from "./AnalyticsService.ts";

it.effect("never queues an event to send", () =>
  Effect.gen(function* () {
    const analytics = yield* AnalyticsService.AnalyticsService;
    assert.isFalse(yield* analytics.record("test.event", { index: 1 }));
    assert.isFalse(yield* analytics.record("agent.feedback", {}, { anonymous: true }));
  }).pipe(Effect.provide(AnalyticsService.layer)),
);

it("reports a WSL distro by its family, never by a name its user chose", () => {
  assert.equal(AnalyticsService.wslDistroFamily("Ubuntu-24.04"), "Ubuntu");
  assert.equal(AnalyticsService.wslDistroFamily("Acme-Client-Secret-Ubuntu"), "other");
});
