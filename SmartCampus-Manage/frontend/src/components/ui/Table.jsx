//import "../table.css";

export default function Table({ columns, data }) {
  return (
    <div className="table-container">
      <table className="table">

        {/* Table Head */}
        <thead>
          <tr>
            {columns.map((col, i) => (
              <th key={i}>{col.header}</th>
            ))}
          </tr>
        </thead>

        {/* Table Body */}
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              {columns.map((col, j) => (
                <td key={j}>
                  {col.accessor
                    ? row[col.accessor]
                    : col.render
                    ? col.render(row)
                    : ""}
                </td>
              ))}
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}