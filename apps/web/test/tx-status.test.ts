import assert from "node:assert/strict";
import { test } from "node:test";
import { txStatus } from "../lib/tx-status.ts";

const net = { horizonUrl: "https://horizon.test" };
const says = (status: number, body: unknown) => (async () => new Response(JSON.stringify(body), { status })) as unknown as typeof fetch;
const never = (async () => assert.fail("Horizon was asked")) as unknown as typeof fetch;

test("a transaction the RPC still has is not looked up elsewhere", async () => {
  assert.equal(await txStatus(net, "a", async () => "FAILED", never), "FAILED");
  assert.equal(await txStatus(net, "a", async () => "SUCCESS", never), "SUCCESS");
});

test("one the RPC has forgotten is read from Horizon", async () => {
  assert.equal(await txStatus(net, "a", async () => "NOT_FOUND", says(200, { successful: false })), "FAILED");
  assert.equal(await txStatus(net, "a", async () => "NOT_FOUND", says(200, { successful: true })), "SUCCESS");
  assert.equal(await txStatus(net, "a", () => Promise.reject(new Error("busy")), says(200, { successful: false })), "FAILED");
});

test("what nobody can tell is not taken for an answer", async () => {
  assert.equal(await txStatus(net, "a", async () => "NOT_FOUND", says(404, {})), "NOT_FOUND");
  assert.equal(await txStatus(net, "a", () => Promise.reject(new Error("busy")), says(404, {})), "unreadable");
  assert.equal(await txStatus(net, "a", async () => "NOT_FOUND", says(500, {})), "unreadable");
  assert.equal(await txStatus(net, "a", async () => "NOT_FOUND", says(200, {})), "unreadable");
  assert.equal(await txStatus({}, "a", async () => "NOT_FOUND", never), "NOT_FOUND");
});
