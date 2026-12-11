const { summarize } = require('../../src/inventory');

test('summarizes item count, stock value, and highest unit price', () => {
  const items = [
    { id: 'apple', name: 'Apple', price: 2, quantity: 10 },
    { id: 'pear', name: 'Pear', price: 3, quantity: 2 },
  ];
  expect(summarize(items)).toEqual({
    count: 2,
    totalValue: 26,
    mostExpensive: items[1],
  });
  const result = summarize(items);
  result.mostExpensive.name = 'Changed';
  expect(items[1].name).toBe('Pear');
});

test('summarizes an empty inventory', () => {
  expect(summarize([])).toEqual({ count: 0, totalValue: 0, mostExpensive: null });
});

test('keeps the first item when highest unit prices tie', () => {
  const items = [
    { id: 'apple', name: 'Apple', price: 2, quantity: 0 },
    { id: 'pear', name: 'Pear', price: 2, quantity: 2 },
  ];
  expect(summarize(items).mostExpensive).toEqual(items[0]);
});
