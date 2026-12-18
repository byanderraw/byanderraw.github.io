const TOOLKIT = [
  {
    group: 'Frontend & Web',
    items: ['React', 'TypeScript', 'JavaScript', 'Vite', 'HTML5 / CSS3', 'Material UI'],
  },
  {
    group: 'Creative Coding & Visuals',
    items: ['TouchDesigner', 'Hydra', 'Three.js', 'Canvas API', 'canvas-sketch'],
  },
  {
    group: 'Physical & Other',
    items: ['Arduino', 'Origami / Paper Structures', 'Photography', 'Git / GitHub'],
  },
];

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-12">
      <section className="flex flex-col gap-4" aria-labelledby="about-heading">
        <p className="text-xs font-medium uppercase tracking-widest text-violet-400">
          Profile
        </p>
        <h1
          id="about-heading"
          className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl"
        >
          About
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-zinc-300">
          I am Adrian Alexander Cano (<strong className="font-medium text-zinc-100">@byanderraw</strong>),
          a Creative Technologist, Emerging Visual Artist, and Frontend Developer based in
          Bogotá, Colombia.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-zinc-400">
          After more than three years building responsive web interfaces with React and
          TypeScript, my practice expanded toward creative coding, real-time visuals, and
          physical computing—treating code and physical materials as spaces for visual
          experimentation.
        </p>
      </section>

      <section className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-6">
        <h2 className="text-xs font-medium uppercase tracking-widest text-zinc-400">
          Quick Facts
        </h2>
        <ul className="mt-4 flex flex-col gap-2.5 text-sm text-zinc-300">
          <li>
            <strong className="font-medium text-zinc-100">Location:</strong> Bogotá,
            Colombia (open to remote &amp; international collaborations)
          </li>
          <li>
            <strong className="font-medium text-zinc-100">Focus:</strong> Creative
            frontend, real-time audio-reactive visuals, and interactive prototypes
          </li>
          <li>
            <strong className="font-medium text-zinc-100">Languages:</strong> Spanish
            (Native), English (studied in Australia &amp; Malta)
          </li>
        </ul>
      </section>

      <section className="flex flex-col gap-6" aria-labelledby="toolkit-heading">
        <h2
          id="toolkit-heading"
          className="text-xs font-medium uppercase tracking-widest text-zinc-400"
        >
          Toolkit
        </h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {TOOLKIT.map((category) => (
            <article
              key={category.group}
              className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-5"
            >
              <h3 className="text-base font-medium text-zinc-100">{category.group}</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-zinc-800 bg-zinc-950/60 px-2.5 py-1 text-xs text-zinc-400"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}