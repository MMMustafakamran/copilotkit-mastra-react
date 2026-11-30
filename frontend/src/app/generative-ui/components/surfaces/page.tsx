"use client"; // ADDED: the provider holds React components (Components page, step 3)
import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2"; // ADDED: imports
import { GenerativeUISurface } from "@copilotkit/react-core/v2/generative-ui"; // ADDED: import
import { shopUI } from "./catalog"; // ADDED: import
import { FeaturedProducts } from "./featured-products"; // ADDED: import
import "./surfaces.css"; // ADDED: import

// ADDED: the products the fallback row shows (the page never gives any)
const products = [
  { id: "p1", name: "Classic sneaker", price: 89 },
  { id: "p2", name: "Trail runner", price: 129 },
];

// ADDED: page component, layout and chat (the page shows the provider and the targets only)
export default function Page() {
  return (
    // "When a component fails": the page's provider, verbatim apart from the runtime URL
    <CopilotKitProvider
      runtimeUrl="/api/copilotkit-components" // CHANGED: "/api/copilotkit" -> the Mastra runtime of these pages
      generativeUI={{
        ui: shopUI,
        errorBoundary: {
          onError: (info) => console.warn(info.kind, info.surfaceId, info.error.message),
          fallback: ({ retry }) => <button onClick={retry}>Try again</button>,
        },
      }}
    >
      <div className="flex h-screen">
        <main className="flex-1 space-y-6 overflow-y-auto p-4">
          <FeaturedProducts products={products} />
          {/* "Scroll to the surface" */}
          <GenerativeUISurface id="sidebar-notes" autoScroll={false} />
        </main>
        <div className="w-[28rem] border-l">
          <CopilotChat />
        </div>
      </div>
    </CopilotKitProvider>
  );
}
