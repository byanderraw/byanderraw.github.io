export default function ContactPage() {
  return (
    <section className="page-section">
      <h1 className="page-title">Contact</h1>
      <p className="page-lead">
        ¿Tienes un proyecto, colaboración o vacante? Escríbeme por cualquiera de estos canales.
      </p>
      <div className="cta-row">
        <a href="https://www.linkedin.com/in/byanderraw" target="_blank" rel="noreferrer" className="btn btn-primary">
          LinkedIn ↗
        </a>
        <a href="https://github.com/byanderraw" target="_blank" rel="noreferrer" className="btn btn-secondary">
          GitHub ↗
        </a>
        <a href="https://www.instagram.com/byanderraw" target="_blank" rel="noreferrer" className="btn btn-secondary">
          Instagram ↗
        </a>
      </div>
    </section>
  );
}