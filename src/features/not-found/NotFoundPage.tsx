import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="page-section">
      <h1 className="page-title">404</h1>
      <p className="page-lead">Esta ruta no existe o se movió de lugar.</p>
      <Link to="/" className="btn btn-primary">Volver al inicio</Link>
    </section>
  );
}