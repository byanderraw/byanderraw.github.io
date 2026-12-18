import { Link, useParams } from 'react-router-dom';
import { PROJECTS } from '../../data/projects';

export default function WorkDetailPage() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="flex flex-col items-start gap-4">
        <h1 className="text-2xl font-semibold text-zinc-100">Project not found</h1>
        <Link
          to="/work"
          className="text-sm text-violet-400 transition hover:text-violet-300"
        >
          ← Back to Work
        </Link>
      </section>
    );
  }

  return (
    <article className="flex flex-col gap-10">
      <div className="flex flex-col gap-4">
        <Link
          to="/work"
          className="w-fit text-sm text-zinc-400 transition hover:text-zinc-100"
        >
          ← Back to Work
        </Link>

        <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
          <span>{project.year}</span>
          <span>·</span>
          <span className="capitalize">{project.status}</span>
        </div>

        <h1 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
          {project.title}
        </h1>
        <p className="text-base text-violet-400">{project.role}</p>
        <p className="max-w-2xl text-lg leading-relaxed text-zinc-300">
          {project.summary}
        </p>
      </div>

      <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
        <h2 className="text-xs font-medium uppercase tracking-widest text-zinc-400">
          Outcome
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-200 sm:text-base">
          {project.outcome}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-xs font-medium uppercase tracking-widest text-zinc-400">
          Stack
        </h2>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-zinc-800 bg-zinc-900/60 px-3 py-1 text-xs text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        {project.links.live && (
          <a
            href={project.links.live}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-lg bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-white"
          >
            View live ↗
          </a>
        )}
        {project.links.repo && (
          <a
            href={project.links.repo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center rounded-lg border border-zinc-800 bg-zinc-900/60 px-5 py-2.5 text-sm font-medium text-zinc-100 transition hover:border-zinc-600 hover:bg-zinc-900"
          >
            Source code ↗
          </a>
        )}
      </div>
    </article>
  );
}