const MAX_DEPTH = 100;

// Identify JSON data types
const getType = (value) => {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';

  return typeof value;
};

// Compare two JSON objects
const compareJSON = (baseline, candidate) => {
  if (
    getType(baseline) !== 'object' ||
    getType(candidate) !== 'object'
  ) {
    throw new TypeError('Both inputs must be JSON objects');
  }

  const changes = [];

  const compareObjects = (oldObj, newObj, parentPath = '', depth = 0) => {
    if (depth > MAX_DEPTH) {
      throw new RangeError('Maximum comparison depth exceeded');
    }

    const keys = new Set([
      ...Object.keys(oldObj),
      ...Object.keys(newObj),
    ]);

    for (const key of keys) {
      if (!key || /[.\[\]]/.test(key)) {
        throw new TypeError('Unsupported JSON field name');
      }

      const path = parentPath ? `${parentPath}.${key}` : key;

      // Added field
      if (!Object.hasOwn(oldObj, key)) {
        changes.push({
          path,
          changeType: 'ADDED',
          oldType: 'missing',
          newType: getType(newObj[key]),
        });

        continue;
      }

      // Removed field
      if (!Object.hasOwn(newObj, key)) {
        changes.push({
          path,
          changeType: 'REMOVED',
          oldType: getType(oldObj[key]),
          newType: 'missing',
        });

        continue;
      }

      const oldType = getType(oldObj[key]);
      const newType = getType(newObj[key]);

      // Data type change
      if (oldType !== newType) {
        changes.push({
          path,
          changeType: 'TYPE_CHANGED',
          oldType,
          newType,
        });

        continue;
      }

      // Compare nested objects
      if (oldType === 'object') {
        compareObjects(
          oldObj[key],
          newObj[key],
          path,
          depth + 1
        );
      }
    }
  };

  compareObjects(baseline, candidate);

  return changes;
};

export default compareJSON;