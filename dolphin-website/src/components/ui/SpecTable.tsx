interface SpecRow {
  name: string;
  grade: string;
  mesh: string;
  sio2: string;
  description: string;
}

interface SpecTableProps {
  rows: SpecRow[];
  caption?: string;
}

export default function SpecTable({ rows, caption }: SpecTableProps) {
  return (
    <div className="overflow-x-auto rounded-[12px] border border-[var(--color-border)] shadow-[var(--shadow-card)]">
      <table className="min-w-full text-[14px]">
        {caption && (
          <caption className="sr-only">{caption}</caption>
        )}
        <thead className="bg-[var(--color-primary)] text-[var(--color-white)]">
          <tr>
            {["Product", "Grade", "Mesh size", "SiO₂", "Application"].map((h) => (
              <th
                key={h}
                scope="col"
                className="px-6 py-4 text-left font-heading font-semibold text-[13px] uppercase tracking-wider whitespace-nowrap"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--color-border)]">
          {rows.map((row, i) => (
            <tr
              key={row.name}
              className={
                i % 2 === 0
                  ? "bg-[var(--color-white)]"
                  : "bg-[var(--color-surface)]"
              }
            >
              <td className="px-6 py-4 font-medium text-[var(--color-text)] whitespace-nowrap">
                {row.name}
              </td>
              <td className="px-6 py-4 text-[var(--color-muted)] whitespace-nowrap">
                {row.grade}
              </td>
              <td className="px-6 py-4 text-[var(--color-muted)] whitespace-nowrap">
                {row.mesh}
              </td>
              <td className="px-6 py-4 text-[var(--color-muted)] whitespace-nowrap">
                {row.sio2}
              </td>
              <td className="px-6 py-4 text-[var(--color-muted)] max-w-[280px]">
                {row.description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
