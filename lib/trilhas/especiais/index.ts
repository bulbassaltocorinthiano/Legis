// Montagem das trilhas especiais (função pura, testável sem banco).
import type { PlanArticle, PlannedDay, Segment } from "../plan";
import { CGU_AFFC_2026 } from "./cgu-affc-2026";
import type { PresetDay, TrailPreset } from "./types";

export type { PresetCE, PresetConcept, PresetDay, PresetReading, TrailPreset } from "./types";

export const PRESETS: TrailPreset[] = [CGU_AFFC_2026];

export function getPreset(slug: string | null | undefined) {
  return PRESETS.find((p) => p.slug === slug) ?? null;
}

/** Normas (chaves do catálogo) usadas pelo roteiro, na ordem em que aparecem. */
export function presetNormKeys(preset: TrailPreset) {
  const out: string[] = [];
  for (const d of preset.days) for (const r of d.readings) if (!out.includes(r.norm)) out.push(r.norm);
  return out;
}

export interface PresetNorm {
  normId: number;
  articles: PlanArticle[];
}

export type PlannedPresetDay = PlannedDay & { title: string; date: string };

/**
 * Converte o roteiro em dias do plano. Cada leitura vira um segmento com o trecho exato
 * (do artigo "from" ao "to", inclusive). Trechos de normas sem texto ou com artigos que não
 * existem mais são pulados e listados em "missing".
 */
export function buildPresetDays(preset: TrailPreset, norms: Map<string, PresetNorm>, wpm: number) {
  const missing: string[] = [];
  const days: PlannedPresetDay[] = preset.days.map((d) => {
    const segments: Segment[] = [];
    for (const r of d.readings) {
      const n = norms.get(r.norm);
      if (!n || !n.articles.length) {
        missing.push(r.norm);
        continue;
      }
      const a = r.from ? n.articles.findIndex((x) => x.key === r.from) : 0;
      const b = r.to ? n.articles.findIndex((x) => x.key === r.to) : n.articles.length - 1;
      if (a < 0 || b < 0 || b < a) {
        missing.push(`${r.norm} ${r.from ?? ""}-${r.to ?? ""}`);
        continue;
      }
      const slice = n.articles.slice(a, b + 1);
      const first = slice[0];
      const last = slice[slice.length - 1];
      const words = slice.reduce((s, x) => s + x.words, 0);
      segments.push({
        norm_id: n.normId,
        from_key: first.key,
        to_key: last.key,
        from_ord: first.ord,
        to_ord: last.endOrd,
        from_label: first.label,
        to_label: last.label,
        articles: slice.filter((x) => x.words > 0).length,
        words,
      });
    }
    const words = segments.reduce((s, x) => s + x.words, 0);
    const articles = segments.reduce((s, x) => s + x.articles, 0);
    return {
      kind: d.kind,
      title: d.title,
      date: d.date,
      segments,
      words,
      articles,
      est_minutes: d.kind === "leitura" ? Math.max(1, Math.round(words / wpm)) : d.kind === "questionario" ? 15 : 40,
      review_of: d.reviewOf,
    };
  });
  return { days, missing };
}

/** Dia do roteiro correspondente ao número do dia da trilha (1-based). */
export function presetDay(preset: TrailPreset | null, dayNo: number): PresetDay | null {
  return preset?.days[dayNo - 1] ?? null;
}

/** Marcas por artigo para uma norma: destaque do material do usuário e/ou citado no edital. */
export function articleMarks(preset: TrailPreset | null, normKey: string) {
  const map = new Map<string, ("destaque" | "edital")[]>();
  if (!preset) return map;
  for (const k of preset.highlights[normKey] ?? []) map.set(k, ["destaque"]);
  for (const k of preset.editalArticles[normKey] ?? []) map.set(k, [...(map.get(k) ?? []), "edital"]);
  return map;
}

/** Dias que faltam até a prova (no fuso de Brasília), a partir de uma data AAAA-MM-DD. */
export function daysUntil(examDate: string, today: string) {
  const a = Date.UTC(+today.slice(0, 4), +today.slice(5, 7) - 1, +today.slice(8, 10));
  const b = Date.UTC(+examDate.slice(0, 4), +examDate.slice(5, 7) - 1, +examDate.slice(8, 10));
  return Math.round((b - a) / 86_400_000);
}

const WEEKDAYS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
/** "qua, 02/12" */
export function shortDate(iso: string) {
  const d = new Date(`${iso.slice(0, 10)}T12:00:00Z`);
  return `${WEEKDAYS[d.getUTCDay()]}, ${iso.slice(8, 10)}/${iso.slice(5, 7)}`;
}
