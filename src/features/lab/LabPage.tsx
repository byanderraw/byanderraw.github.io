import { Link } from 'react-router-dom';
import { LAB_EXPERIMENTS } from '../../data/labRegistry';

export default function LabPage() {
  return (
    <section className="flex flex-col gap-10" aria-labelledby="lab-heading">
      <div className="flex flex-col gap-3">
        <p className="text-xs font-medium uppercase tracking-widest text-violet-400">
          Experiments &amp; Studies
        </p>
        <h1
          id="lab-heading"
          className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl"
        >
          Lab
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-zinc-400">
          Ongoing studies, creative coding prototypes, and technical breakdowns across
          TouchDesigner, JavaScript Canvas, and audio-reactive visuals.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {LAB_EXPERIMENTS.map((item) => (
          <Link
            key={item.slug}
            to={`/lab/${item.slug}`}
            className="group flex flex-col justify-between gap-4 rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 transition hover:border-zinc-700 hover:bg-zinc-900/70"
          >
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>{item.category}</span>
                <span className="capitalize">{item.format}</span>
              </div>
              <h2 className="text-base font-medium text-zinc-100 transition-colors group-hover:text-violet-300">
                {item.title}
              </h2>
              <p className="text-sm leading-relaxed text-zinc-400">
                {item.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {item.tech.map((t) => (
                <span
                  key={t}
                  className="rounded border border-zinc-800 bg-zinc-950/60 px-2 py-0.5 text-xs text-zinc-400"
                >
                  {t}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}