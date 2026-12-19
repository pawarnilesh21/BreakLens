# AI-Assisted Development — CodeZero

## Overview

I used the CodeZero VS Code extension throughout the development
of BreakLens for planning, code reviews, debugging and testing.
I reviewed its suggestions and independently verified the implementation.

## 1. Project Planning and Architecture

**CodeZero helped:** Reviewed project requirements, folder structure
and the proposed MERN architecture.

**My verification:** Evaluated the suggested structure against
the project requirements and development timeline.

**Outcome:** Established a simple and maintainable project structure.

## 2. JSON Comparison Engine

**CodeZero helped:** Identified missing input validation,
excessive recursion risks and ambiguous JSON field paths.

**My verification:** Implemented input validation, recursion limits
and tested nested objects, data types and invalid inputs.

**Outcome:** All 13 comparison service tests passed.

## 3. Compatibility Engine Debugging

**CodeZero helped:** Identified incorrect parent-level warning
suppression, duplicate requirements and missing test scenarios.

**My verification:** Updated the classification logic, added
regression tests and manually verified duplicate requirements.

**Outcome:** All 14 compatibility service tests passed.

## 4. MongoDB Schema and API Review

**CodeZero helped:** Reviewed the Report schema, API validation
and compatibility between service output and database storage.

**My verification:** Tested report creation, history retrieval,
individual reports and invalid report IDs.

**Outcome:** Reports were successfully stored and retrieved
with appropriate input validation.

## 5. AI Insights Integration

**CodeZero helped:** Suggested Groq integration, dynamic prompts,
response validation and MongoDB caching.

**My verification:** Tested AI generation, cached responses
and AI service failure handling.

**Outcome:** Implemented optional AI insights while keeping
compatibility classification independent of AI.

## Development Summary

I used CodeZero Chat for technical guidance and code reviews,
and Git Tree for managing commits.

I made the final implementation decisions and verified the
application through 27 automated tests and 19 manual test cases.

Detailed results are available in [Testing Documentation](testing.md).