import { Link } from 'react-router-dom';

const CONTACT_CHANNELS = [
  {
    label: 'LinkedIn',
    handle: 'in/byanderraw',
    href: 'https://www.linkedin.com/in/byanderraw',
    description: 'Best for creative frontend roles and professional inquiries.',
  },
  {
    label: 'GitHub',
    handle: '@byanderraw',
    href: 'https://github.com/byanderraw',
    description: 'Source code, web experiments, and ongoing repositories.',
  },
  {
    label: 'Instagram',
    handle: '@byanderraw',
    href: 'https://www.instagram.com/byanderraw',
    description: 'Visual studies, behind-the-scenes prototypes, and photography.',
  },
];

export default function ContactPage() {
  return (
    <section className="flex flex-col gap-10" aria-labelledby="contact-heading">
      <div className="flex flex-col gap-3">
        <p className="text-xs font-medium uppercase tracking-widest text-violet-400">
          Get in Touch
        </p>
        <h1
          id="contact-heading"
          className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl"
        >
          Contact
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-zinc-400">
          Open to creative frontend roles, interactive web projects, and visual-tech
          collaborations. Reach out through any of these channels:
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {CONTACT_CHANNELS.map((channel) => (
          <a
            key={channel.label}
            href={channel.href}
            target="_blank"
            rel="noreferrer"
            className="group flex flex-col gap-2 rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 transition hover:border-zinc-700 hover:bg-zinc-900/70"
          >
            <h2 className="text-base font-medium text-zinc-100 transition-colors group-hover:text-violet-300">
              {channel.label} ↗
            </h2>
            <p className="text-xs font-medium text-violet-400">{channel.handle}</p>
            <p className="mt-1 text-sm leading-relaxed text-zinc-400">
              {channel.description}
            </p>
          </a>
        ))}
      </div>

      <p className="text-sm text-zinc-400">
        Looking for more links? Visit the{' '}
        <Link
          to="/links"
          className="text-zinc-200 underline underline-offset-4 transition hover:text-violet-300"
        >
          Links Hub
        </Link>
        .
      </p>
    </section>
  );
}