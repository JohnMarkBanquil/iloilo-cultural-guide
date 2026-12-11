import test from 'node:test';
import assert from 'node:assert/strict';
import { validateContactForm } from '../src/lib/contact-validation.js';

test('accepts a complete visitor inquiry', () => {
  assert.equal(
    validateContactForm({
      name: 'Iloilo Visitor',
      email: 'visitor@example.com',
      message: 'I would like information about heritage tours.',
    }),
    true,
  );
});

test('rejects malformed email addresses', () => {
  assert.equal(
    validateContactForm({
      name: 'Iloilo Visitor',
      email: 'not-an-email',
      message: 'I would like information about heritage tours.',
    }),
    false,
  );
});

test('rejects messages outside the allowed length', () => {
  assert.equal(
    validateContactForm({
      name: 'Iloilo Visitor',
      email: 'visitor@example.com',
      message: 'Too short',
    }),
    false,
  );
});

test('rejects fields that exceed their limits', () => {
  assert.equal(
    validateContactForm({
      name: 'N'.repeat(101),
      email: 'visitor@example.com',
      message: 'I would like information about heritage tours.',
    }),
    false,
  );
});
