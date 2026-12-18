import { Link } from 'react-router-dom';
import { PROJECTS } from '../../data/projects';

export default function WorkPage() {
  return (
    <section className="flex flex-col gap-10" aria-labelledby="work-heading">
      <div className="flex flex-col gap-3">
        <p className="text-xs font-medium uppercase tracking-widest text-violet-400">
          Selected Work
        </p>
        <h1
          id="work-heading"
          className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl"
        >
          Work
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-zinc-400">
          Case studies and finished systems across creative frontend engineering,
          3D web experiences, and interactive architecture.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {PROJECTS.map((project) => (
          <Link
            key={project.slug}
            to={`/work/${project.slug}`}
            className="group flex flex-col justify-between gap-5 rounded-xl border border-zinc-800 bg-zinc-900/40 p-6 transition hover:border-zinc-700 hover:bg-zinc-900/70"
          >
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>{project.year}</span>
                <span className="rounded-full border border-zinc-700/80 px-2.5 py-0.5 capitalize text-zinc-300">
                  {project.status}
                </span>
              </div>

              <div>
                <h2 className="text-xl font-medium text-zinc-100 transition-colors group-hover:text-violet-300">
                  {project.title}
                </h2>
                <p className="mt-1 text-sm text-zinc-400">{project.role}</p>
              </div>

              <p className="text-sm leading-relaxed text-zinc-300">
                {project.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-zinc-800 bg-zinc-950/60 px-2.5 py-1 text-xs text-zinc-400"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}