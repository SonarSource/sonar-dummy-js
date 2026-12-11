/** Counts whitespace-separated words, returning zero for blank text. */
function wordCount(text) {
  const trimmed = text.trim();
  return trimmed === '' ? 0 : trimmed.split(/\s+/).length;
}

module.exports = wordCount;
