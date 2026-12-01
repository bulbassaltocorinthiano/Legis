"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { completeDay, createPresetTrail, createTrail, deleteTrail, findPresetTrail, submitQuiz, uncompleteDay, type Celebration } from "@/lib/trilhas";
import { PACES, type Pace } from "@/lib/trilhas/plan";

export type TrailFormState = { error?: string };

export async function createTrailAction(_: TrailFormState, form: FormData): Promise<TrailFormState> {
  const me = await requireUser();
  const minutes = Math.round(Number(form.get("minutes")));
  const pace = String(form.get("pace") ?? "normal") as Pace;
  const reviewEvery = Number(form.get("review") ?? 0);
  const weeklyQuiz = form.get("quiz") === "1";
  const normIds = String(form.get("norms") ?? "")
    .split(",")
    .map(Number)
    .filter((n) => Number.isInteger(n) && n > 0);
  const title = String(form.get("title") ?? "").trim().slice(0, 80);
  if (!Number.isFinite(minutes) || minutes < 5 || minutes > 480) return { error: "Escolha entre 5 minutos e 8 horas por dia." };
  if (!(pace in PACES)) return { error: "Ritmo inválido." };
  if (![0, 4, 6, 9].includes(reviewEvery)) return { error: "Opção de revisão inválida." };
  if (!normIds.length) return { error: "Escolha pelo menos uma norma." };
  if (normIds.length > 40) return { error: "Escolha no máximo 40 normas por trilha." };
  let id: number;
  try {
    id = await createTrail(me.id, { title: title || "Minha trilha", minutes, pace, reviewEvery, weeklyQuiz, normIds: [...new Set(normIds)] });
  } catch (e) {
    return { error: (e as Error).message };
  }
  revalidatePath("/trilhas");
  redirect(`/trilhas/${id}?nova=1`);
}

export async function completeDayAction(trailId: number, dayNo: number): Promise<Celebration | null> {
  const me = await requireUser();
  if (!Number.isInteger(trailId) || !Number.isInteger(dayNo)) return null;
  let r: Celebration | null = null;
  try {
    r = await completeDay(me.id, trailId, dayNo);
  } catch (e) {
    console.error(e);
    return null;
  }
  revalidatePath(`/trilhas/${trailId}`);
  revalidatePath("/trilhas");
  return r;
}

export async function uncompleteDayAction(trailId: number, dayNo: number) {
  const me = await requireUser();
  if (!Number.isInteger(trailId) || !Number.isInteger(dayNo)) return;
  await uncompleteDay(me.id, trailId, dayNo);
  revalidatePath(`/trilhas/${trailId}`);
  revalidatePath(`/trilhas/${trailId}/dia/${dayNo}`);
}

export async function deleteTrailAction(form: FormData) {
  const me = await requireUser();
  await deleteTrail(me.id, Number(form.get("id")));
  revalidatePath("/trilhas");
  redirect("/trilhas");
}

export async function submitQuizAction(trailId: number, dayNo: number, answers: number[]) {
  const me = await requireUser();
  if (!Number.isInteger(trailId) || !Number.isInteger(dayNo) || !Array.isArray(answers)) return null;
  const clean = answers.slice(0, 50).map((a) => (Number.isInteger(a) && a >= 0 && a < 10 ? a : -1));
  try {
    const r = await submitQuiz(me.id, trailId, dayNo, clean);
    revalidatePath(`/trilhas/${trailId}`);
    return r;
  } catch (e) {
    console.error(e);
    return null;
  }
}

export async function startPresetTrailAction(form: FormData) {
  const me = await requireUser();
  const slug = String(form.get("preset") ?? "");
  const existing = await findPresetTrail(me.id, slug);
  if (existing) redirect(`/trilhas/${existing.id}`);
  const id = await createPresetTrail(me.id, slug);
  revalidatePath("/trilhas");
  redirect(`/trilhas/${id}?nova=1`);
}
