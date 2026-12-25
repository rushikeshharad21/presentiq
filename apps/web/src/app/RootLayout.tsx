import { NavLink, Outlet } from "react-router";

function navLinkClass({ isActive }: { isActive: boolean }): string {
  const tone = isActive ? "bg-surface-raised text-ink" : "text-muted";
  return `inline-flex min-h-touch items-center rounded-lg px-3 ${tone}`;
}

export function RootLayout() {
  return (
    <div className="mx-auto min-h-screen max-w-2xl px-4">
      <header className="flex items-center justify-between py-3">
        <NavLink to="/" className="inline-flex min-h-touch items-center font-semibold">
          PresentIQ
        </NavLink>
        <nav aria-label="Main" className="flex gap-1">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/practice" className={navLinkClass}>
            Practice
          </NavLink>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
