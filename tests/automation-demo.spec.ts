
import { test, expect } from '@playwright/test';

test('QAC Demo - Passing test', async () => {
  expect(2 + 2).toBe(4);
});

test('QAC Demo - Failing test', async () => {
  expect(2 + 2).toBe(5);
});
