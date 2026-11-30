"use client"; // ADDED: the snippet uses useState; client component
import { ThreadSidebar } from "./ThreadSidebar"; // CHANGED: App.tsx uses ThreadSidebar without importing it
import { CopilotChat } from "@copilotkit/react-core/v2";
import { useState } from "react";

function App() {
  const [activeThreadId, setActiveThreadId] = useState<string | undefined>();

  return (
    <div className="flex">
      <ThreadSidebar onSelectThread={setActiveThreadId} />
      <CopilotChat threadId={activeThreadId} />
    </div>
  );
}

export { App }; // CHANGED: export (the doc never exports App)
