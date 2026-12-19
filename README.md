# BreakLens

### API Compatibility Analyzer

BreakLens helps developers identify breaking API changes before
deployment by comparing JSON responses, tracking frontend component
dependencies and generating compatibility reports.

Built using the MERN stack with optional AI-powered insights.

## Problem Statement

Backend API changes can unexpectedly break frontend applications.

Removing a field, changing its data type or modifying a nested
object can affect multiple frontend components.

Manually identifying these dependencies becomes difficult as
applications grow.

## Solution

BreakLens compares two API responses and evaluates their compatibility
against registered frontend component requirements.

It helps developers understand what changed, which components may
be affected and how to resolve compatibility issues.

## Features

- JSON comparison using Monaco Editor
- Automatic JSON formatting and validation
- Added and removed field detection
- Nested object comparison
- Data type change detection
- Frontend component dependency mapping
- Required and optional field support
- Compatibility classification
- Severity-based filtering
- Report storage and history
- AI-generated impact analysis and suggested fixes
- AI response caching

## Screenshots

### API Analyzer

![API Analyzer](docs/screenshots/analyzer.png)

### Compatibility Report

![Compatibility Report](docs/screenshots/report.png)

### AI Compatibility Insights

![AI Insights](docs/screenshots/ai-insights.png)

### Report History

![Report History](docs/screenshots/history.png)

## Technology Stack

| Layer | Technology |
|-------|------------|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Code Editor | Monaco Editor |
| Routing | React Router |
| Icons | Lucide React |
| AI Integration | Groq API |
| Testing | Node.js Test Runner, Postman |
| AI Development Tool | CodeZero VS Code Extension |

## Application Architecture

```text
React Frontend
      |
      | REST API
      v
Node.js + Express
      |
      |-- JSON Comparison Service
      |-- Compatibility Service
      |-- AI Insights Service ------ Groq API
      |
      v
MongoDB
```

## Project Structure

```text
BreakLens/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── prompts/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── app.js
│   │   └── server.js
│   ├── tests/
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
├── docs/
│   ├── screenshots/
│   ├── codezero-usage.md
│   └── testing.md
├── .gitignore
└── README.md
```

## How It Works

1. Enter the baseline and candidate JSON responses.
2. Define frontend component requirements.
3. Click Analyze Changes.
4. Review compatibility status and affected components.
5. Generate optional AI-powered insights.
6. Access previously saved reports through History.

Use the Load Example button to explore the application quickly.

## Compatibility Classification

| Status | Description |
|--------|-------------|
| Compatible | No breaking findings or warnings detected |
| Review Required | Potential compatibility issues require review |
| Incompatible | Registered component requirements are violated |

## Example Scenario

### Baseline Response

```json
{
  "name": "Nilesh",
  "balance": 5000
}
```

### Candidate Response

```json
{
  "fullName": "Nilesh",
  "balance": "5000"
}
```

### Component Requirements

| Component | Field | Expected Type | Required |
|-----------|-------|---------------|----------|
| ProfileCard | name | string | Yes |
| Wallet | balance | number | Yes |

### Expected Findings

| Field | Change | Severity |
|-------|--------|----------|
| name | Removed | Breaking |
| balance | Number to String | Breaking |
| fullName | Added | Non-breaking |

**Compatibility Status:** Incompatible

**Affected Components:** ProfileCard and Wallet

## Installation and Setup

### Prerequisites

- Node.js 24 LTS recommended
- npm
- MongoDB Atlas or local MongoDB
- Groq API key for optional AI insights

### 1. Clone the repository

```bash
git clone https://github.com/pawarnilesh21/BreakLens.git
cd BreakLens
```

### 2. Install backend dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the backend directory using
`.env.example` as a reference.

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/breaklens
GROQ_API=your_groq_api_key
GROQ_MODEL=your_groq_model
```

Use a Groq model that supports JSON Object Mode.

The core comparison application works without Groq credentials.
AI insights require a valid API key and model.

### 4. Start the backend

```bash
npm run dev
```

Backend runs at http://localhost:5000

### 5. Start the frontend

Open another terminal from the project root.

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Check server health |
| POST | `/api/checks` | Generate compatibility report |
| GET | `/api/checks` | Retrieve recent reports |
| GET | `/api/checks/:id` | Retrieve an individual report |
| POST | `/api/checks/:id/insights` | Generate or retrieve AI insights |

## AI-Powered Insights

BreakLens uses the Groq API to provide:

- Compatibility summaries
- Potential frontend impact
- Suggested engineering fixes
- Deployment recommendation explanations

Compatibility classification and deployment recommendations are
determined by backend rules.

AI-generated insights are advisory and cached in MongoDB to
avoid repeated API calls.

Only selected structural findings and report statistics are
sent to Groq. Raw API responses are excluded.

## Testing

### Backend

```bash
cd backend
npm test
```

### Frontend

```bash
cd frontend
npm run lint
npm run build
```

### Results

| Category | Result |
|----------|--------|
| Automated tests | 27/27 Passed |
| Manual tests | 19/19 Passed |
| ESLint | Passed |
| Production build | Passed |

[View Testing Documentation](docs/testing.md)

## AI-Assisted Development

I used the CodeZero VS Code extension during development for:

1. Project planning and architecture review
2. JSON comparison engine review
3. Compatibility engine debugging
4. MongoDB schema and API review
5. AI insights architecture and integration planning

I independently evaluated the recommendations, made implementation
decisions and verified the application through testing.

[View Detailed CodeZero Usage](docs/codezero-usage.md)

## Known Limitations

- Only JSON objects are supported as root inputs.
- Array element-level comparison is not supported.
- Component dependencies must be registered manually.
- Same-type value changes are ignored.
- Report history displays the latest 20 reports.
- AI insights depend on external API availability.
- Authentication and rate limiting are not implemented.
- The application is intended for local demonstration.

## Author

**Nilesh Pawar**

[GitHub Profile](https://github.com/pawarnilesh21)

