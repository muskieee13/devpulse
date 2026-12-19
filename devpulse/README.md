# DevPulse — Lightweight Bug & Incident Tracker

DevPulse is a full-stack **MERN** (MongoDB, Express.js, React.js, Node.js) web application built for engineering teams to log, triage, filter, and resolve production bugs and incidents in real time.

---

## Problem Statement

Small engineering and DevOps teams often track bugs across scattered chat messages or spreadsheets, making it hard to see which services are impacted, which incidents are **Critical**, and what is currently **Open** vs. **In Progress**. DevPulse provides a focused, lightweight incident board with instant status updates, severity tagging, and live summary metrics.

---

## Features & Functionality

- **Incident Reporting (Create):** Log incidents with title, affected service/module, severity (`Low`, `Medium`, `High`, `Critical`), status (`Open`, `In Progress`, `Resolved`), reporter name, and description.
- **Live Summary Dashboard:** Real-time counts for Total Incidents, Open, In Progress, and Critical (Active) issues.
- **Search & Multi-Filter:** Search by keyword across title, service, and description, and filter by Status and Severity.
- **Quick Triage & Editing (Update):** Change incident status directly from the card or edit all fields in a modal.
- **Delete with Confirmation:** Safely remove resolved or duplicate incidents.
- **Validation & Error Handling:** Client-side form validation plus server-side Mongoose schema validation and centralized Express error middleware.

---

## Technologies Used

- **Frontend:** React 18, Vite, CSS3
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Testing:** Node.js built-in test runner (`node:test`, `node:assert`)

---

## Application Architecture

```text
devpulse/
├── client/                  # React + Vite frontend
│   ├── src/
│   │   ├── components/      # StatsBar, FilterBar, IncidentForm, IncidentCard
│   │   ├── services/api.js  # Centralized fetch wrapper & error parser
│   │   ├── App.jsx          # Main state & workflow orchestration
│   │   └── index.css        # Responsive dark UI styles
│   └── vite.config.js       # Proxies /api requests to backend
└── server/                  # Express + MongoDB backend (MVC)
    ├── config/db.js         # MongoDB connection helper
    ├── models/Incident.js   # Mongoose schema, enums, & indexes
    ├── controllers/         # Request/response & query logic
    ├── routes/              # REST API routes (/api/incidents)
    ├── middleware/          # 404 & centralized error handler
    ├── tests/               # API & schema validation tests
    ├── app.js               # Express app factory
    └── server.js            # Server entrypoint
```

### API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Health check |
| `GET` | `/api/incidents` | List incidents (supports `?status=`, `?severity=`, `?search=`) + summary stats |
| `GET` | `/api/incidents/:id` | Get a single incident by ID |
| `POST` | `/api/incidents` | Create a new incident |
| `PATCH` | `/api/incidents/:id` | Update an incident (partial updates supported) |
| `DELETE` | `/api/incidents/:id` | Delete an incident |

---

## Setup & Installation

### Prerequisites
- Node.js (v18+ recommended)
- MongoDB (local MongoDB Community Server or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster)

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/devpulse.git
cd devpulse
```

### 2. Configure & Install Backend
```bash
cd server
npm install
cp .env.example .env
```
Edit `server/.env` and set your `MONGO_URI` (local or MongoDB Atlas connection string):
```env
PORT=5050
MONGO_URI=mongodb://127.0.0.1:27017/devpulse
CLIENT_ORIGIN=http://localhost:5173
```

### 3. Install Frontend
```bash
cd ../client
npm install
```

---

## Running the Application

1. **Start the Backend (Terminal 1):**
   ```bash
   cd server
   npm run dev
   ```
   API will run on `http://localhost:5050`.

2. **Start the Frontend (Terminal 2):**
   ```bash
   cd client
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

3. **Run Backend Tests:**
   ```bash
   cd server
   npm test
   ```

---

## Screenshots / Demonstration

![DevPulse Dashboard](./docs/dashboard.png)

![Create Incident Modal](./docs/create-modal.png)

![Filtered Incident View](./docs/filtered-view.png)

---

## AI Development Experience (Code0)

> **TODO before submitting:** Open this project in VS Code with the **Code0** extension (`frigga.code0`) and complete 3–5 real tasks (e.g., explaining code relationships, adding a feature, debugging, or writing a test), then replace the placeholders below with what you actually observed and verified.

1. **Codebase & Architecture Understanding**
   - **Goal:** *(e.g., Used Code0 to trace how `/api/incidents` requests flow from `client/src/services/api.js` to `server/controllers/incidentController.js`.)*
   - **How Code0 helped:** *(Describe what Code0 explained.)*
   - **Independently verified:** *(What you checked manually in the files/terminal.)*
   - **Outcome:** *(Result.)*

2. **Validation & Error Handling Review**
   - **Goal:** *(e.g., Asked Code0 to review Mongoose validation and `errorHandler.js` for edge cases like invalid ObjectIds.)*
   - **How Code0 helped:** *(Describe.)*
   - **Independently verified:** *(Tested with an invalid ID like `/api/incidents/123` and verified 400 JSON response.)*
   - **Outcome:** *(Result.)*

3. **Component / Feature Enhancement**
   - **Goal:** *(e.g., Used Code0 to assist with adding or refactoring a UI/API feature.)*
   - **How Code0 helped:** *(Describe.)*
   - **Independently verified:** *(Tested in browser & `npm run build`.)*
   - **Outcome:** *(Result.)*

---

## Known Limitations

- No user authentication/login yet (`reporter` is currently a free-text field).
- No real-time WebSocket updates across multiple open browser tabs (requires manual refresh or action trigger).
- Search uses MongoDB regex matching, which is best suited for small-to-medium datasets rather than full-text search at scale.
