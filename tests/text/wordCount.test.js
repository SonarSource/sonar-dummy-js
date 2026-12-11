const wordCount = require('../../src/text/wordCount');

test.each([
  ['', 0],
  [' \t\n ', 0],
  ['hello', 1],
  ['hello world', 2],
  ['  hello\tworld\nagain  ', 3],
  ['hello, world!', 2],
])('wordCount(%j) returns %i', (text, expected) => {
  expect(wordCount(text)).toBe(expected);
});
