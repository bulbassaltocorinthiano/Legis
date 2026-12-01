import type { PresetDay } from "@/lib/trilhas/especiais";

/** Itens do edital e conceitos do dia de uma trilha especial (antes da leitura). */
export function PresetBriefing({ day, open = true }: { day: PresetDay; open?: boolean }) {
  return (
    <section className="mt-6 space-y-4">
      {day.edital.length > 0 && (
        <div className="rounded-2xl border border-line bg-surface px-4 py-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">O que o edital cobra aqui</p>
          <ul className="mt-2 space-y-1 text-sm text-ink-2">
            {day.edital.map((e, i) => (
              <li key={i} className="flex gap-2">
                <span className="text-accent" aria-hidden>
                  •
                </span>
                <span>{e}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {day.concepts.length > 0 && (
        <details open={open} className="group rounded-3xl border border-line bg-surface">
          <summary className="cursor-pointer list-none px-5 py-4 flex items-center justify-between gap-3">
            <span>
              <span className="block font-semibold">Conceitos do dia</span>
              <span className="block text-xs text-muted">
                {day.concepts.length} {day.concepts.length === 1 ? "tópico" : "tópicos"} do edital explicados a partir da lei · leia antes ou depois do texto
              </span>
            </span>
            <span className="text-muted transition group-open:rotate-180" aria-hidden>
              ▾
            </span>
          </summary>
          <div className="px-5 pb-5 space-y-5">
            {day.concepts.map((c, i) => (
              <article key={i} className="border-t border-line pt-4">
                <h3 className="font-semibold leading-snug">{c.title}</h3>
                {c.text.split(/\n\n+/).map((par, j) => (
                  <p key={j} className="mt-2 text-[0.95rem] leading-relaxed text-ink-2">
                    {par}
                  </p>
                ))}
                {c.base && <p className="mt-2 text-xs font-medium text-accent">{c.base}</p>}
              </article>
            ))}
          </div>
        </details>
      )}
    </section>
  );
}

/** Itens certo/errado no estilo Cebraspe, com gabarito escondido. */
export function PresetCE({ day }: { day: PresetDay }) {
  if (!day.ce?.length) return null;
  return (
    <section className="mt-12 rounded-3xl border border-line bg-surface p-5 sm:p-6">
      <h2 className="font-semibold">Certo ou errado?</h2>
      <p className="mt-1 text-xs text-muted">Julgue cada item como na prova e toque para conferir o gabarito.</p>
      <ol className="mt-4 space-y-3">
        {day.ce.map((it, i) => (
          <li key={i}>
            <details className="group rounded-2xl border border-line bg-bg px-4 py-3">
              <summary className="cursor-pointer list-none text-[0.95rem] leading-relaxed">
                <span className="mr-2 font-semibold text-muted tabular-nums">{i + 1}.</span>
                {it.stmt}
                <span className="ml-2 text-xs text-accent group-open:hidden">ver gabarito</span>
              </summary>
              <p className="mt-2 text-sm leading-relaxed">
                <strong className={it.ok ? "text-ok" : "text-err"}>{it.ok ? "CERTO." : "ERRADO."}</strong> <span className="text-ink-2">{it.why}</span>
              </p>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}
