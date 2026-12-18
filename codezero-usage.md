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
