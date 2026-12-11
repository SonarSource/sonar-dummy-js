function createStore() {
  const items = new Map();

  return {
    add(item) {
      if (items.has(item.id)) {
        throw new Error(`Item already exists: ${item.id}`);
      }
      items.set(item.id, { ...item });
      return { ...item };
    },

    remove(id) {
      return items.delete(id);
    },

    get(id) {
      const item = items.get(id);
      return item ? { ...item } : undefined;
    },

    list({ page = 1, pageSize = 10 } = {}) {
      if (!Number.isInteger(page) || page < 1 ||
          !Number.isInteger(pageSize) || pageSize < 1) {
        throw new RangeError('page and pageSize must be positive integers');
      }
      const start = (page - 1) * pageSize + (page > 1 ? 1 : 0);
      return Array.from(items.values())
        .slice(start, start + pageSize)
        .map(item => ({ ...item }));
    },
  };
}

module.exports = { createStore };
