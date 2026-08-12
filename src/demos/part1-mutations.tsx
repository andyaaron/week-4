// ─── Part 1: Why Mutation Breaks React ───────────────────────────────────────

// Demo 1.2 — The mutation catalog: know the enemy
export function runMutationCatalog(): void {
  console.log("── Demo 1.2: which array methods mutate? ──");

  const meds = ["lisinopril", "metformin", "atorvastatin"];

  // The sort trap — feels like a query (LINQ OrderBy), but:
  const before = meds;
  const sorted = meds.sort(); // reorders IN PLACE and returns the SAME reference
  console.log("meds.sort() === meds →", sorted === meds); // true — same box!
  console.log("original order destroyed:", before);

  // The modern non-mutators (ES2023):
  const meds2 = ["metformin", "lisinopril"];
  const sorted2 = meds2.toSorted();
  console.log("meds2.toSorted() === meds2 →", (sorted2 as string[]) === meds2); // false — new box ✓
  console.log("original preserved:", meds2, "· sorted copy:", sorted2);

  // The habitual fix seen everywhere: spread first, then sort the copy
  const meds3 = ["metformin", "lisinopril"];
  const sorted3 = [...meds3].sort();
  console.log("[...meds3].sort() preserves original →", meds3);

  console.log(`
  MUTATE in place (danger in state):     RETURN a new array (safe):
    push  pop  shift  unshift              map  filter  slice  concat
    splice  sort  reverse  arr[i] = x      [...arr]  toSorted  toReversed  toSpliced`);
}
