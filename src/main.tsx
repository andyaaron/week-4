import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";

// ─────────────────────────────────────────────────────────────────────────────
// NOTE FOR THE INSTRUCTOR: <StrictMode> is DELIBERATELY OMITTED in this
// teaching sandbox so that console output during "predict the output" demos
// is clean (StrictMode double-invokes component bodies and effects in dev,
// which doubles every log and adds a mount/cleanup/remount cycle at startup).
//
// Real apps should keep StrictMode ON. To show the class what it does,
// re-enable it like so:
//
//   import { StrictMode } from "react";
//   createRoot(document.getElementById("root")!).render(
//     <StrictMode>
//       <App />
//     </StrictMode>
//   );
// ─────────────────────────────────────────────────────────────────────────────

createRoot(document.getElementById("root")!).render(<App />);
