const slugify = require('../../src/text/slugify');

test.each([
  ['Hello World', 'hello-world'],
  ['  Hello World  ', 'hello-world'],
  ['Hello,---world!! Again', 'hello-world-again'],
  ['---Hello 123---', 'hello-123'],
  ['', ''],
  [' !!! ', ''],
])('slugify(%j) returns %j', (text, expected) => {
  expect(slugify(text)).toBe(expected);
});
