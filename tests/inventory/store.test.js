const { createStore } = require('../../src/inventory');

const apple = { id: 'apple', name: 'Apple', price: 2, quantity: 5 };
const pear = { id: 'pear', name: 'Pear', price: 3, quantity: 2 };

test('adds and retrieves items without sharing mutable objects', () => {
  const store = createStore();
  const input = { ...apple };
  expect(store.add(input)).toEqual(apple);
  input.name = 'Changed';
  const retrieved = store.get(apple.id);
  retrieved.quantity = 0;
  expect(store.get(apple.id)).toEqual(apple);
  expect(store.get('missing')).toBeUndefined();
});

test('rejects duplicate ids', () => {
  const store = createStore();
  store.add(apple);
  expect(() => store.add(apple)).toThrow('Item already exists: apple');
});

test('removes items and reports missing ids', () => {
  const store = createStore();
  store.add(apple);
  expect(store.remove(apple.id)).toBe(true);
  expect(store.get(apple.id)).toBeUndefined();
  expect(store.remove(apple.id)).toBe(false);
});

test('lists the first page in insertion order with a size limit', () => {
  const store = createStore();
  store.add(apple);
  store.add(pear);
  expect(store.list({ page: 1, pageSize: 1 })).toEqual([apple]);
  const listed = store.list();
  expect(listed).toEqual([apple, pear]);
  listed[0].name = 'Changed';
  expect(store.get(apple.id)).toEqual(apple);
});

test('returns empty results for an empty store or a page beyond the end', () => {
  const store = createStore();
  expect(store.list()).toEqual([]);
  store.add(apple);
  expect(store.list({ page: 10, pageSize: 2 })).toEqual([]);
});

test.each([
  { page: 0 }, { page: -1 }, { page: 1.5 },
  { pageSize: 0 }, { pageSize: -1 }, { pageSize: 1.5 },
])('rejects invalid pagination: %j', options => {
  expect(() => createStore().list(options)).toThrow(RangeError);
});


test('lists consecutive pages without gaps and includes the final partial page', () => {
  const store = createStore();
  const items = Array.from({ length: 5 }, (_, index) => ({
    id: `item-${index}`,
    name: `Item ${index}`,
    price: index + 1,
    quantity: 1,
  }));
  items.forEach(item => store.add(item));

  expect(store.list({ page: 1, pageSize: 2 })).toEqual(items.slice(0, 2));
  expect(store.list({ page: 2, pageSize: 2 })).toEqual(items.slice(2, 4));
  expect(store.list({ page: 3, pageSize: 2 })).toEqual([items[4]]);
  expect(store.list({ page: 4, pageSize: 2 })).toEqual([]);
});
