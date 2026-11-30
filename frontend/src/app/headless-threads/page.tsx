"use client";
// ADDED: the page never shows where <App> goes or which provider wraps it. Mounted under a <CopilotKit>
// provider like the quickstart's, pointed at the doc's server.ts runtime (src/app/api/copilotkit-headless-threads).
import { CopilotKit } from "@copilotkit/react-core/v2";
import { App } from "./App";

export default function HeadlessThreadsPage() {
  // CHANGED: agent "default" (the doc's server.ts registers `default`, and useThreads asks for "default")
  return (
    <CopilotKit runtimeUrl="/api/copilotkit-headless-threads" agent="default">
      <App />
    </CopilotKit>
  );
}
