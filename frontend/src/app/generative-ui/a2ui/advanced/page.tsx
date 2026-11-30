"use client";

import { CopilotChat, CopilotKit } from "@copilotkit/react-core/v2";
import { A2UIProgress } from "./a2ui-progress"; // CHANGED: "@/components/a2ui-progress" -> this route's folder
import { myCatalog } from "../../../demos/declarative-gen-ui/a2ui/catalog"; // CHANGED: the Dynamic Schema catalog, see below

export default function Page() {
  return (
    <CopilotKit
      runtimeUrl="/api/copilotkit-declarative-gen-ui" // CHANGED: "/api/copilotkit" -> the Dynamic Schema demo's runtime (the page builds on Dynamic Schema A2UI; agent "default" there)
      // CHANGED: `a2ui={{ loadingComponent: A2UIProgress }}` plus the catalog, as the page says when you also pass one:
      // `a2ui={{ catalog: myCatalog, loadingComponent: A2UIProgress }}` (that runtime pins the Dynamic Schema catalog id)
      a2ui={{ catalog: myCatalog, loadingComponent: A2UIProgress }}
    >
      <CopilotChat className="flex-1" />
    </CopilotKit>
  );
}
