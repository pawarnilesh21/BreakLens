import compareJSON from './comparisonService.js';

// Get the type of a nested field
const getFieldType = (data, path) => {
  let value = data;

  for (const key of path.split('.')) {
    if (
      value === null ||
      typeof value !== 'object' ||
      Array.isArray(value) ||
      !Object.hasOwn(value, key)
    ) {
      return 'missing';
    }

    value = value[key];
  }

  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';

  return typeof value;
};

// Check API compatibility
const checkCompatibility = (
  baseline,
  candidate,
  requirements = []
) => {
  const changes = compareJSON(baseline, candidate);

  const findings = [];
  const affectedComponents = new Set();
  const coveredPaths = new Set();

  // Check registered component requirements
  for (const rule of requirements) {
    const { component, path, type, required } = rule;

    const oldType = getFieldType(baseline, path);
    const newType = getFieldType(candidate, path);

    const isBreaking = newType === 'missing'
      ? required
      : newType !== type;

    if (oldType === newType && !isBreaking) continue;

    if (isBreaking) {
      affectedComponents.add(component);
    }

    findings.push({
      path,
      component,
      expectedType: type,
      oldType,
      newType,
      severity: isBreaking ? 'BREAKING' : 'NON_BREAKING',
    });

     for (const change of changes) {
      const isExactMatch = change.path === path;

      const isParentChange =
        path.startsWith(change.path + '.') &&
        oldType !== newType;

      if (isExactMatch || isParentChange) {
        coveredPaths.add(change.path);
      }
    }
  } // Missing closing bracket

  // Check unregistered changesn

  // Check unregistered changes
  for (const change of changes) {
    if (coveredPaths.has(change.path)) continue;

    findings.push({
      ...change,
      severity: change.changeType === 'ADDED'
        ? 'NON_BREAKING'
        : 'WARNING',
    });
  }

  // Determine overall compatibility
  let status = 'COMPATIBLE';

  if (affectedComponents.size > 0) {
    status = 'INCOMPATIBLE';
  } else if (findings.some(item => item.severity === 'WARNING')) {
    status = 'REVIEW_REQUIRED';
  }

  return {
    status,
    findings,
    affectedComponents: [...affectedComponents],
  };
};

export default checkCompatibility;