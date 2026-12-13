# range-counter-local

## გახსნა Windows-ზე

GitHub-ზე აირჩიე **Code → Download ZIP**. არქივი მთლიანად ამოიღე საქაღალდეში და იქიდან გახსენი პროექტი.

ორჯერ დააწკაპუნე OPEN.cmd-ზე. საჭიროა Node.js და npm. პირველ გაშვებაზე ფაილი დააყენებს საჭირო პაკეტებს. 

**დამატებით**  
გადამოწმებისას სასწავლო ამოცანის ზოგი ტესტი განზრახ შეიძლება ჩავარდეს.

## შემოწმება

გაიარა სამივე ფუნქციური ტესტი. შესრულების სიჩქარე ცალკე ამოცანაა.

---

## თავდაპირველი ინსტრუქცია

# Range-Sum Service — Coding-Agent RL Environment (Performance)

[![CI](https://github.com/JOJOCUP1/range-counter-rl-environment/actions/workflows/ci.yml/badge.svg)](https://github.com/JOJOCUP1/range-counter-rl-environment/actions/workflows/ci.yml)

A reproducible reinforcement-learning environment for evaluating an AI agent's
ability to remove a performance bottleneck. It follows the same
`fail_to_pass` / `pass_to_pass` contract used by SWE-bench-style benchmarks: the
code ships correct but slow, the agent must make it fast without breaking
behaviour, and a sparse binary reward reports success.

Performance is measured deterministically by counting data-structure operations
through `getOps()`, not wall-clock time, so the reward is identical on any machine.

## The task
`src/rangeCounter.ts` answers each range-sum query with a linear scan, so a
workload of n updates and n wide queries costs O(n^2). The full brief is in
[`PROBLEM_STATEMENT.md`](PROBLEM_STATEMENT.md); the reference fix and analysis are
in [`solution/`](solution/).

## Layout
    src/rangeCounter.ts        implementation under test (ships slow)
    src/store.ts               counted data store + op counter
    tests/correctness.test.ts  pass_to_pass suite
    tests/performance.test.ts  fail_to_pass suite (deterministic op counts)
    evaluate.mjs               reward function -> JSON on stdout
    task.yaml                  machine-readable task + evaluation contract
    solution/golden_patch.diff reference solution
    solution/NOTES.md          root-cause analysis
    Dockerfile                 pinned, reproducible runtime

## Quickstart
    npm ci

    npm run test:pass-to-pass
    npm run test:fail-to-pass        # fails on the slow baseline (expected)
    git apply solution/golden_patch.diff
    npm test                          # all green after the fix

    node evaluate.mjs                 # reward for the current implementation

Reproduce in a clean container:

    docker build -t range-counter-rl . && docker run --rm range-counter-rl

## Reward
`evaluate.mjs` returns `reward = 1.0` only when every `fail_to_pass` test passes
and every `pass_to_pass` test still passes; otherwise `0.0`.

## License
MIT

