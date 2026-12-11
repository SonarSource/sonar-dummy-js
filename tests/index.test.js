const helloNpm = require('../src');
const { greet } = helloNpm;

test('returns hello NPM', () => {
  expect(helloNpm()).toBe('hello NPM');
});

test.each(['Ada', 'Grace Hopper'])('greets %s', (name) => {
  expect(greet(name)).toBe(`Hello, ${name}!`);
});

test('greets an empty name', () => {
  expect(greet('')).toBe('Hello, !');
});
