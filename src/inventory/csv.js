function escapeField(value, includeCommas = true) {
  const text = String(value);
  const needsQuotes = /["\r\n]/.test(text) || (includeCommas && text.includes(','));
  return needsQuotes ? `"${text.replaceAll('"', '""')}"` : text;
}

function exportCsv(items) {
  const rows = items.map(item => [
    escapeField(item.id),
    escapeField(item.name, false),
    escapeField(item.price),
    escapeField(item.quantity),
  ].join(','));
  return ['id,name,price,quantity', ...rows].join('\r\n');
}

module.exports = { exportCsv };
