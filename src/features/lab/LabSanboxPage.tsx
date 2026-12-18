import { Link, useParams } from 'react-router-dom';

export default function LabSandboxPage() {
  const { slug } = useParams();

  return (
    <section className="page-section">
      <Link to="/lab" className="back-link">← Volver a Lab</Link>
      <h1 className="page-title">Sandbox: {slug}</h1>
      <div className="sandbox-stage">
        <p>Aquí se renderizará el experimento aislado.</p>
      </div>
    </section>
  );
}