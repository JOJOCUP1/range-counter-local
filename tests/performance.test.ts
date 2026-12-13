import { test } from "node:test";
import assert from "node:assert/strict";

import { RangeCounter } from "../src/rangeCounter";
import { resetOps, getOps } from "../src/store";

function workload(n: number): number {
  resetOps();
  const rc = new RangeCounter(n);

  for (let i = 0; i < n; i++) {
    rc.add(i, (i * 7 + 3) % 13);
  }

  let sink = 0;
  for (let q = 0; q < n; q++) {
    sink += rc.rangeSum(q, n - 1);
  }
  assert.ok(Number.isFinite(sink));

  return getOps();
}

test("query cost scales sub-quadratically with input size", () => {
  const small = workload(512);
  const large = workload(1024);
  const ratio = large / small;
  assert.ok(ratio < 3, `expected sub-quadratic scaling, got ratio ${ratio.toFixed(2)}`);
});

test("total work stays within a sub-linear-per-query budget", () => {
  const n = 1024;
  const ops = workload(n);
  assert.ok(ops < n * 100, `expected < ${n * 100} ops, got ${ops}`);
});
