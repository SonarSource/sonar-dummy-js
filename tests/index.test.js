const helloNpm = require('../src/index');

test('returns hello NPM', () => {
  expect(helloNpm()).toBe('hello NPM');
});

test.each([
  ['Ada', 'Goodbye, Ada!'],
  ['Grace Hopper', 'Goodbye, Grace Hopper!'],
  ['', 'Goodbye, !'],
])('returns a farewell for "%s"', (name, expected) => {
  expect(helloNpm.farewell(name)).toBe(expected);
});
