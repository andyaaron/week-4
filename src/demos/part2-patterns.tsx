// ─── Part 2: The Immutable Update Pattern Catalog ────────────────────────────
// The six patterns that are 95% of state updates. Console walkthrough — each
// logs the before/after references so the class can SEE the new-box rule.

type AlertSettings = { flagSepsis: boolean; flagFallRisk: boolean };
type Patient = { mrn: string; painScore: number; alertSettings: AlertSettings };
type MedOrder = { id: number; name: string; status: "due" | "administered" };

export function runPatternCatalog(): void {
  console.log("── Demo 2.x: the six patterns ──");

  // 2.1 — Object: change a field
  const patient: Patient = {
    mrn: "MRN-4417",
    painScore: 5,
    alertSettings: { flagSepsis: true, flagFallRisk: false },
  };
  const p1 = { ...patient, painScore: 2 };
  console.log("2.1 change field → new box?", p1 !== patient, "· score:", p1.painScore);
  // C# anchor: patient with { PainScore = 2 }
  // ⚠ order matters: { painScore: 2, ...patient } keeps the OLD score.
  // TS bonus: the checker flags this (TS2783 "specified more than once, will
  // be overwritten") — a FOURTH demo bug caught at compile time. Suppressed:
  // @ts-expect-error — TS catches the wrong-order spread
  const wrongOrder = { painScore: 2, ...patient };
  console.log("    spread-last overwrites: painScore →", wrongOrder.painScore, "(oops — still 5!)");

  // 2.2 — Object: change a NESTED field (spread every level that changes)
  const p2 = {
    ...patient,
    alertSettings: { ...patient.alertSettings, flagFallRisk: true },
  };
  console.log("2.2 nested → outer new?", p2 !== patient, "· inner new?", p2.alertSettings !== patient.alertSettings);

  // 2.3 — Array: add
  const orders: MedOrder[] = [
    { id: 1, name: "lisinopril 10mg", status: "due" },
    { id: 2, name: "metformin 500mg", status: "due" },
  ];
  const added = [...orders, { id: 3, name: "atorvastatin 20mg", status: "due" as const }];
  const statFirst = [{ id: 0, name: "STAT epinephrine", status: "due" as const }, ...orders];
  console.log("2.3 append:", added.length, "· prepend STAT:", statFirst[0].name);

  // 2.4 — Array: remove (filter = the delete idiom, LINQ Where)
  const removed = orders.filter((o) => o.id !== 2);
  console.log("2.4 remove id 2 →", removed.map((o) => o.name));

  // 2.5 — Array: update ONE item (map + conditional spread — THE workhorse)
  const updated = orders.map((o) =>
    o.id === 1 ? { ...o, status: "administered" as const } : o
  );
  console.log("2.5 update id 1 → status:", updated[0].status);
  console.log("    unchanged row kept its reference →", updated[1] === orders[1], "(memoized children thank you)");

  // 2.6 — Immer exists (npm i immer) — a convenience over this model,
  //       not a substitute for understanding it. Learn these six first.
}
