import { useMemo, useState } from 'react';
import type { LinkEntry } from '../data/links';

interface LinkExplorerProps {
  links: LinkEntry[];
}

export default function LinkExplorer({ links }: LinkExplorerProps) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return links;
    return links.filter(
      (link) =>
        link.title.toLowerCase().includes(q) ||
        link.slug.toLowerCase().includes(q) ||
        (link.description?.toLowerCase().includes(q) ?? false),
    );
  }, [links, query]);

  return (
    <div className="w-full max-w-xl mx-auto">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search links…"
        aria-label="Search links"
        autoFocus
        className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-2.5 text-slate-100 placeholder-slate-500 outline-none focus:border-accent focus:ring-1 focus:ring-accent"
      />

      <ul className="mt-6 divide-y divide-slate-800">
        {filtered.map((link) => (
          <li key={link.slug} className="flex items-center justify-between gap-4 py-3">
            <div className="min-w-0">
              <p className="truncate font-medium text-slate-100">{link.title}</p>
              <p className="truncate text-sm text-slate-400">
                <span className="font-mono text-accent">/{link.slug}</span>
                {link.description ? ` — ${link.description}` : ''}
              </p>
            </div>
            <a
              href={`/${link.slug}`}
              className="shrink-0 rounded-md bg-accent px-3 py-1.5 text-sm font-medium text-slate-950 transition hover:opacity-90"
            >
              Go
            </a>
          </li>
        ))}

        {filtered.length === 0 && (
          <li className="py-6 text-center text-sm text-slate-500">
            No links match "{query}".
          </li>
        )}
      </ul>
    </div>
  );
}
