interface Column<T> {
  header: string;
  align?: "left" | "right";
  render: (row: T) => React.ReactNode;
}

interface TableProps<T> {
  columns: Column<T>[];
  rows: T[];
  keyFor: (row: T) => string;
}

export function Table<T>({ columns, rows, keyFor }: TableProps<T>) {
  return (
    <table className="w-full border-collapse">
      <thead>
        <tr className="border-b border-line">
          {columns.map((col) => (
            <th
              key={col.header}
              className={`text-label uppercase tracking-[3px] text-grey-dim py-3 font-medium ${
                col.align === "right" ? "text-right" : "text-left"
              }`}
            >
              {col.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={keyFor(row)} className="border-b border-line">
            {columns.map((col) => (
              <td
                key={col.header}
                className={`py-4 text-body ${
                  col.align === "right"
                    ? "text-right font-display text-cream"
                    : "text-left"
                }`}
              >
                {col.render(row)}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
