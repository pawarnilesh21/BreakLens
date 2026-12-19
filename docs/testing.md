# BreakLens — Testing Documentation

## 1. Testing Overview

BreakLens was tested using automated unit tests, manual functional
testing, frontend static analysis and production build verification.

The testing focused on JSON comparison accuracy, compatibility
classification, input validation, report management and AI-generated
insights.

## 2. Testing Tools

| Tool | Purpose |
|------|---------|
| Node.js Test Runner | Backend unit testing |
| Node.js Assert | Test assertions |
| ESLint | Frontend code quality |
| Vite | Production build verification |
| Postman | API testing |
| Browser DevTools | Network inspection and debugging |

## 3. Automated Backend Testing

### Run Tests

```bash
cd backend
npm test
```

### Test Results

| Metric | Result |
|--------|--------|
| Total tests | 27 |
| Passed | 27 |
| Failed | 0 |
| Skipped | 0 |
| Cancelled | 0 |
| Execution time | 129.20 ms |

### Comparison Service

13 automated tests covering:

- Identical JSON objects
- Added and removed fields
- Data type changes
- Nested object comparison
- Same-type value changes
- Falsy values
- Null and array detection
- Array content handling
- Invalid root inputs
- Ambiguous field names
- Excessive recursion prevention

### Compatibility Service

14 automated tests covering:

- Identical API responses
- Required and optional field removal
- Incorrect field types
- Unregistered field changes
- Newly added fields
- Missing parent objects
- Multiple component dependencies
- Duplicate affected component prevention
- Duplicate warning prevention
- Required fields missing in both responses
- Preservation of unrelated parent warnings

## 4. Manual Functional Testing

The following 19 test cases were manually executed and verified.

| ID | Test Scenario | Expected Result | Status |
|----|---------------|-----------------|--------|
| TC-01 | Compatible field addition | Compatible status | ✅ Passed |
| TC-02 | Unregistered field removal | Review Required status | ✅ Passed |
| TC-03 | Required field removal | Incompatible status | ✅ Passed |
| TC-04 | Nested field removal | Breaking finding detected | ✅ Passed |
| TC-05 | Registered data type change | Breaking finding detected | ✅ Passed |
| TC-06 | Empty report title | Validation error displayed | ✅ Passed |
| TC-07 | Invalid JSON | Validation error displayed | ✅ Passed |
| TC-08 | Empty JSON editor | Validation error displayed | ✅ Passed |
| TC-09 | Array as root input | Input rejected | ✅ Passed |
| TC-10 | Duplicate requirements | Request rejected | ✅ Passed |
| TC-11 | Clear All functionality | All inputs reset | ✅ Passed |
| TC-12 | Format JSON | Correct indentation applied | ✅ Passed |
| TC-13 | Report history search | Matching reports displayed | ✅ Passed |
| TC-14 | Retrieve saved report | Correct report displayed | ✅ Passed |
| TC-15 | Severity filtering | Matching findings displayed | ✅ Passed |
| TC-16 | Generate AI insights | AI insights displayed | ✅ Passed |
| TC-17 | AI insights caching | Previously generated insights reused | ✅ Passed |
| TC-18 | Invalid report ID | Error handled gracefully | ✅ Passed |
| TC-19 | AI service failure | Original report remains accessible | ✅ Passed |

### Manual Testing Summary

| Metric | Result |
|--------|--------|
| Total test cases | 19 |
| Passed | 19 |
| Failed | 0 |
| Pass rate | 100% |

## 5. Frontend Verification

### Static Code Analysis

```bash
cd frontend
npm run lint
```

ESLint completed successfully with no reported errors or warnings.

### Production Build

```bash
npm run build
```

The production build completed successfully.

| Metric | Result |
|--------|--------|
| Modules transformed | 2260 |
| Build duration | 914 ms |
| HTML size | 0.75 KB |
| CSS size | 22.13 KB |
| JavaScript size | 307.40 KB |
| Compressed JavaScript | 95.73 KB |
| Compressed CSS | 4.92 KB |

## 6. Overall Testing Summary

| Testing Category | Result |
|------------------|--------|
| Backend automated tests | 27/27 Passed |
| Manual functional tests | 19/19 Passed |
| ESLint verification | Passed |
| Production build | Passed |
| Total test cases executed | 46 |
| Total failed test cases | 0 |

## 7. Testing Limitations

- Automated testing currently focuses on backend business logic.
- Frontend workflows were verified manually.
- AI-generated responses may vary between requests.
- External AI service availability depends on network connectivity
  and provider rate limits.
- Database write failure handling and mobile responsiveness
  require further verification.