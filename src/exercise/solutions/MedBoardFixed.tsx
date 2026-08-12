import { useState, useEffect } from "react";

// ─── Med Administration Board — SOLUTION (all three fixes + mechanisms) ──────
//
// BUG 1 — Mark given does nothing (Part 1: mutation + same reference)
//   med.given = true mutates an object inside state; setMeds(meds) hands back
//   the SAME array reference. Object.is → "same" → bail-out. Data updated,
//   screen didn't — silent divergence, the worst bug class for a med board.
//   Fix: pattern 2.5 — new array, new object for the changed row, untouched
//   references for every other row.
//   Debrief probe: the data was CORRECT after the click — why is that worse
//   than a crash?
//
// BUG 2 — Compact view nukes the other settings (Part 2: replace ≠ merge)
//   setPrefs({ display: { compact: true } }) REPLACES the prefs object with
//   one containing only what was typed. useState's setter is replace-only —
//   unlike class components' this.setState, nothing merges for you.
//   Fix: pattern 2.2 — spread every level between root and change.
//   Debrief probe: why did `alerts` disappear when we only touched `display`?
//
// BUG 3 — The console won't stop fetching (Part 3: fresh literal in deps)
//   `settings` is a new object literal every render; Object.is sees a new
//   reference each time → effect re-runs → setState (fresh object from the
//   API!) → render → new literal → loop.
//   Fix A (used below): the object never changes → build it inside, deps [].
//   Fix B: hoist `const SETTINGS = { window: "1h" }` to module scope.
//   Fix C: useMemo(() => ({ window: "1h" }), []).
//   Debrief probe: which fix if `window` came from a <select>? (C — or better,
//   depend on the primitive string and build the object inside the effect.)
//
// Exercise wrap: three bugs, one contract.
//   Bug 1 changed contents without the reference (React saw NOTHING).
//   Bug 2 changed the reference while destroying contents.
//   Bug 3 changed the reference WITHOUT changing contents (a change that
//   wasn't there). New box exactly when the data is new — old box when it isn't.

type Med = { id: number; name: string; given: boolean };
type Prefs = {
  display: { sortBy?: string; compact: boolean };
  alerts?: { overdue: boolean };
};
type DueInfo = { count: number };

const fetchDueCount = (settings: { window: string }): Promise<DueInfo> =>
  new Promise((resolve) =>
    setTimeout(() => resolve({ count: settings.window === "1h" ? 3 : 7 }), 400)
  );

export default function MedBoardFixed() {
  const [meds, setMeds] = useState<Med[]>([
    { id: 1, name: "lisinopril 10mg", given: false },
    { id: 2, name: "metformin 500mg", given: false },
  ]);
  const [prefs, setPrefs] = useState<Prefs>({
    display: { sortBy: "time", compact: false },
    alerts: { overdue: true },
  });
  const [dueInfo, setDueInfo] = useState<DueInfo | null>(null);

  // FIX 3 — the object never changes: build it inside, depend on nothing
  useEffect(() => {
    console.log("(fixed) fetching due count once...");
    fetchDueCount({ window: "1h" }).then(setDueInfo);
  }, []);

  // FIX 1 — pattern 2.5: map + conditional spread
  const markGiven = (id: number) => {
    setMeds((ms) => ms.map((m) => (m.id === id ? { ...m, given: true } : m)));
  };

  // FIX 2 — pattern 2.2: spread every level that changes
  const enableCompact = () => {
    setPrefs((p) => ({
      ...p,
      display: { ...p.display, compact: true },
    }));
  };

  return (
    <div className="demo-component">
      <p>
        <em>(fixed)</em> Due in next hour: {dueInfo?.count ?? "…"}
      </p>
      <p>
        Sort: {prefs.display.sortBy ?? "MISSING"} · Compact: {String(prefs.display.compact)} ·
        Overdue alerts: {String(prefs.alerts?.overdue)}
      </p>
      <ul>
        {meds.map((m) => (
          <li key={m.id}>
            {m.name} — {m.given ? "✓ given" : "due"}{" "}
            {!m.given && <button onClick={() => markGiven(m.id)}>Mark given</button>}
          </li>
        ))}
      </ul>
      <button onClick={enableCompact}>Compact view</button>
    </div>
  );
}
