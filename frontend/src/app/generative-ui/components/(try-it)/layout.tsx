import { Providers } from "./providers";

// CHANGED: the page's app/layout.tsx, as this route's layout (a route group, so it wraps this page only). The app's
// root layout already renders <html> and <body>, so they are left out here; the Providers wrap is the page's.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <Providers>{children}</Providers>;
}
