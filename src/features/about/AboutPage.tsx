export default function AboutPage() {
  return (
    <section className="page-section">
      <h1 className="page-title">About</h1>
      <p className="page-lead">
        Más de 3 años construyendo interfaces en React y TypeScript, hoy enfocado en
        código creativo, movimiento y tecnología visual.
      </p>
      <div className="card">
        <h2>Quick Facts (For Recruiters)</h2>
        <ul className="facts-list">
          <li><strong>Stack principal:</strong> React, TypeScript, CSS, Canvas, Three.js</li>
          <li><strong>Explorando:</strong> Animaciones web, TouchDesigner, Hydra e integración con IA</li>
          <li><strong>Ubicación:</strong> Bogotá, Colombia</li>
        </ul>
      </div>
    </section>
  );
}