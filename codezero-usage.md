# AI-Assisted Development — CodeZero

## Overview

During the development of BreakLens, I used the CodeZero VS Code
extension to assist with project planning, implementation review,
debugging and testing.

I independently evaluated its recommendations and made implementation
decisions based on the project's requirements and scope.

## Activity 1 — JSON Comparison Engine Review

### Objective

Review the recursive JSON comparison algorithm for correctness,
maintainability, performance and potential edge cases.

### How CodeZero Helped

I used CodeZero's context-aware Chat to review the implementation
of `backend/src/services/comparisonService.js`.

CodeZero identified several potential improvements:

- Missing validation for root-level JSON inputs.
- Potential stack overflow caused by excessive recursion.
- Ambiguous field paths containing dots or brackets.
- Unnecessary memory allocation during recursive comparisons.
- Limitations when comparing array elements.

### My Decisions

Based on the review, I selected the following improvements:

- Validate root-level inputs before comparison.
- Introduce a maximum recursion depth of 100.
- Use a shared result accumulator.
- Reject ambiguous field names encountered during traversal.

I decided to defer array element comparison because comparing
arrays by index could produce misleading results when API
records are reordered.

The initial version focuses on detecting structural changes
and array type changes.

### Independent Verification

Verification will include automated unit tests covering:

- Added and removed fields.
- Nested object comparison.
- Data type changes.
- Null and falsy values.
- Invalid root inputs.
- Ambiguous field names.
- Maximum recursion depth.

### Outcome

Pending implementation verification and test execution.

## Activity 2 — Compatibility Engine Review and Debugging

### Objective

Verify the correctness of compatibility classification
and frontend component dependency tracking.

### How CodeZero Helped

CodeZero reviewed the compatibility service and executed
the seven existing compatibility tests.

It identified several edge cases:

- Incorrect suppression of parent-level warnings.
- Duplicate requirement registrations.
- Invalid requirement configuration.
- Missing unit test scenarios.

### My Decisions

I updated the parent-path matching logic to prevent
unrelated warnings from being suppressed.

I decided to handle duplicate registrations and invalid
requirement configuration during API input validation.

I retained the existing service architecture and deferred
unnecessary performance optimizations.

### Independent Verification

I added regression tests covering shared dependencies,
optional field types, duplicate findings, missing required
fields and parent-level warnings.

### Outcome

Pending independent verification of the expanded test suite.