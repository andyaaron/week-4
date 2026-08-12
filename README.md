# Week 4 Demos — Immutability and Referential Equality

TypeScript + Vite + React demo harness for Session 4 (the keystone) of
*JavaScript for React Developers*. Hospital-domain examples throughout —
values are illustrative, not clinical guidance. Includes @tanstack/react-query
for the live structural-sharing demo.

## Run it

```bash
npm install
npm run dev        # local dev server
npm run typecheck  # tsc --noEmit
npm run build      # typecheck + production build
```

**StackBlitz:** push to GitHub and open
`https://stackblitz.com/github/<user>/<repo>/tree/main/week-4-demos`.
Students click **Fork** for their own copy.

## Layout

```
src/
  App.tsx                       ← the harness (RunButton / MountToggle)
  main.tsx                      ← StrictMode DELIBERATELY OFF — see comment
  demos/
    MedList.tsx                 ← 1.1 the silent mutation, broken vs fixed LIVE
    part1-mutations.ts          ← 1.2 mutation catalog (the sort trap)
    part2-patterns.ts           ← 2.1–2.6 the six-pattern cookbook
    VitalsPanel.tsx             ← 3.1/3.2 the infinite effect loop, broken vs fixed
    StabilizerDemo.tsx          ← 3.3 React.memo + useCallback render counters
    QueryDemo.tsx               ← 3.4 TanStack Query structural sharing, live
  exercise/
    MedBoard.tsx                ← STUDENT STARTER (3 planted bugs)
    solutions/MedBoardFixed.tsx
```

## Session-day notes

- **MedList is the opener:** click "Add atorvastatin" on the broken list —
  nothing. Then "Log state" — the med IS in the array. State and screen
  silently diverged. Let that land before explaining.
- **VitalsPanel loops forever by design** (~2.5 fetches/sec; the fake API
  resolves fresh objects after 400ms so it's watchable, not a freeze).
  Unmount to stop. Same for the exercise's Bug 3.
- **StabilizerDemo:** click "Re-render parent" repeatedly — the inline-handler
  row's render count climbs, the useCallback row's doesn't. memo compares
  props with Object.is; that's the whole story.
- **QueryDemo:** click Refetch — the network returned brand-new objects
  (JSON.parse), but Object.is(previousData, data) stays true. Structural
  sharing = pattern 2.5, industrialized.
- **TypeScript note:** Bug 1's mutation compiles clean (see the `!` comment in
  the starter) — mutation bugs are INVISIBLE to types. Useful contrast with
  Weeks 2–3 where TS caught the demos.
- **StrictMode is off** for clean output; its double-invoke exists precisely
  to surface mutation bugs — worth a 2-minute full-circle aside.
