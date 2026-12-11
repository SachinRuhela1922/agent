import { expect, test } from 'vitest';
import { hello } from './hello.js';

test('hello returns correct greeting string', () => {
  expect(hello('World')).toBe('Hello, World!');
  expect(hello('Alice')).toBe('Hello, Alice!');
});
