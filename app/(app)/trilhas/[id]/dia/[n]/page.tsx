import Link from "next/link";
import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { getNormCategories, getTerms } from "@/lib/data";
import { buildMatcher } from "@/lib/text/terms";
import { getDayContent, getQuizAttempts, getQuizQuestions, getTrail, getTrailDays } from "@/lib/trilhas";
import { FRASES_INICIO, pick } from "@/lib/trilhas/frases";
import { rangeLabel } from "@/lib/trilhas/plan";
import { GlossaryLayer } from "@/components/glossary-layer";
import { ReaderControls } from "@/components/reader-controls";
import { DayText, MarkChips, type ArticleMark } from "@/components/trilhas/day-text";
import { PresetBriefing, PresetCE } from "@/components/trilhas/preset-briefing";
import { articleMarks, getPreset, presetDay, shortDate } from "@/lib/trilhas/especiais";
import { ReadingProgress } from "@/components/trilhas/reading-progress";
import { Bar, CompleteDay } from "@/components/trilhas/celebration";
import { Quiz } from "@/components/trilhas/quiz";
import { ReadingTracker } from "@/components/reading-tracker";

export const dynamic = "force-dynamic";
export const metadata = { title: "Leitura do dia" };

export default async function DiaPage({ params }: { params: Promise<{ id: string; n: string }> }) {
  const me = await requireUser();
  const p = await params;
  const id = Number(p.id);
  const n = Number(p.n);
  const trail = Number.isInteger(id) ? await getTrail(me.id, id) : null;
  if (!trail || !Number.isInteger(n)) notFound();
  const days = await getTrailDays(trail.id);
  const day = days.find((d) => d.day_no === n);
  if (!day) notFound();
  const prev = days.find((d) => d.day_no === n - 1);
  const next = days.find((d) => d.day_no === n + 1);
  const pct = trail.total_days ? (trail.done_days / trail.total_days) * 100 : 0;
  const review = day.kind === "revisao";
  const quiz = day.kind === "questionario";
  const special = review || quiz;
  const preset = getPreset(trail.preset);
  const pday = presetDay(preset, day.day_no);
  const marksFor = (slug?: string) => (preset && slug ? articleMarks(preset, slug.toUpperCase()) : undefined);

  const [parts, terms, cats] = special
    ? [[], [], []]
    : await Promise.all([getDayContent(day), getTerms(), Promise.all([...new Set(day.segments.map((s) => s.norm_id))].map(getNormCategories))]);
  const matcher = buildMatcher(terms, cats.flat().map((c) => c.id));
  const reviewed = review ? days.filter((d) => day.review_of.includes(d.day_no)) : [];
  const questions = quiz ? (await getQuizQuestions(day, days)).map(({ answer: _a, ...rest }) => rest) : [];
  const attempts = quiz ? await getQuizAttempts(me.id, day.id) : [];
  // revisão de trilha especial: lista os artigos marcados (destaque/edital) dos dias revisados
  const reviewMarks: { dayNo: number; items: { slug: string; norm: string; label: string; anchor: string; marks: ArticleMark[] }[] }[] = [];
  if (review && preset) {
    for (const d of reviewed.filter((x) => x.kind === "leitura")) {
      const items = [];
      for (const { segment, nodes } of await getDayContent(d)) {
        const m = marksFor(segment.slug);
        for (const nd of nodes) {
          if (nd.kind !== "artigo" || !nd.article_key || !m?.has(nd.article_key)) continue;
          items.push({ slug: segment.slug ?? "", norm: segment.norm_title ?? "", label: nd.label ?? `Art. ${nd.article_key}`, anchor: nd.anchor, marks: m.get(nd.article_key)! });
        }
      }
      if (items.length) reviewMarks.push({ dayNo: d.day_no, items });
    }
  }
  const best = attempts.length ? attempts.reduce((a, b) => (b.score / b.total > a.score / a.total ? b : a)) : null;

  return (
    <div className="mx-auto max-w-[900px] px-4 sm:px-6 py-6 sm:py-10">
      {!special && <GlossaryLayer />}
      {!special && <ReadingProgress targetId="lei" />}

      <nav className="flex items-center justify-between gap-3 text-sm">
        <Link href={`/trilhas/${trail.id}`} className="text-muted hover:text-ink truncate">
          ← {trail.title}
        </Link>
        <span className="shrink-0 text-xs text-muted tabular-nums">
          {trail.done_days}/{trail.total_days} dias
        </span>
      </nav>
      <Bar pct={pct} className="mt-2 !h-1.5" />

      <header className="mt-6">
        <p className="text-sm font-medium text-accent">
          Dia {day.day_no} de {trail.total_days}
          {day.target_date ? ` · ${shortDate(day.target_date)}` : ""} · ≈ {day.est_minutes} min{!special && ` · ${day.articles} ${day.articles === 1 ? "artigo" : "artigos"}`}
        </p>
        <h1 className="mt-1 text-2xl sm:text-[2rem] font-semibold tracking-tight leading-tight">
          {day.title ?? (review ? "Dia de revisão" : quiz ? "Questionário da semana" : day.segments.map((s) => `${s.norm_title} · ${rangeLabel(s)}`).join(" + "))}
        </h1>
        {day.title && !special && <p className="mt-2 text-sm text-muted">{day.segments.map((s) => `${s.norm_title} · ${rangeLabel(s)}`).join(" + ")}</p>}
        {quiz && (
          <p className="mt-2 text-ink-2">
            {questions.length} questões sobre os dias {day.review_of[0]} a {day.review_of[day.review_of.length - 1]}, tiradas do texto oficial que você leu.
          </p>
        )}
        {!quiz && !day.completed_at && !pday && <p className="mt-2 text-ink-2">{pick(FRASES_INICIO, day.day_no + trail.id)}</p>}
      </header>

      {pday && <PresetBriefing day={pday} open={!special || review} />}

      {quiz ? (
        <section className="mt-8">
          <Quiz trailId={trail.id} dayNo={day.day_no} questions={questions} best={best ? { score: best.score, total: best.total } : null} />
        </section>
      ) : review ? (
        <section id="lei" className="mt-8 space-y-4">
          <p className="text-ink-2 leading-relaxed max-w-[70ch]">
            Hoje o objetivo é fixar. Releia com calma os pontos que você marcou, os prazos em negrito e os artigos que geraram dúvida nos últimos dias. Abra
            cada trecho abaixo e passe os olhos pelo texto; se quiser, use as <Link href="/notas" className="text-accent underline underline-offset-2">suas notas</Link> como roteiro.
          </p>
          <ul className="space-y-2">
            {reviewed.map((d) => (
              <li key={d.id}>
                <Link href={`/trilhas/${trail.id}/dia/${d.day_no}`} className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 hover:border-accent/40 hover:shadow-[var(--shadow)] transition">
                  <span className={`size-9 shrink-0 rounded-full grid place-items-center text-sm font-bold ${d.completed_at ? "bg-ok text-white" : "bg-surface-2 text-ink-2"}`}>
                    {d.completed_at ? "✓" : d.day_no}
                  </span>
                  <span className="min-w-0 text-sm">
                    <span className="block text-xs text-muted">Dia {d.day_no}</span>
                    {d.segments.map((s, i) => (
                      <span key={i} className="block">
                        <strong className="font-medium">{s.norm_title}</strong> · {rangeLabel(s)}
                      </span>
                    ))}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          {reviewMarks.length > 0 && (
            <div className="pt-4">
              <h2 className="font-semibold">Artigos para reler</h2>
              <p className="mt-1 text-xs text-muted">Os destaques do seu material e os dispositivos citados no edital que apareceram nos dias revisados.</p>
              <div className="mt-3 space-y-4">
                {reviewMarks.map((g) => (
                  <div key={g.dayNo}>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">Dia {g.dayNo}</p>
                    <ul className="mt-1.5 flex flex-wrap gap-1.5">
                      {g.items.map((it, i) => (
                        <li key={i}>
                          <Link href={`/lei/${it.slug}#${it.anchor}`} className="inline-flex items-center rounded-full border border-line bg-surface px-3 py-1 text-xs hover:border-accent/50">
                            {it.norm} · {it.label}
                            <MarkChips marks={it.marks.filter((m) => m === "edital")} />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      ) : (
        <>
          <div className="sticky top-16 z-20 -mx-4 sm:mx-0 mt-6 bg-bg/90 backdrop-blur-md border-b border-line px-4 sm:px-0">
            <div className="flex items-center gap-2 py-2 min-w-0">
              <span className="text-xs text-muted truncate">Toque num rótulo para abrir o dispositivo na lei completa (marca-texto e notas).</span>
              <ReaderControls />
            </div>
          </div>
          <article id="lei" className="lei mt-6 max-w-[72ch]">
            {parts.map(({ segment, nodes }, i) => (
              <section key={i} id={`seg-${i}`} className={i > 0 ? "mt-12" : ""}>
                <ReadingTracker normId={segment.norm_id} scopeId={`seg-${i}`} trackTime={i === 0} />
                {parts.length > 1 && (
                  <p className="font-sans text-xs font-semibold uppercase tracking-wider text-accent mb-2">
                    {segment.norm_title} · {rangeLabel(segment)}
                  </p>
                )}
                {nodes.length ? (
                  <DayText nodes={nodes} matcher={matcher} slug={segment.slug ?? ""} marks={marksFor(segment.slug)} />
                ) : (
                  <p className="font-sans text-sm text-muted">
                    Este trecho não foi encontrado no texto atual da norma (a lei pode ter sido alterada).{" "}
                    <Link href={`/lei/${segment.slug}`} className="text-accent underline">Abrir a norma</Link>
                  </p>
                )}
              </section>
            ))}
          </article>
          {pday && <PresetCE day={pday} />}
        </>
      )}

      <div className="mt-14 rounded-3xl border border-line bg-surface p-6 sm:p-8 text-center">
        {!(quiz && questions.length) && <p className="text-sm text-muted mb-4">{day.completed_at ? "Você já concluiu este dia." : "Terminou? Registre e veja seu progresso."}</p>}
        {quiz && questions.length ? (
          <p className="text-sm text-ink-2">{day.completed_at ? "Questionário concluído ✓" : "O dia é concluído quando você envia as respostas."}</p>
        ) : (
          <CompleteDay trailId={trail.id} dayNo={day.day_no} done={!!day.completed_at} kind={day.kind} />
        )}
        <div className="mt-6 flex justify-between text-sm">
          {prev ? (
            <Link href={`/trilhas/${trail.id}/dia/${prev.day_no}`} className="text-muted hover:text-ink">
              ← Dia {prev.day_no}
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link href={`/trilhas/${trail.id}/dia/${next.day_no}`} className="text-muted hover:text-ink">
              Dia {next.day_no} →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
