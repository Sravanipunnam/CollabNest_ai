# CollabNest AI

AI-powered collaboration and productivity platform for students, project teams, startups, developers, and small organizations.

Built with the **MERN stack** (MongoDB, Express, React, Node) + **Gemini AI**.

---

## Features

- JWT authentication (signup / login / logout) with bcrypt password hashing
- Protected routes (frontend + backend middleware)
- User profile management
- Workspaces: create / edit / delete / invite members
- Tasks: create / assign / set priority, deadline, status (CRUD)
- Kanban-style task board (To Do / In Progress / Done)
- Dashboard analytics (task counts, completion rate, upcoming deadlines)
- AI Assistant powered by **Google Gemini** (productivity suggestions, task breakdown, summaries)
- Responsive dashboard layout with mobile-friendly navigation
- Clean modern SaaS-style UI

---

## Project Structure

```
collabnest-ai/
├── backend/                 # Express + Mongoose API
│   ├── config/              # DB connection
│   ├── controllers/         # Route handlers
│   ├── middleware/          # JWT auth, error handling
│   ├── models/              # Mongoose schemas
│   ├── routes/              # Express routes
│   ├── utils/               # Helpers (Gemini client, JWT)
│   ├── server.js
│   ├── .env.example
│   └── package.json
└── frontend/                # React + React Router (Vite)
    ├── src/
    │   ├── components/
    │   ├── context/         # AuthContext
    │   ├── pages/           # Landing, Auth, Dashboard, Workspaces, Tasks, Assistant, Profile
    │   ├── services/        # axios API client
    │   └── styles/          # CSS
    ├── .env.example
    └── package.json
```

---

## Prerequisites

- Node.js >= 18
- MongoDB (local install or MongoDB Atlas)
- Google Gemini API key — https://aistudio.google.com/app/apikey

---

## Setup

### 1. Backend

```bash
cd backend
cp .env.example .env
# fill in MONGO_URI, JWT_SECRET, GEMINI_API_KEY
npm install
npm run dev
```

Backend runs on `http://localhost:5000`.

### 2. Frontend

```bash
cd frontend
cp .env.example .env
# VITE_API_URL=http://localhost:5000/api
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`.

---

## Environment Variables

### backend/.env
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/collabnest
JWT_SECRET=replace_with_a_long_random_string
JWT_EXPIRES_IN=7d
GEMINI_API_KEY=your_google_gemini_api_key
CLIENT_URL=http://localhost:5173
```

### frontend/.env
```
VITE_API_URL=http://localhost:5000/api
```

---

## API Routes

| Method | Endpoint                          | Auth | Description              |
|--------|-----------------------------------|------|--------------------------|
| POST   | /api/auth/signup                  | —    | Register                 |
| POST   | /api/auth/login                   | —    | Login                    |
| GET    | /api/auth/me                      | ✓    | Current user             |
| PUT    | /api/users/profile                | ✓    | Update profile           |
| GET    | /api/workspaces                   | ✓    | List my workspaces       |
| POST   | /api/workspaces                   | ✓    | Create workspace         |
| GET    | /api/workspaces/:id               | ✓    | Get workspace            |
| PUT    | /api/workspaces/:id               | ✓    | Update workspace         |
| DELETE | /api/workspaces/:id               | ✓    | Delete workspace         |
| POST   | /api/workspaces/:id/members       | ✓    | Add member by email      |
| GET    | /api/tasks/workspace/:workspaceId | ✓    | List tasks in workspace  |
| POST   | /api/tasks                        | ✓    | Create task              |
| PUT    | /api/tasks/:id                    | ✓    | Update task              |
| DELETE | /api/tasks/:id                    | ✓    | Delete task              |
| POST   | /api/ai/chat                      | ✓    | Gemini AI assistant      |

---

## Deployment

- **Backend**: Render, Railway, Fly.io, or any Node host. Set env vars in dashboard.
- **Frontend**: Vercel, Netlify. Set `VITE_API_URL` to the deployed backend URL.
- **Database**: MongoDB Atlas free tier.

---

## License

MIT — built as a full-stack developer portfolio project.
