import { Link, useParams } from 'react-router-dom';

export default function WorkDetailPage() {
  const { slug } = useParams();

  return (
    <section className="page-section">
      <Link to="/work" className="back-link">← Volver a Work</Link>
      <h1 className="page-title">{slug}</h1>
      <p className="page-lead">
        Detalle del proyecto, retos técnicos de animación/arquitectura y enlace a demo o repositorio.
      </p>
    </section>
  );
}