import { test } from "node:test";
import assert from "node:assert/strict";
import { loadCatalog } from "../../catalog";
import type { PlanArticle } from "../plan";
import { articleMarks, buildPresetDays, daysUntil, PRESETS, presetNormKeys, shortDate } from "./index";
import { CGU_AFFC_2026 } from "./cgu-affc-2026";

const art = (key: string, words: number, ord: number): PlanArticle => ({ key, label: `Art. ${key}`, ord, endOrd: ord + 1, words, blockStart: false });

test("roteiros usam apenas normas do catálogo", () => {
  const keys = new Set(loadCatalog().norms.map((n) => n.key));
  for (const p of PRESETS) for (const k of presetNormKeys(p)) assert.ok(keys.has(k), `${p.slug}: ${k} não está no catálogo`);
});

test("roteiro CGU: datas em sequência, terminando antes da prova, e revisões apontando para dias de leitura", () => {
  const p = CGU_AFFC_2026;
  for (let i = 1; i < p.days.length; i++) assert.ok(p.days[i].date > p.days[i - 1].date, `dia ${i + 1} fora de ordem`);
  assert.ok(p.days[p.days.length - 1].date < p.examDate);
  p.days.forEach((d, i) => {
    if (d.kind === "leitura") assert.ok(d.readings.length > 0 && d.concepts.length > 0, `dia ${i + 1} sem leitura ou conceitos`);
    for (const r of d.reviewOf ?? []) {
      assert.ok(r < i + 1, `dia ${i + 1} revisa dia futuro ${r}`);
      assert.equal(p.days[r - 1].kind, "leitura", `dia ${i + 1} revisa dia ${r}, que não é de leitura`);
    }
  });
});

test("buildPresetDays recorta o trecho exato e lista o que falta", () => {
  const preset = {
    ...CGU_AFFC_2026,
    days: [
      { date: "2026-01-01", kind: "leitura" as const, title: "t", edital: [], concepts: [], readings: [{ norm: "A", from: "2", to: "3" }, { norm: "B" }, { norm: "C" }] },
      { date: "2026-01-02", kind: "questionario" as const, title: "q", edital: [], concepts: [], readings: [], reviewOf: [1] },
    ],
  };
  const norms = new Map([
    ["A", { normId: 1, articles: [art("1", 100, 10), art("2", 50, 20), art("2-A", 0, 30), art("3", 70, 40), art("4", 10, 50)] }],
    ["B", { normId: 2, articles: [art("1", 30, 10)] }],
  ]);
  const { days, missing } = buildPresetDays(preset, norms, 10);
  assert.deepEqual(missing, ["C"]);
  const [d1, d2] = days;
  assert.equal(d1.segments.length, 2);
  assert.equal(d1.segments[0].from_key, "2");
  assert.equal(d1.segments[0].to_key, "3");
  assert.equal(d1.segments[0].to_ord, 41);
  assert.equal(d1.segments[0].articles, 2); // o 2-A revogado não conta
  assert.equal(d1.words, 150);
  assert.equal(d1.est_minutes, 15);
  assert.equal(d2.kind, "questionario");
  assert.deepEqual(d2.review_of, [1]);
});

test("marcas, contagem regressiva e datas", () => {
  const m = articleMarks(CGU_AFFC_2026, "LEI-9784-1999");
  assert.deepEqual(m.get("18"), ["destaque", "edital"]);
  assert.deepEqual(m.get("19"), ["edital"]);
  assert.equal(daysUntil("2026-12-13", "2026-12-01"), 12);
  assert.equal(shortDate("2026-12-13"), "dom, 13/12");
});
