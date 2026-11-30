// The page's "Dark mode" script, verbatim. CHANGED: in this route's layout, not the app's root layout (the
// app's root layout belongs to the quickstart); React hoists the <head> element to the document head.
const colorSchemeScript = `(() => {
  const media = matchMedia("(prefers-color-scheme: dark)");
  const apply = () => document.documentElement.classList.toggle("dark", media.matches);
  apply();
  media.addEventListener("change", apply);
})();`;

// ADDED: layout component around the snippet
export default function ThemingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <head>
        <script dangerouslySetInnerHTML={{ __html: colorSchemeScript }} />
      </head>
      {children}
    </>
  );
}
