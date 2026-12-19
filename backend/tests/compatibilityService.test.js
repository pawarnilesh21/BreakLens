import test from 'node:test';
import assert from 'node:assert/strict';

import checkCompatibility
  from '../src/services/compatibilityService.js';

const requirements = [
  {
    component: 'ProfileCard',
    path: 'name',
    type: 'string',
    required: true,
  },
];

test('Identical responses are compatible', () => {
  const result = checkCompatibility(
    { name: 'Nilesh' },
    { name: 'Nilesh' },
    requirements
  );

  assert.equal(result.status, 'COMPATIBLE');
});

test('Required field removal is breaking', () => {
  const result = checkCompatibility(
    { name: 'Nilesh' },
    {},
    requirements
  );

  assert.equal(result.status, 'INCOMPATIBLE');
  assert.deepEqual(result.affectedComponents, ['ProfileCard']);
});

test('Incorrect field type is breaking', () => {
  const result = checkCompatibility(
    { name: 'Nilesh' },
    { name: 123 },
    requirements
  );

  assert.equal(result.status, 'INCOMPATIBLE');
});

test('Optional field removal is allowed', () => {
  const optional = [
    { ...requirements[0], required: false }
  ];

  const result = checkCompatibility(
    { name: 'Nilesh' },
    {},
    optional
  );

  assert.equal(result.status, 'COMPATIBLE');
});

test('Unregistered removal generates warning', () => {
  const result = checkCompatibility(
    { age: 22 },
    {}
  );

  assert.equal(result.status, 'REVIEW_REQUIRED');
});

test('New field is non-breaking', () => {
  const result = checkCompatibility(
    {},
    { city: 'Pune' }
  );

  assert.equal(result.status, 'COMPATIBLE');
});

test('Missing parent affects nested requirements', () => {
  const rules = [
    {
      component: 'AddressCard',
      path: 'address.city',
      type: 'string',
      required: true,
    },
  ];

  const result = checkCompatibility(
    { address: { city: 'Pune' } },
    {},
    rules
  );

  assert.equal(result.status, 'INCOMPATIBLE');
  assert.deepEqual(result.affectedComponents, ['AddressCard']);
});

    test('Optional field with incorrect type is breaking', () => {
  const rules = [
    { ...requirements[0], required: false }
  ];

  const result = checkCompatibility(
    { name: 'Nilesh' },
    { name: 123 },
    rules
  );

  assert.equal(result.status, 'INCOMPATIBLE');
});

test('Multiple components depend on the same field', () => {
  const rules = [
    requirements[0],
    { ...requirements[0], component: 'Navbar' }
  ];

  const result = checkCompatibility(
    { name: 'Nilesh' },
    {},
    rules
  );

  assert.equal(result.affectedComponents.length, 2);
  assert.equal(result.findings.length, 2);
});

test('Prevent duplicate affected components', () => {
  const rules = [
    requirements[0],
    { ...requirements[0], path: 'email' }
  ];

  const result = checkCompatibility(
    { name: 'Nilesh', email: 'test@example.com' },
    {},
    rules
  );

  assert.deepEqual(result.affectedComponents, ['ProfileCard']);
});

test('Registered removal creates no duplicate warning', () => {
  const result = checkCompatibility(
    { name: 'Nilesh' },
    {},
    requirements
  );

  assert.equal(result.findings.length, 1);
  assert.equal(result.findings[0].severity, 'BREAKING');
});

test('Unregistered type change generates warning', () => {
  const result = checkCompatibility(
    { age: 22 },
    { age: '22' }
  );

  assert.equal(result.status, 'REVIEW_REQUIRED');
});

test('Required field missing in both responses', () => {
  const result = checkCompatibility({}, {}, requirements);

  assert.equal(result.status, 'INCOMPATIBLE');
});

test('Preserve unrelated parent warnings', () => {
  const rules = [
    {
      component: 'ProfileCard',
      path: 'user.name',
      type: 'string',
      required: true,
    },
  ];

  const result = checkCompatibility(
    { user: 'Nilesh' },
    { user: 123 },
    rules
  );

  assert.equal(result.status, 'INCOMPATIBLE');
  assert.equal(result.findings.length, 2);

  assert.ok(
    result.findings.some(
      item => item.path === 'user' &&
              item.severity === 'WARNING'
    )
  );
});