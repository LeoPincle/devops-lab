import test from "node:test";
import assert from "node:assert/strict";
import http from "node:http";

test("health endpoint returns ok", async (t) => {
  // Start the service
  const { spawn } = await import("node:child_process");
  const proc = spawn("node", ["src/index.js"], { env: { ...process.env, PORT: "3100" } });

  await new Promise((r) => setTimeout(r, 400)); // tiny boot wait

  await t.test("GET /healthz", async () => {
    const body = await new Promise((resolve, reject) => {
      http
        .get("http://localhost:3100/healthz", (res) => {
          let data = "";
          res.on("data", (d) => (data += d));
          res.on("end", () => resolve(data));
        })
        .on("error", reject);
    });
    const json = JSON.parse(body);
    assert.equal(json.ok, true);
  });

  proc.kill();
});
