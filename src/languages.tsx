const LANGS: [string, number, string][] = [
  ["Java", 30, "#b07219"],
  ["Python", 25, "#3572A5"],
  ["C/C++", 15, "#f34b7d"],
  ["SQL", 12, "#e38c00"],
  ["JavaScript", 8, "#f1e05a"],
  ["HTML", 6, "#e34c26"],
  ["CSS", 4, "#563d7c"],
];

export default function Languages() {
  return (
    <div className="card mx-auto mt-8 max-w-5xl">
      <h3 className="mb-4 text-xl font-bold text-accent">Languages I Use</h3>
      <div className="mb-5 flex h-3 overflow-hidden rounded-full">
        {LANGS.map(([name, pct, color]) => (
          <span key={name} style={{ width: `${pct}%`, background: color }} />
        ))}
      </div>
      <ul className="grid gap-3 sm:grid-cols-2">
        {LANGS.map(([name, pct, color]) => (
          <li key={name} className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full" style={{ background: color }} />
            {name} <span className="text-dim">{pct}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}