import { test } from 'node:test';
import assert from 'node:assert/strict';
import { activeFields, requirement } from '../certificate.js';

test('every active role has lectures to finish, so a certificate cannot be unlocked with nothing done', () => {
  for (const f of activeFields()) {
    const { keys, topics } = requirement(f);
    assert.ok(keys.length > 20, `${f.id} has only ${keys.length} lectures`);
    assert.ok(topics.length >= 3, `${f.id} has ${topics.length} topics`);
    assert.equal(new Set(keys).size, keys.length);
  }
});
