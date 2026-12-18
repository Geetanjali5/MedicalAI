export function downloadCsv(
  filename: string,
  headers: string[],
  rows: (string | number | boolean | undefined | null)[][]
): void {
  const escapeCell = (value: string | number | boolean | undefined | null) =>
    `"${String(value ?? '').replace(/"/g, '""')}"`;

  const csvContent = [
    headers.map(escapeCell).join(','),
    ...rows.map((row) => row.map(escapeCell).join(',')),
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
