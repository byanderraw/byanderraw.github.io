import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <main>
      <h1>byanderraw — Creative Frontend Developer</h1>
      <nav>
        <Link to="/links">Ver hub de enlaces (/links)</Link>
      </nav>
    </main>
  );
}