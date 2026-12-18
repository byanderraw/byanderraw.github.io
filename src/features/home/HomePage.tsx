import { Link } from 'react-router-dom';

const FOCUS_AREAS = [
  {
    title: 'Frontend Engineering',
    description: 'React, TypeScript, UI architecture, and motion craft.',
  },
  {
    title: 'Creative Coding',
    description: 'JavaScript, Canvas API, Three.js, Hydra, and TouchDesigner.',
  },
  {
    title: 'Interactive & Visual Practice',
    description: 'Audio-reactive visuals, physical computing (Arduino), and photography.',
  },
];

export default function HomePage() {
  return (
    <div className="flex flex-col gap-16">
      <section className="flex flex-col gap-4" aria-label="Introduction">
        <p className="text-xs font-medium uppercase tracking-widest text-violet-400">
          Creative Technologist · Emerging Visual Artist · Frontend Developer
        </p>

        <div className="flex flex-col gap-1">
          <h1 className="text-4xl font-semibold tracking-tight text-zinc-50 sm:text-5xl">
            Adrian Alexander Cano
          </h1>
          <p className="text-base text-zinc-400">@byanderraw</p>
        </div>

        <p className="max-w-2xl text-lg leading-relaxed text-zinc-300">
          I build expressive web interfaces and real-time visual systems—bridging 3+ years of
          React &amp; TypeScript engineering with creative coding, generative art, and
          interactive experiments.
        </p>

        <p className="text-sm text-zinc-400">
          Based in Bogotá, Colombia · Open to creative frontend &amp; interactive web
          collaborations.
        </p>

        <div className="mt-2 flex flex-wrap gap-3">
          <Link
            to="/work"
            className="inline-flex items-center rounded-lg bg-zinc-100 px-5 py-2.5 text-sm font-medium text-zinc-950 transition hover:bg-white"
          >
            Selected Work
          </Link>
          <Link
            to="/lab"
            className="inline-flex items-center rounded-lg border border-zinc-800 bg-zinc-900/60 px-5 py-2.5 text-sm font-medium text-zinc-100 transition hover:border-zinc-600 hover:bg-zinc-900"
          >
            Explore Lab
          </Link>
        </div>
      </section>

      <section className="flex flex-col gap-6" aria-labelledby="focus-areas-heading">
        <h2
          id="focus-areas-heading"
          className="text-sm font-medium uppercase tracking-widest text-zinc-400"
        >
          Focus Areas
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {FOCUS_AREAS.map((area) => (
            <article
              key={area.title}
              className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 transition hover:border-zinc-700"
            >
              <h3 className="text-base font-medium text-zinc-100">{area.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {area.description}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}