// Rules applied on top of the blind review. Pure functions, so the self-test can check them directly.

// Share of a module's kept MCQs that may be plain recall (reviewer depth score of 2).
export const RECALL_SHARE = 0.3;

const isRecall = (r) => r.scores?.depth !== undefined && r.scores.depth <= 2;
const strength = (r) => (r.scores?.grounded ?? 0) + (r.scores?.clarity ?? 0) + (r.scores?.distractors ?? 0);

// `eligible` are the ids of module MCQs that would otherwise be written. Recall questions beyond the
// share are failed, weakest first. Returns how many were failed.
export function applyRecallQuota(results, eligible) {
  const recall = eligible.filter((id) => isRecall(results[id]));
  const others = eligible.length - recall.length;
  // recall / (recall + others) <= share
  const allowed = Math.floor((others * RECALL_SHARE) / (1 - RECALL_SHARE) + 1e-9);
  recall.sort((a, b) => strength(results[b]) - strength(results[a]) || a.localeCompare(b));
  const over = recall.slice(allowed);
  for (const id of over) {
    results[id].pass = false;
    results[id].overQuota = true;
    results[id].reasons = [`recall quota: at most ${Math.round(RECALL_SHARE * 100)}% of a module's MCQs may be plain recall`];
  }
  return over.length;
}

// The reviewer names the stronger item in `duplicateOf` on the weaker one. If both name each other,
// one of the two is kept.
export function duplicateTarget(id, reviews) {
  const target = reviews.get(id)?.duplicateOf;
  if (!target || target === id) return null;
  if (reviews.get(target)?.duplicateOf === id && id < target) return null;
  return target;
}

// A failure is "repairable" when rewriting from the PDF could save it. Module MCQs that were only
// rejected for quality (trivia, weak options), duplicates and over-quota recall are simply dropped.
const FIXABLE = /reviewer chose|more than one defensible|not in the PDF|factual error|^grounded|^not reviewed/;

export function isRepairable(id, result, failedChecks) {
  if (result.overQuota || result.duplicateOf) return false;
  if (failedChecks.has(id)) return true;
  if (result.pass) return false;
  if (result.section !== "mcq") return true; // briefs and case studies are few and worth repairing
  return (result.reasons ?? []).some((x) => FIXABLE.test(x));
}

// A module may only be written after a second review round, unless nothing was worth repairing.
export function repairPending(score, failedChecks) {
  if ((score.rounds ?? []).length >= 2) return [];
  return Object.entries(score.results).filter(([id, r]) => isRepairable(id, r, failedChecks)).map(([id]) => id);
}
