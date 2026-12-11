/** Limits text to max characters, including the ellipsis when cut. */
function truncate(text, max) {
  if (max <= 0) {
    return '';
  }

  if (text.length <= max) {
    return text;
  }

  return text.slice(0, max - 1) + '…';
}

module.exports = truncate;
