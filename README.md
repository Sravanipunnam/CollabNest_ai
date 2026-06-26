# 🚀 CollabNest AI

> An AI-powered Team Collaboration and Productivity Platform built using the MERN Stack with Google Gemini AI.

🌐 **Live Demo:** https://collab-nest-ai.vercel.app/

⚙️ **Backend API:** https://collabnest-ai.onrender.com

💻 **GitHub Repository:** https://github.com/Sravanipunnam/CollabNest_ai

---

# 📌 Overview

CollabNest AI is a modern project management and collaboration platform where teams can create workspaces, manage tasks, and improve productivity with the help of AI.

The application provides secure authentication, workspace management, task tracking, and an AI assistant powered by Google's Gemini API.

---

# ✨ Features

## 🔐 Authentication

- User Registration
- Secure Login
- JWT Authentication
- Password Hashing using bcrypt
- Protected Routes

---

## 👥 Workspace Management

- Create Workspace
- View Workspaces
- Manage Team Collaboration

---

## ✅ Task Management

- Create Tasks
- Update Tasks
- Delete Tasks
- Track Task Status

---

## 🤖 AI Assistant

Powered by Google Gemini API

- AI Task Suggestions
- Productivity Assistance
- Smart Responses

---

## 🎨 Responsive UI

- Mobile Friendly
- Modern Interface
- React + Vite
- Fast Performance

---

# 🛠 Tech Stack

## Frontend

- React.js
- Vite
- React Router
- Axios
- CSS

---

## Backend

- Node.js
- Express.js
- JWT
- bcryptjs
- Morgan
- CORS

---

## Database

- MongoDB Atlas
- Mongoose

---

## AI

- Google Gemini API

---

## Deployment

Frontend

- Vercel

Backend

- Render

Database

- MongoDB Atlas

---

# 📂 Project Structure

```
CollabNest_ai
│
├── frontend
│   ├── src
│   ├── public
│   ├── package.json
│   └── vite.config.js
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

# 🔄 Application Flow

```
User

↓

React Frontend

↓

Axios API Requests

↓

Express Backend

↓

JWT Authentication

↓

MongoDB Atlas

↓

Response to Frontend
```

---

# 🔐 Authentication Flow

```
Register

↓

Password encrypted using bcrypt

↓

User stored in MongoDB

↓

Login

↓

Password Verification

↓

JWT Token Generated

↓

Protected Routes
```

---

# 📦 API Endpoints

## Authentication

```
POST /api/auth/signup

POST /api/auth/login
```

---

## Users

```
GET /api/users
```

---

## Workspaces

```
GET /api/workspaces

POST /api/workspaces

PUT /api/workspaces/:id

DELETE /api/workspaces/:id
```

---

## Tasks

```
GET /api/tasks

POST /api/tasks

PUT /api/tasks/:id

DELETE /api/tasks/:id
```

---

## AI

```
POST /api/ai
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/Sravanipunnam/CollabNest_ai.git
```

---

## Backend Setup

```bash
cd backend

npm install
```

Create `.env`

```env
PORT=5000

MONGO_URI=YOUR_MONGODB_URI

JWT_SECRET=YOUR_SECRET

JWT_EXPIRES_IN=7d

GEMINI_API_KEY=YOUR_GEMINI_API_KEY

CLIENT_URL=http://localhost:5173
```

Run Backend

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd frontend

npm install
```

Create `.env`

```env
VITE_API_URL=http://localhost:5000/api
```

Run Frontend

```bash
npm run dev
```

---

# 🌍 Deployment

Frontend

- Vercel

Backend

- Render

Database

- MongoDB Atlas

---

# 📷 Screenshots

Add screenshots here.

Example:

```
Home Page

Login

Signup

Dashboard

Workspace

Task Management

AI Assistant
```

---

# 🎯 Future Enhancements

- Team Invitations
- Real-time Notifications
- File Uploads
- Calendar Integration
- Chat System
- Dark Mode
- Email Notifications
- Analytics Dashboard

---

# 👩‍💻 Author

**Sravani Punnam**

GitHub

https://github.com/Sravanipunnam

LinkedIn

https://www.linkedin.com/in/sravani-punnam-17241a291/

---

# ⭐ Support

If you like this project,

⭐ Star the repository.
