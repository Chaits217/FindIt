# FindIt — Smart Lost & Found Platform

A MERN application for reporting lost/found belongings, browsing reports, filtering and discovering possible matches.

## Features
- Create lost and found reports
- Search by item name, description, category and location
- Filter by report type, category and status
- Edit and delete reports
- Mark an item as returned
- Rule-based suggested matches using opposite report type, same category, location and similar title words
- MongoDB persistence, validation, centralized API errors, Helmet security headers and rate limiting
- Responsive React interface

## Stack
React + Vite, Node.js, Express, MongoDB + Mongoose, CSS, Lucide React.

## Architecture
`frontend/src` contains the React interface and API client. `backend/src/models` defines the MongoDB schema; `controllers` contain request logic; `routes` map REST endpoints; `middleware` handles errors; `config` connects MongoDB.

## Requirements
Node.js 20+, npm, and MongoDB local or MongoDB Atlas.

## Run the backend
```bash
cd backend
npm install
```
Copy `.env.example` to `.env`. Set `MONGODB_URI` to your local or Atlas connection string.
```bash
npm run dev
```
Backend: `http://localhost:5000`; health check: `http://localhost:5000/api/health`.

## Run the frontend
Open a second terminal:
```bash
cd frontend
npm install
```
Copy `.env.example` to `.env` if you need to change the API URL.
```bash
npm run dev
```
Open `http://localhost:5173`.

## REST API
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/items` | List/search/filter reports |
| POST | `/api/items` | Create report |
| GET | `/api/items/:id` | Fetch one report |
| PUT | `/api/items/:id` | Update report/status |
| DELETE | `/api/items/:id` | Delete report |
| GET | `/api/items/:id/matches` | Suggested matches |

## Manual test checklist
1. Create one lost and one found report.
2. Search by title and location.
3. Filter by type, category and status.
4. Edit a report; refresh and verify it persisted.
5. Mark a report returned; filter returned reports.
6. Delete a report and verify it is gone.
7. Submit missing/invalid values and verify validation messages.
8. Open `/api/health`; request an unknown API route and verify 404.
9. Request matches for a report and review suggested candidates.

Use Postman for POST, PUT and DELETE requests. Use sample contact details in screenshots and public demos.

## Code0 usage record — fill this in with your actual work
The assessment requires 3–5 genuine Code0-assisted activities. Use the Code0 VS Code extension during development. Replace these examples with the real prompt/task, what Code0 returned, what you independently checked, and the actual outcome. Do not claim work you did not do.

1. **Activity:** [actual Code0 task]
   - How it helped: [actual help]
   - Independent verification: [tests/code you checked]
   - Outcome: [actual result]
2. **Activity:** [actual Code0 task]
   - How it helped: [...]
   - Independent verification: [...]
   - Outcome: [...]
3. **Activity:** [actual Code0 task]
   - How it helped: [...]
   - Independent verification: [...]
   - Outcome: [...]
4. **Optional activity:** [actual task, if completed]
5. **Optional activity:** [actual task, if completed]

## Screenshots / demo
After running the app, add screenshots to `docs/` and link them here. Suggested: homepage, report form, browse/filter results, possible matches. Add a demo URL only if you actually deploy/record one.

## Known limitations
- No authentication or user roles; anyone with access can edit/delete records. This is an assessment demo, not production-ready.
- Optional images are external image URLs; file upload is not implemented.
- Matching is rule-based and only suggests possible matches; it does not confirm item identity.
- Public demo records should use sample contact details, not real personal information.

## Privacy and secrets
Never commit `.env` files, database credentials, API keys or real personal contact information. Keep `.env.example` values non-secret.
