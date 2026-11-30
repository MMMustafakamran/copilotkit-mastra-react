"use client";
// ADDED: the page never shows where <OrderSearch /> is mounted. It runs "inside your existing
// CopilotKitProvider" (the quickstart provider, src/app/providers.tsx), beside a sidebar so the
// CopilotKit agent can call the same tool, with a toggle to check that unmounting unregisters it.
import { useState } from "react";
import { CopilotSidebar } from "@copilotkit/react-core/v2";
import { OrderSearch } from "./OrderSearch";

export default function WebMcpPage() {
  const [mounted, setMounted] = useState(true);
  return (
    <main style={{ padding: 24 }}>
      <button data-testid="toggle" onClick={() => setMounted((m) => !m)}>
        {mounted ? "Unmount OrderSearch" : "Mount OrderSearch"}
      </button>
      {mounted && <OrderSearch />}
      <CopilotSidebar defaultOpen={true} />
    </main>
  );
}
