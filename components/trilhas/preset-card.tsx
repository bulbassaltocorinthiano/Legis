import Link from "next/link";
import { daysUntil, PRESETS, shortDate } from "@/lib/trilhas/especiais";
import { dayKey } from "@/lib/trilhas/plan";
import { startPresetTrailAction } from "@/app/(app)/trilhas/actions";

/** Cartões das trilhas especiais (roteiros prontos para uma prova). */
export function PresetCards({ started }: { started: Map<string, number> }) {
  const today = dayKey(new Date());
  const list = PRESETS.filter((p) => p.examDate >= today || started.has(p.slug));
  if (!list.length) return null;
  return (
    <section className="mt-8 space-y-3">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-muted">Trilhas especiais</h2>
      {list.map((p) => {
        const left = daysUntil(p.examDate, today);
        const id = started.get(p.slug);
        const reading = p.days.filter((d) => d.kind === "leitura").length;
        return (
          <article key={p.slug} className="rounded-3xl border border-[color-mix(in_srgb,var(--gold)_55%,transparent)] bg-[var(--prazo-bg)]/40 p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0 max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--warn)]">
                  {left > 0 ? `Faltam ${left} ${left === 1 ? "dia" : "dias"} para a prova` : left === 0 ? "A prova é hoje. Boa prova!" : "Prova realizada"}
                </p>
                <h3 className="mt-1 text-xl font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-1 text-sm text-ink-2">{p.subtitle}</p>
                <p className="mt-3 text-sm text-ink-2 leading-relaxed">{p.intro}</p>
                <p className="mt-3 text-xs text-muted">
                  {p.days.length} dias ({reading} de leitura, {p.days.length - reading} de questionário e revisão) · de {shortDate(p.days[0].date)} a {shortDate(p.days[p.days.length - 1].date)} · {p.examLabel}
                </p>
              </div>
              {id ? (
                <Link href={`/trilhas/${id}`} className="shrink-0 h-11 px-5 rounded-xl bg-accent text-accent-ink font-medium grid place-items-center hover:brightness-110 transition">
                  Abrir minha trilha →
                </Link>
              ) : (
                <form action={startPresetTrailAction} className="shrink-0">
                  <input type="hidden" name="preset" value={p.slug} />
                  <button className="h-11 px-5 rounded-xl bg-[var(--gold)] text-[#1b1a17] font-semibold hover:brightness-105 transition">Começar esta trilha</button>
                </form>
              )}
            </div>
          </article>
        );
      })}
    </section>
  );
}
