// CHANGED: the page's `import "@/a2ui/theme.css";` (src/app/layout.tsx), in this route's layout (the app's root
// layout belongs to the quickstart) and from this folder.
import "./theme.css";

// ADDED: layout component around the import
export default function A2UIStylingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
