import { test } from "node:test";
import assert from "node:assert/strict";
import express from "express";
import { once } from "node:events";
import { sendError } from "../server/send-error.ts";

test("invalid JSON and server failures stay private and the next request succeeds", async t => {
  const app = express();
  app.use(express.json());
  app.post("/", (_req, res) => res.sendStatus(204));
  app.get("/", () => { throw new Error("synthetic database detail"); });
  app.use(sendError);
  const server = app.listen(0, "127.0.0.1");
  t.after(() => server.close());
  await once(server, "listening");
  const url = "http://127.0.0.1:" + server.address().port;
  const post = body => fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body });
  const invalid = await post("synthetic private note");
  assert.equal(invalid.status, 400);
  assert.deepEqual(await invalid.json(), { message: "Invalid request" });
  const failed = await fetch(url);
  assert.equal(failed.status, 500);
  assert.deepEqual(await failed.json(), { message: "Internal server error" });
  assert.equal((await post("{}")).status, 204);
});
