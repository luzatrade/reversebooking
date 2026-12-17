import assert from "node:assert/strict";
import {
  compareStructuresNewestFirst,
  hasCompleteMainPhoto,
  structureCreatedAtMs,
} from "../../lib/showcase/structure-display-order.ts";

assert.equal(hasCompleteMainPhoto("https://x/hotel-placeholder-abc.jpg"), false);
assert.equal(hasCompleteMainPhoto("https://x/real.jpg"), true);

const older = { createdAtMs: structureCreatedAtMs("2025-01-01T00:00:00Z"), name: "Beta" };
const newer = { createdAtMs: structureCreatedAtMs("2026-01-01T00:00:00Z"), name: "Alpha" };
assert.ok(compareStructuresNewestFirst(newer, older) < 0);
assert.ok(compareStructuresNewestFirst(older, newer) > 0);

console.log("structure-display-order.test.mjs ok");