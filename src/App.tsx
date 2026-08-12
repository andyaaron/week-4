import { useState, type ReactNode } from "react";
import { runMutationCatalog } from "./demos/part1-mutations";
import { runPatternCatalog } from "./demos/part2-patterns";
import MedListDemo from "./demos/MedList";
import VitalsPanelDemo from "./demos/VitalsPanel";
import StabilizerDemo from "./demos/StabilizerDemo";
import QueryDemo from "./demos/QueryDemo";
import MedBoard from "./exercise/MedBoard";
import MedBoardFixed from "./exercise/solutions/MedBoardFixed";

type RunButtonProps = {
  label: string;
  demo: () => void;
};

// One-shot demo: runs once per click.
function RunButton({ label, demo }: RunButtonProps) {
  return (
    <button className="run" onClick={() => demo()}>
      {label}
    </button>
  );
}

type MountToggleProps = {
  label: string;
  children: ReactNode;
};

// Component demo: mount/unmount on demand so the class watches it start.
function MountToggle({ label, children }: MountToggleProps) {
  const [mounted, setMounted] = useState(false);
  return (
    <div className="mount-block">
      <button
        className={`run mount ${mounted ? "running" : ""}`}
        onClick={() => setMounted((m) => !m)}
      >
        {mounted ? `■ Unmount — ${label}` : `Mount — ${label}`}
      </button>
      {mounted && children}
    </div>
  );
}

export default function App() {
  return (
    <main>
      <header>
        <p className="eyebrow">JavaScript for React Developers · Session 4</p>
        <h1>Immutability &amp; Referential Equality</h1>
        <p className="lede">
          The keystone session. React asks ONE question to detect change:{" "}
          <em>is the reference different?</em> Today is what that contract
          demands from every line of state code. Hospital-domain examples —
          illustrative, not clinical guidance.
        </p>
      </header>

      <section>
        <h2>
          <span className="part">Part 1</span> Why mutation breaks React
        </h2>
        <MountToggle label="1.1 MedList (the silent mutation, live)">
          <MedListDemo />
        </MountToggle>
        <div className="row">
          <RunButton label="1.2 — The mutation catalog (sort trap)" demo={runMutationCatalog} />
        </div>
      </section>

      <section>
        <h2>
          <span className="part">Part 2</span> The immutable update patterns
        </h2>
        <div className="row">
          <RunButton label="2.1–2.6 — The six-pattern cookbook" demo={runPatternCatalog} />
        </div>
      </section>

      <section>
        <h2>
          <span className="part">Part 3</span> Reference stability
        </h2>
        <p className="note">
          The broken VitalsPanel fetches ~2.5×/sec <strong>forever</strong> —
          that's the point. Unmount it to stop. The fake API resolves fresh
          objects after 400ms so the loop is watchable instead of a freeze.
        </p>
        <MountToggle label="3.1/3.2 VitalsPanel (infinite effect loop)">
          <VitalsPanelDemo />
        </MountToggle>
        <MountToggle label="3.3 Reference stabilizers (memo + useCallback)">
          <StabilizerDemo />
        </MountToggle>
        <MountToggle label="3.4 TanStack Query (structural sharing, live)">
          <QueryDemo />
        </MountToggle>
      </section>

      <section className="exercise">
        <h2>
          <span className="part">Exercise</span> The Med Administration Board
        </h2>
        <p className="note">
          Students: edit <code>src/exercise/MedBoard.tsx</code>. Three bugs —
          find each, <strong>name the mechanism</strong>, fix it. Naming is half
          the credit. The solution is mounted below for the debrief only.
        </p>
        <MountToggle label="MedBoard (buggy starter — unmount to stop the loop!)">
          <MedBoard />
        </MountToggle>
        <MountToggle label="MedBoard (solution)">
          <MedBoardFixed />
        </MountToggle>
      </section>

      <footer>
        StrictMode is off in <code>src/main.tsx</code> (deliberately — see the
        comment there). Note: StrictMode's double-invoking exists precisely to
        surface the mutation bugs this session teaches — a nice full-circle
        aside for the class.
      </footer>
    </main>
  );
}
