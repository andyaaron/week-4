import { useEffect, useMemo, useRef, useState } from "react";

// ─── Demos 3.1 + 3.2 — Every render re-creates every literal → infinite loop ─
// The fake API resolves a FRESH object each call (like real JSON parsing does)
// after 400ms, so the loop is watchable (~2.5 fetches/sec) instead of a freeze.
//
// Death spiral: render → new `options` literal → dep check sees new reference
// → effect runs → setState(new object) → re-render → new literal → ...

type VitalsReading = { heartRate: number; fetchedAt: number };

const fetchVitals = (_patientId: number, _options: { unit: string }): Promise<VitalsReading> =>
  new Promise((resolve) =>
    setTimeout(() => resolve({ heartRate: 72, fetchedAt: Date.now() }), 400)
  );

function VitalsPanelBroken({ patientId }: { patientId: number }) {
  const [vitals, setVitals] = useState<VitalsReading | null>(null);
  const fetchCount = useRef(0);

  const options = { unit: "metric" }; // NEW object EVERY render — BUG

  useEffect(() => {
    fetchCount.current++;
    console.log(`fetching vitals... (fetch #${fetchCount.current})`);
    fetchVitals(patientId, options).then(setVitals);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [patientId, options]); // ← compared with Object.is; options is always "new"

  return (
    <div>
      <strong>✗ broken — watch the console (unmount to stop!)</strong>
      <p>HR: {vitals?.heartRate ?? "…"} · fetches: {fetchCount.current}</p>
    </div>
  );
}

function VitalsPanelFixed({ patientId }: { patientId: number }) {
  const [vitals, setVitals] = useState<VitalsReading | null>(null);
  const fetchCount = useRef(0);

  // Fix A (best): the object never changes → build it INSIDE, depend on primitives.
  useEffect(() => {
    fetchCount.current++;
    console.log(`(fixed) fetching vitals... (fetch #${fetchCount.current})`);
    fetchVitals(patientId, { unit: "metric" }).then(setVitals);
  }, [patientId]);

  // Fix B would hoist:  const OPTIONS = { unit: "metric" } at module scope.
  // Fix C when it genuinely derives from changing values:
  const _example = useMemo(() => ({ unit: "metric" }), []);
  void _example;

  return (
    <div>
      <strong>✓ fixed — one fetch per patientId</strong>
      <p>HR: {vitals?.heartRate ?? "…"} · fetches: {fetchCount.current}</p>
    </div>
  );
}

export default function VitalsPanelDemo() {
  return (
    <div className="demo-component">
      <VitalsPanelBroken patientId={12} />
      <hr />
      <VitalsPanelFixed patientId={12} />
    </div>
  );
}
