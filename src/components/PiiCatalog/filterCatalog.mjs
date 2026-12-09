function normalize(value) {
  return value.toLowerCase().replace(/[^a-z0-9]/g, '');
}

export function matchesSearch(entry, query) {
  const terms = query.trim().split(/\s+/).map(normalize).filter(Boolean);
  if (terms.length === 0) return true;

  const fields = [
    entry.item,
    entry.category,
    entry.tag,
    entry.description,
    ...entry.aliases,
    ...entry.seenIn,
  ].map(normalize);

  return terms.every((term) => fields.some((field) => field.includes(term)));
}

export function filterCatalog(items, {query = '', category = 'all', classification = 'all'} = {}) {
  return items.filter((entry) =>
    (category === 'all' || entry.category === category) &&
    (classification === 'all' || entry.tag === classification) &&
    matchesSearch(entry, query)
  );
}
