import { SiteShell } from "./site-shell";

export default function NotFound() {
  return (
    <SiteShell>
      <main id="main-content" tabIndex={-1} className="section">
        <h1>Page not found</h1>
        <a className="button gold" href="/installations">Explore installations</a>
      </main>
    </SiteShell>
  );
}
