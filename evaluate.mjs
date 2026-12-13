import { spawnSync } from "node:child_process";

function run(script) {
  const result = spawnSync("npm", ["run", "--silent", script], {
    stdio: "inherit",
    shell: process.platform === "win32",
  });
  return result.status === 0;
}

const failToPass = run("test:fail-to-pass");
const passToPass = run("test:pass-to-pass");
const reward = failToPass && passToPass ? 1.0 : 0.0;

console.log(JSON.stringify({
  reward,
  fail_to_pass: failToPass ? "passed" : "failed",
  pass_to_pass: passToPass ? "passed" : "failed",
}));

process.exit(reward === 1.0 ? 0 : 1);
