type Film = {
  name: string;
  vlt: string;
  tser: string;
  ir: string;
  uv: string;
};

export default function FilmComparisonTable({
  films,
  caption,
}: {
  films: Film[];
  caption: string;
}) {
  const columns: { key: keyof Film; label: string }[] = [
    { key: "vlt", label: "VLT" },
    { key: "tser", label: "TSER" },
    { key: "ir", label: "IR Rejection" },
    { key: "uv", label: "UV Rejection" },
  ];

  return (
    <div className="reveal-fade-up mt-8 overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.03]">
      <table className="w-full min-w-[520px] border-collapse text-left">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-white/10">
            <th
              scope="col"
              className="px-5 py-4 font-display text-xs font-bold uppercase tracking-wider text-fog sm:px-6 sm:text-sm"
            >
              Film
            </th>
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className="px-5 py-4 font-display text-xs font-bold uppercase tracking-wider text-fog sm:px-6 sm:text-sm"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-white/10">
          {films.map((film) => (
            <tr key={film.name} className="transition-colors hover:bg-white/[0.03]">
              <th
                scope="row"
                className="px-5 py-4 font-display text-base font-bold text-gradient-silver sm:px-6 sm:text-lg"
              >
                {film.name}
              </th>
              {columns.map((col) => (
                <td
                  key={col.key}
                  className="px-5 py-4 font-display text-base font-semibold text-gradient-electric sm:px-6 sm:text-lg"
                >
                  {film[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
