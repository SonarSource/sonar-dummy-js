const truncate = require('../../src/text/truncate');

test.each([
  ['hello', 10, 'hello'],
  ['hello', 5, 'hello'],
  ['', 5, ''],
  ['hello', 0, ''],
  ['hello', -1, ''],
  ['hello', 1, '…'],
  ['hello', 3, 'he…'],
  ['hello world', 6, 'hello…'],
])('truncate(%j, %i) returns %j', (text, max, expected) => {
  expect(truncate(text, max)).toBe(expected);
});

test.each([1, 2, 3, 4, 5])('cut output stays within max=%i', max => {
  const result = truncate('hello world', max);

  expect(result.length).toBe(max);
  expect(result.endsWith('…')).toBe(true);
});
