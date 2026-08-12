import { useState } from "react";

// ─── Demo 1.1 — The silent mutation (nothing renders) ────────────────────────
// Broken and fixed side by side. Click "Add atorvastatin" on the broken list:
// the DATA updates (hit "Log state") but the SCREEN never does. The worst bug
// class for a clinical app — state and display silently diverged.

function MedListBroken() {
  const [meds, setMeds] = useState(["lisinopril", "metformin"]);

  const addMed = () => {
    meds.push("atorvastatin"); // mutate the array in state...
    setMeds(meds);             // ...and hand back the SAME reference
    // Object.is(old, new) → true → React bails out. No re-render. No error.
  };

  return (
    <div>
      <strong>✗ broken (mutate + same reference)</strong>
      <ul>{meds.map((m) => <li key={m}>{m}</li>)}</ul>
      <button onClick={addMed}>Add atorvastatin</button>{" "}
      <button onClick={() => console.log("broken list state is ACTUALLY:", meds)}>
        Log state
      </button>
    </div>
  );
}

function MedListFixed() {
  const [meds, setMeds] = useState(["lisinopril", "metformin"]);

  const addMed = () => {
    setMeds([...meds, "atorvastatin"]); // NEW array → new reference → re-render
  };

  return (
    <div>
      <strong>✓ fixed (construct, don't mutate)</strong>
      <ul>{meds.map((m) => <li key={m}>{m}</li>)}</ul>
      <button onClick={addMed}>Add atorvastatin</button>
    </div>
  );
}

export default function MedListDemo() {
  return (
    <div className="demo-component">
      <MedListBroken />
      <hr />
      <MedListFixed />
    </div>
  );
}
