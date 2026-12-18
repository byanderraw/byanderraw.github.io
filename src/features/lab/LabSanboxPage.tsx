import { Link, useParams } from 'react-router-dom';
import { LAB_EXPERIMENTS } from '../../data/labRegistry';

export default function LabSandboxPage() {
  const { slug } = useParams();
  const experiment = LAB_EXPERIMENTS.find((item) => item.slug === slug);

  if (!experiment) {
    return (
      <section className="flex flex-col items-start gap-4">
        <h1 className="text-2xl font-semibold text-zinc-100">Experiment not found</h1>
        <Link
          to="/lab"
          className="text-sm text-violet-400 transition hover:text-violet-300"
        >
          ← Back to Lab
        </Link>
      </section>
    );
  }

  const hasLinks =
    experiment.links?.live || experiment.links?.repo || experiment.links?.post;

  return (
    <article className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <Link
          to="/lab"
          className="w-fit text-sm text-zinc-400 transition hover:text-zinc-100"
        >
          ← Back to Lab
        </Link>

        <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
          <span className="text-violet-400">{experiment.category}</span>
          <span>·</span>
          <span className="capitalize">{experiment.format}</span>
          <span>·</span>
          <span>{experiment.year}</span>
        </div>

        <h1 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
          {experiment.title}
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-zinc-300">
          {experiment.summary}
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <h2 className="text-xs font-medium uppercase tracking-widest text-zinc-400">
          Tech
        </h2>
        <div className="flex flex-wrap gap-2">
          {experiment.tech.map((t) => (
            <span
              key={t}
              className="rounded-md border border-zinc-800 bg-zinc-900/60 px-3 py-1 text-xs text-zinc-300"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {hasLinks && (
        <div className="flex flex-wrap gap-3 pt-2">
          {experiment.links?.live && (
            <a
              href={experiment.links.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-lg bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-white"
            >
              Open demo ↗
            </a>
          )}
          {experiment.links?.repo && (
            <a
              href={experiment.links.repo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-lg border border-zinc-800 bg-zinc-900/60 px-5 py-2.5 text-sm font-medium text-zinc-100 transition hover:border-zinc-600 hover:bg-zinc-900"
            >
              Source code ↗
            </a>
          )}
          {experiment.links?.post && (
            <a
              href={experiment.links.post}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-lg border border-zinc-800 bg-zinc-900/60 px-5 py-2.5 text-sm font-medium text-zinc-100 transition hover:border-zinc-600 hover:bg-zinc-900"
            >
              View post ↗
            </a>
          )}
        </div>
      )}
    </article>
  );
}