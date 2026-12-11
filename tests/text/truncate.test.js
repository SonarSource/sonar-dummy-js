const truncate = require('../../src/text/truncate');

test.each([
  ['hello', 10, 'hello'],
  ['hello', 5, 'hello'],
  ['', 5, ''],
  ['hello', 0, ''],
  ['hello', -1, ''],
])('truncate(%j, %i) returns %j', (text, max, expected) => {
  expect(truncate(text, max)).toBe(expected);
});
