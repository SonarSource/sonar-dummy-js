/** Replaces non-alphanumeric runs with one hyphen and removes edge hyphens. */
function slugify(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

module.exports = slugify;
