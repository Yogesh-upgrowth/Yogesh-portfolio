import { createRoot, hydrateRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import App from "./App";
import "./index.css";

const container = document.getElementById("root")!;
const app = <HelmetProvider><App /></HelmetProvider>;

// Reuse prerendered content and its document metadata on the first visit.
// The development shell has only a placeholder comment.
if (container.childElementCount) hydrateRoot(container, app);
else createRoot(container).render(app);
