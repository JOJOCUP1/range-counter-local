import { test } from "node:test";
import assert from "node:assert/strict";

import { RangeCounter } from "../src/rangeCounter";

test("matches a brute-force reference over many updates", () => {
  const size = 50;
  const rc = new RangeCounter(size);
  const reference = new Array(size).fill(0);

  for (let k = 0; k < 200; k++) {
    const i = (k * 17 + 5) % size;
    const delta = ((k * 31) % 19) - 9;
    rc.add(i, delta);
    reference[i] += delta;
  }

  for (let lo = 0; lo < size; lo++) {
    for (let hi = lo; hi < size; hi++) {
      let expected = 0;
      for (let i = lo; i <= hi; i++) expected += reference[i];
      assert.equal(rc.rangeSum(lo, hi), expected);
    }
  }
});

test("single-element and full-range queries", () => {
  const rc = new RangeCounter(5);
  rc.add(0, 3);
  rc.add(4, 7);
  rc.add(2, -2);

  assert.equal(rc.rangeSum(0, 0), 3);
  assert.equal(rc.rangeSum(4, 4), 7);
  assert.equal(rc.rangeSum(2, 2), -2);
  assert.equal(rc.rangeSum(0, 4), 8);
  assert.equal(rc.rangeSum(1, 3), -2);
});

test("rejects invalid sizes and indices", () => {
  assert.throws(() => new RangeCounter(0));
  assert.throws(() => new RangeCounter(-1));

  const rc = new RangeCounter(4);
  assert.throws(() => rc.add(4, 1));
  assert.throws(() => rc.add(-1, 1));
  assert.throws(() => rc.rangeSum(2, 1));
  assert.throws(() => rc.rangeSum(0, 4));
});
