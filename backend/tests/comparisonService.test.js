import test from 'node:test';
import assert from 'node:assert/strict';
import compareJSON from '../src/services/comparisonService.js';

test('Identical objects return no changes', () => {
  const result = compareJSON({ id: 1 }, { id: 1 });

  assert.deepEqual(result, []);
});

test('Detect added fields', () => {
  const result = compareJSON({}, { name: 'Nilesh' });

  assert.deepEqual(result, [
    {
      path: 'name',
      changeType: 'ADDED',
      oldType: 'missing',
      newType: 'string',
    },
  ]);
});

test('Detect removed fields', () => {
  const result = compareJSON({ age: 22 }, {});

  assert.equal(result[0].changeType, 'REMOVED');
});

test('Detect data type changes', () => {
  const result = compareJSON(
    { age: 22 },
    { age: '22' }
  );

  assert.equal(result[0].changeType, 'TYPE_CHANGED');
});

test('Detect nested field changes', () => {
  const result = compareJSON(
    { user: { age: 22 } },
    { user: { age: '22' } }
  );

  assert.equal(result[0].path, 'user.age');
});

test('Ignore value changes of the same type', () => {
  const result = compareJSON(
    { age: 22 },
    { age: 25 }
  );

  assert.deepEqual(result, []);
});

test('Handle falsy values correctly', () => {
  const result = compareJSON(
    { count: 0, active: false, name: '' },
    { count: 10, active: true, name: 'Nilesh' }
  );

  assert.deepEqual(result, []);
});

test('Distinguish null from objects', () => {
  const result = compareJSON(
    { user: null },
    { user: {} }
  );

  assert.equal(result[0].oldType, 'null');
  assert.equal(result[0].newType, 'object');
});

test('Distinguish arrays from objects', () => {
  const result = compareJSON(
    { users: [] },
    { users: {} }
  );

  assert.equal(result[0].oldType, 'array');
  assert.equal(result[0].newType, 'object');
});

test('Ignore array content changes in the MVP', () => {
  const result = compareJSON(
    { ids: [1, 2] },
    { ids: [3, 4] }
  );

  assert.deepEqual(result, []);
});

test('Reject invalid root inputs', () => {
  assert.throws(() => compareJSON(null, {}), TypeError);
  assert.throws(() => compareJSON({}, []), TypeError);
  assert.throws(() => compareJSON(123, {}), TypeError);
});

test('Reject ambiguous field names', () => {
  assert.throws(
    () => compareJSON({ 'user.name': 'Nilesh' }, {}),
    TypeError
  );
});

test('Prevent excessive recursion', () => {
  let data = {};

  for (let i = 0; i < 110; i++) {
    data = { nested: data };
  }

  assert.throws(() => compareJSON(data, data), RangeError);
});