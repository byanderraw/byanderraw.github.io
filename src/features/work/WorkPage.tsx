import { Link } from 'react-router-dom';

const PROJECTS = [
  {
    slug: 'cero-absoluto',
    title: 'Cero Absoluto: Latencia de la Certeza',
    summary: 'Visualización meteorológica 3D de la Sabana de Bogotá.',
    stack: ['Three.js', 'JavaScript'],
  },
];

export default function WorkPage() {
  return (
    <section className="page-section">
      <h1 className="page-title">Work</h1>
      <p className="page-lead">Proyectos seleccionados de frontend creativo y tecnología visual.</p>
      <div className="card-grid">
        {PROJECTS.map((project) => (
          <Link key={project.slug} to={`/work/${project.slug}`} className="card">
            <h2>{project.title}</h2>
            <p>{project.summary}</p>
            <div className="tag-row">
              {project.stack.map((item) => (
                <span key={item} className="tag">{item}</span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}