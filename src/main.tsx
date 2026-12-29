import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { captureLeadSource, trackContactTaps } from "./lib/leadTracking";

captureLeadSource();
trackContactTaps();

createRoot(document.getElementById("root")!).render(<App />);
