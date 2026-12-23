import { afterEach, expect, test, vi } from "vitest";
import { PART, uploadFile } from "../src/lib/api.js";

afterEach(() => vi.unstubAllGlobals());
const ok = (data) => new Response(JSON.stringify({ data }), { status: 200 });

test("small files are sent in one request", async () => {
  const fetch = vi.fn(async () => ok({ _id: "1" }));
  vi.stubGlobal("fetch", fetch);
  expect(await uploadFile(new Blob(["x"]), "lesson", "a.pdf")).toEqual({ _id: "1" });
  expect(fetch).toHaveBeenCalledTimes(1);
});

test("large files go in parts, and only a failed part is repeated", async () => {
  const sent = [];
  let failed = false;
  vi.stubGlobal("fetch", async (url, { method, body }) => {
    if (method === "PUT" && url.includes("/1?") && !failed) { failed = true; throw new TypeError("network"); }
    sent.push([method, url.replace(/^.*\/api/, "").replace(/[0-9a-f-]{36}/, "ID"), body?.size]);
    return ok({ _id: "2" });
  });
  await uploadFile(new Blob([new Uint8Array(PART * 2 + 5)]), "lesson", "b.mp4");
  expect(sent).toEqual([
    ["PUT", "/files/parts/ID/0?purpose=lesson", PART],
    ["PUT", "/files/parts/ID/1?purpose=lesson", PART],
    ["PUT", "/files/parts/ID/2?purpose=lesson", 5],
    ["POST", "/files?purpose=lesson&name=b.mp4&upload=ID&parts=3", undefined],
  ]);
});
