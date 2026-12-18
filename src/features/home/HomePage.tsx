import { Link } from 'react-router-dom';

export default function HomePage() {
  return (
    <section className="page-section hero">
      <p className="eyebrow">Creative Frontend Developer · Creative Technologist</p>
      <h1 className="hero-title">
        Interfaces con intención, movimiento y experimentación visual.
      </h1>
      <p className="hero-subtitle">
        Portafolio y laboratorio de código creativo de Adrian Alexander Cano (@byanderraw).
      </p>
      <div className="cta-row">
        <Link to="/work" className="btn btn-primary">Ver proyectos</Link>
        <Link to="/lab" className="btn btn-secondary">Explorar Lab</Link>
      </div>
    </section>
  );
}