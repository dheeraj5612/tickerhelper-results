import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";

const { records, toCsv, toJson } = createRequire(import.meta.url)("../assets/results_export.js");
const data = JSON.parse(readFileSync(new URL("../data/stages/final_top100.json", import.meta.url)));

test("locked rows never exported", () => {
  const open = data.rows.filter((r) => !r.locked);
  assert.ok(open.length && open.length < data.rows.length);
  assert.equal(records(data.rows).length, open.length);
  assert.ok(!toCsv(data.rows).includes("Subscribers:"));
  assert.ok(!toJson(data.rows).includes("Subscribers:"));
});

test("csv quotes and neutralizes formulas", () => {
  const csv = toCsv([{ rank: 1, ticker: "=X", company_name: 'A, "B"' }]);
  assert.match(csv, /'=X/);
  assert.match(csv, /"A, ""B"""/);
});

test("pages load theme assets and export controls", () => {
  for (const page of ["index", "404", "bottleneck", "methodology", "repass"]) {
    assert.match(readFileSync(new URL(`../${page}.html`, import.meta.url), "utf8"), /assets\/theme\.js/);
  }
  const index = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  for (const kind of ["csv", "json", "print"]) assert.ok(index.includes(`data-export="${kind}"`));
});
