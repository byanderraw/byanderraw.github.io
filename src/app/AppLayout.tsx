import { NavLink, Outlet, Link } from 'react-router-dom';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm transition-colors ${
    isActive ? 'text-zinc-100 font-medium' : 'text-zinc-400 hover:text-zinc-100'
  }`;

export default function AppLayout() {
  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-6 text-zinc-100">
      <header className="flex items-center justify-between border-b border-zinc-800/80 py-6">
        <Link to="/" className="text-base font-bold tracking-tight text-zinc-100">
          byanderraw
        </Link>
        <nav className="flex items-center gap-5" aria-label="Primary navigation">
          <NavLink to="/work" className={navLinkClass}>
            Work
          </NavLink>
          <NavLink to="/lab" className={navLinkClass}>
            Lab
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>
      </header>

      <main className="flex-1 py-16">
        <Outlet />
      </main>

      <footer className="flex items-center justify-between border-t border-zinc-800/80 py-6 text-sm text-zinc-400">
        <span>© {new Date().getFullYear()} byanderraw</span>
        <Link to="/links" className="transition-colors hover:text-zinc-100">
          Links hub ↗
        </Link>
      </footer>
    </div>
  );
}