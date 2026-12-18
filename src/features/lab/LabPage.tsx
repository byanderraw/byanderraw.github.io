import { Link } from 'react-router-dom';

const EXPERIMENTS = [
  {
    slug: 'css-kinetic-type',
    title: 'CSS Kinetic Type',
    tech: 'CSS Animations',
  },
];

export default function LabPage() {
  return (
    <section className="page-section">
      <h1 className="page-title">Lab</h1>
      <p className="page-lead">Estudios aislados de animación, Canvas y código creativo.</p>
      <div className="card-grid">
        {EXPERIMENTS.map((exp) => (
          <Link key={exp.slug} to={`/lab/${exp.slug}`} className="card">
            <h2>{exp.title}</h2>
            <span className="tag">{exp.tech}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}