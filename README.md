# FindIt – Smart Lost & Found Platform

**A MERN Stack application that helps people report, search, discover and reconnect with lost and found belongings.**

🌐 **Live Demo:** https://findit27.netlify.app/  
💻 **GitHub Repository:** https://github.com/Chaits217/FindIt

---

## 1. Project Overview

FindIt is a web-based Lost & Found platform designed to solve the common problem of misplaced belongings.

It provides a simple platform where users can report lost or found items, browse available reports, search and filter items, and discover possible matches.

The application uses a rule-based matching system to suggest potentially matching lost and found reports.

## 2. Key Features

- **Report Lost Items:** Submit details of belongings that have been lost.
- **Report Found Items:** Report items found in a particular location.
- **Browse Reports:** View available lost and found reports.
- **Search Functionality:** Search by item name, description, category and location.
- **Filters:** Filter reports by type, category and status.
- **Edit Reports:** Update previously submitted item information.
- **Delete Reports:** Remove an item report.
- **Mark as Returned:** Update an item's status when it has been returned.
- **Smart Matching:** Suggest possible matches using item type, category, location and similar title words.
- **Database Integration:** Store and retrieve reports using MongoDB.
- **Responsive UI:** Access the application on desktop and mobile devices.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| Vite | Frontend development and build tool |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modeling |
| CSS | Styling and responsive design |
| JavaScript | Application functionality |
| Git & GitHub | Version control and source code management |
| Netlify | Frontend deployment |
| Render | Backend deployment |

## 4. Application Architecture

FindIt follows a client-server architecture.

**Frontend – React.js**
- Displays the user interface.
- Handles forms, search, filters and user interactions.
- Communicates with backend APIs using HTTP requests.

**Backend – Node.js and Express.js**
- Handles incoming API requests.
- Processes application logic.
- Performs validation and error handling.
- Communicates with MongoDB.

**Database – MongoDB**
- Stores lost and found item reports.
- Maintains item details and report status.
- Provides persistent data storage.

### Project Structure

```text
FindIt/
│
├── frontend/
│   └── src/
│       ├── App.jsx
│       ├── api.js
│       └── style.css
│
├── backend/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── app.js
│       └── server.js
│
├── README.md
└── .gitignore
```

## 5. Installation and Setup

### Prerequisites

- Node.js 20 or later
- npm
- MongoDB Atlas account or local MongoDB installation
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/Chaits217/FindIt.git
cd FindIt
```

### Step 2: Set Up the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder and add:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
CLIENT_ORIGIN=http://localhost:5173
NODE_ENV=development
```

Replace the MongoDB URI with your own database connection string.

Start the backend:

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

Health Check: `http://localhost:5000/api/health`

### Step 3: Set Up the Frontend

Open a second terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## 6. REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check API status |
| GET | `/api/items` | Get all reports |
| POST | `/api/items` | Create a report |
| GET | `/api/items/:id` | Get a specific report |
| PUT | `/api/items/:id` | Update a report |
| DELETE | `/api/items/:id` | Delete a report |
| GET | `/api/items/:id/matches` | Get suggested matches |

## 7. Testing and Validation

The following application workflows were manually tested:

1. Created lost and found item reports.
2. Verified that submitted reports were stored in MongoDB Atlas.
3. Tested search functionality using item names and locations.
4. Tested filters for report type, category and status.
5. Edited existing reports and verified the updated information.
6. Deleted reports and checked their removal.
7. Tested the Mark as Returned functionality.
8. Tested the Smart Matching functionality.
9. Verified the backend health-check endpoint.
10. Checked the application's responsive layout using browser developer tools.

The backend also includes request validation, centralized error handling, Helmet security headers and rate limiting.

## 8. Code0 – AI Development Tool Experience

The Code0 VS Code extension was part of the assessment's development requirements.

The following section documents the actual Code0-assisted activities completed during development.

**Activity 1**
- Task performed: [Describe your actual Code0 task]
- How Code0 helped: [Explain the assistance received]
- Independent verification: [Explain what you checked or tested]
- Outcome: [Describe the actual result]

**Activity 2**
- Task performed: [Describe your actual Code0 task]
- How Code0 helped: [Explain the assistance received]
- Independent verification: [Explain what you checked or tested]
- Outcome: [Describe the actual result]

**Activity 3**
- Task performed: [Describe your actual Code0 task]
- How Code0 helped: [Explain the assistance received]
- Independent verification: [Explain what you checked or tested]
- Outcome: [Describe the actual result]

**Additional activities (optional):**

Add up to two more genuine Code0-assisted activities if applicable.

## 9. Demonstration

The deployed application can be accessed here:

**Live Demo:** https://findit27.netlify.app/

Screenshots of the following application pages can be added to a `docs/` folder in this repository:

- Homepage
- Report Lost/Found form
- Browse Reports page
- Search and Filter results
- Smart Matching results

## 10. Known Limitations

- User authentication and role-based access are not implemented.
- Anyone with access to the application can manage reports.
- Image file uploads are not implemented; item images use external image URLs.
- Smart Matching is rule-based and suggests possible matches; it does not guarantee that two reports refer to the same physical item.
- The application is an assessment project and is not intended as a fully secured production service.

## 11. Security and Privacy

- Environment variables are used for configuration.
- Database credentials and secrets are excluded from the GitHub repository.
- `.env` files should never be committed.
- Public demonstrations should use sample contact information rather than personal details.

---

**Developed by:** Chaitali R Mahajan

**Project:** FindIt – Smart Lost & Found Platform

**Technology:** MERN Stack
