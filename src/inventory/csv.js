function escapeField(value) {
  const text = String(value);
  const needsQuotes = /[,"\r\n]/.test(text);
  return needsQuotes ? `"${text.replaceAll('"', '""')}"` : text;
}

function exportCsv(items) {
  const rows = items.map(item => [
    escapeField(item.id),
    escapeField(item.name),
    escapeField(item.price),
    escapeField(item.quantity),
  ].join(','));
  return ['id,name,price,quantity', ...rows].join('\r\n');
}

module.exports = { exportCsv };
