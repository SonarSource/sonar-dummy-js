function truncate(text, max) {
  if (max <= 0) {
    return '';
  }

  if (text.length <= max) {
    return text;
  }

  return text.slice(0, max) + '…';
}

module.exports = truncate;
