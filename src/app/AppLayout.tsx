import { NavLink, Outlet, Link } from 'react-router-dom';

export default function AppLayout() {
  return (
    <div className="portfolio-shell">
      <header className="site-header">
        <Link to="/" className="site-logo">
          byanderraw
        </Link>
        <nav className="site-nav" aria-label="Navegación principal">
          <NavLink to="/work">Work</NavLink>
          <NavLink to="/lab">Lab</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
      </header>

      <main className="site-main">
        <Outlet />
      </main>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} byanderraw</span>
        <Link to="/links">Links hub ↗</Link>
      </footer>
    </div>
  );
}