const { exportCsv } = require('../../src/inventory');

test('exports a header and item rows', () => {
  expect(exportCsv([
    { id: 'apple', name: 'Apple', price: 2, quantity: 5 },
    { id: 'pear', name: 'Pear', price: 3, quantity: 2 },
  ])).toBe('id,name,price,quantity\r\napple,Apple,2,5\r\npear,Pear,3,2');
});

test('exports a header for an empty inventory', () => {
  expect(exportCsv([])).toBe('id,name,price,quantity');
});

test('quotes embedded quotes and line breaks', () => {
  expect(exportCsv([
    { id: 'a', name: 'The "Apple"', price: 2, quantity: 1 },
    { id: 'b', name: 'Two\nlines', price: 3, quantity: 2 },
  ])).toBe('id,name,price,quantity\r\na,"The ""Apple""",2,1\r\nb,"Two\nlines",3,2');
});


test('quotes item names containing commas', () => {
  expect(exportCsv([
    { id: 'a', name: 'Apple, red', price: 2, quantity: 1 },
  ])).toBe('id,name,price,quantity\r\na,"Apple, red",2,1');
});
