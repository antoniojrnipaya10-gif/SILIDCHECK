import React from 'react';

export default function DataTable({ columns, rows, emptyMessage = 'No records found.' }) {
  if (!rows || rows.length === 0) {
    return <div className="card" style={{ textAlign: 'center', color: 'var(--muted)' }}>{emptyMessage}</div>;
  }

  return (
    <>
      {/* Desktop Table */}
      <table className="desktop-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key}>{col.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => (
            <tr key={row.id ?? idx}>
              {columns.map((col) => (
                <td key={col.key}>
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Mobile Cards */}
      <div className="mobile-cards">
        {rows.map((row, idx) => (
          <div className="mobile-card" key={row.id ?? idx}>
            {columns.map((col) => (
              <div className="mobile-card-row" key={col.key}>
                <span className="mobile-card-label">{col.label}</span>
                <span style={{ textAlign: 'right' }}>
                  {col.render ? col.render(row) : row[col.key]}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </>
  );
}