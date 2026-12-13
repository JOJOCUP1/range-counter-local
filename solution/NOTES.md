# Reference solution notes

## Root cause
`rangeSum` answered each query by iterating over every element in `[lo, hi]` and
summing it, so a single query touched O(range) stored cells. Under a workload of
n updates and n wide queries, total work was O(n^2).

## Fix
Replace the flat array with a Fenwick tree (binary indexed tree) kept in the same
`CountingStore`. `add` walks up the tree updating O(log n) cells; `rangeSum`
computes `prefix(hi) - prefix(lo - 1)`, where each prefix walks down the tree
reading O(log n) cells. Both operations become logarithmic, so the whole workload
drops from O(n^2) to O(n log n) while the public API and results stay identical.

## Verification
The correctness tests (matching a brute-force reference, edge cases, input
validation) pass before and after. The performance tests, a sub-quadratic
growth-ratio check and a per-query work budget, fail on the linear-scan baseline
and pass on the Fenwick-tree solution.
