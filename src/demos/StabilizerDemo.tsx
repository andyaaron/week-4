import { memo, useCallback, useState } from "react";

// ─── Demo 3.3 — useCallback/useMemo are REFERENCE STABILIZERS ─────────────────
// Two identical React.memo children. One gets a fresh inline handler every
// render; the other gets a useCallback-stabilized one. Click "Re-render
// parent" and watch the render counts: the memo only helps where the
// reference is stable — memo compares props with Object.is.

type RowProps = { label: string; onAdminister: () => void };

let unstableRenders = 0;
let stableRenders = 0;

const OrderRowUnstable = memo(function OrderRowUnstable({ label, onAdminister }: RowProps) {
  unstableRenders++;
  return (
    <p>
      {label} — renders: <strong>{unstableRenders}</strong>{" "}
      <button onClick={onAdminister}>administer</button>
    </p>
  );
});

const OrderRowStable = memo(function OrderRowStable({ label, onAdminister }: RowProps) {
  stableRenders++;
  return (
    <p>
      {label} — renders: <strong>{stableRenders}</strong>{" "}
      <button onClick={onAdminister}>administer</button>
    </p>
  );
});

export default function StabilizerDemo() {
  const [, force] = useState(0);
  const [given, setGiven] = useState(0);

  // Fresh function object EVERY render — memo child's props check always fails:
  const administerUnstable = () => setGiven((g) => g + 1);

  // Same function reference every render (note the Week 2 functional update —
  // it's what makes the empty dependency array honest):
  const administerStable = useCallback(() => setGiven((g) => g + 1), []);

  return (
    <div className="demo-component">
      <p>
        administered: {given}{" "}
        <button onClick={() => force((n) => n + 1)}>Re-render parent</button>
      </p>
      <OrderRowUnstable label="✗ inline handler (memo never hits)" onAdminister={administerUnstable} />
      <OrderRowStable label="✓ useCallback handler (memo holds)" onAdminister={administerStable} />
      <p>
        <em>
          Anti-cargo-cult note: if these rows weren't memoized, BOTH useCallbacks
          would be pure ceremony — stabilize where identity is checked.
        </em>
      </p>
    </div>
  );
}
