import { useState, useEffect } from "react";

// ─── Hands-On Exercise: The Med Administration Board (STARTER — 3 bugs) ──────
//
// One bug per part of today's session. For each: (1) find it, (2) NAME THE
// MECHANISM, (3) fix it. Naming is half the credit.
//
// Symptoms to reproduce:
//   BUG 1 — "Mark given" never updates the row (hit it with console open).
//   BUG 2 — "Compact view" turns compact on… and Sort shows MISSING, overdue
//           alerts read undefined.
//   BUG 3 — "fetching due count..." logs ~2.5×/sec forever, nobody clicking.
//           (The fake API resolves a fresh object after 400ms — like real
//           JSON — so the loop is watchable instead of a freeze. Unmount to stop.)
//
// Answer key: src/exercise/solutions/MedBoardFixed.tsx — no peeking until all
// three mechanisms are written down.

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

export default function MedBoard() {
  const [meds, setMeds] = useState<Med[]>([
    { id: 1, name: "lisinopril 10mg", given: false },
    { id: 2, name: "metformin 500mg", given: false },
  ]);
  const [prefs, setPrefs] = useState<Prefs>({
    display: { sortBy: "time", compact: false },
    alerts: { overdue: true },
  });
  const [dueInfo, setDueInfo] = useState<DueInfo | null>(null);

  const settings = { window: "1h" };                    // BUG 3 lives here...

  useEffect(() => {
    console.log("fetching due count...");
    fetchDueCount(settings).then(setDueInfo);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settings]);                                        // ...and here

  // BUG 1 lives here
  const markGiven = (id: number) => {
    const med = meds.find((m) => m.id === id);
    med!.given = true; // (the ! silences TS — mutation bugs are INVISIBLE to types)
    setMeds(meds);
  };

  // BUG 2 lives here
  const enableCompact = () => {
    setPrefs({ display: { compact: true } });
  };

  return (
    <div className="demo-component">
      <p>Due in next hour: {dueInfo?.count ?? "…"}</p>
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
