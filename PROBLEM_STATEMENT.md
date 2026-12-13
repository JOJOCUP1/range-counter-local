# Range-sum queries are too slow on large inputs

## Summary
`RangeCounter` (in `src/rangeCounter.ts`) supports point updates (`add`) and
inclusive range-sum queries (`rangeSum`). On large inputs with many wide-range
queries it becomes unacceptably slow: each query re-scans every element in the
range, so a workload of n updates plus n wide queries costs on the order of n^2.

## Steps to reproduce
Build a counter of size n, apply n updates, then issue n queries that each span a
large portion of the range. Total work grows quadratically as n increases.

## Expected
Query cost should be sub-linear in the size of the range. Doubling n should grow
total work roughly linearly (times a logarithmic factor), not quadratically.

## Task
Optimize `RangeCounter` so both `add` and `rangeSum` run in sub-linear time per
call. Keep the public API unchanged (`add`, `rangeSum`, constructor) and keep all
persistent numeric state in the provided `CountingStore` (scalar locals are fine;
additional unbounded numeric arrays are not). Correctness must be preserved.

## How work is measured
`CountingStore.read` and `CountingStore.write` increment a global counter exposed
through `getOps()` and `resetOps()`. The performance tests use this deterministic
count, not wall-clock time, so results are reproducible across machines.
