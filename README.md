# Multi-Tenant B2B Client & Project Portal

A full-stack multi-tenant B2B portal where each organization has its own isolated workspace. Users can register with an Invite Code, manage Projects & Tasks, and Admins can control roles and regenerate invite codes.

Built with **React + Vite + Styled-Components** on frontend and **Node.js + Express + MongoDB + JWT** on backend.

🔗 **Live Demo:** Add your deployed link here  
🔗 **GitHub:** [https://github.com/ArpitRokade/client-project-portal](https://github.com/ArpitRokade/client-project-portal)

---

## ✨ Features

### 🔐 Authentication & Security
- Register → Success Popup → Go to Login → Login flow (No auto-login)
- JWT Auth — 15 min Access Token + 7 day Refresh Token
- Password hashing with `bcryptjs`
- Token stored in `localStorage`, sent as `Authorization: Bearer <token>`

### 🏢 Multi-Tenant Isolation
- Every user belongs to one `organizationId`
- All Projects / Tasks queries use `req.user.organizationId`
- User of Org A **cannot** see data of Org B

### 👥 Role-Based Access Control (RBAC)
- Roles: `Admin` / `Member` / `Client`
- `checkAuth` — Checks if token is valid
- `checkAdmin` — Checks if `role === Admin`
- DELETE Project / Task — Only Admin (Member gets `403 - Admin only`)
- Role Change `PATCH /api/users/:id/role` — Only Admin

### ✉️ Invite Code / Secret Code System
- Every Organization gets a unique `inviteCode` on creation (e.g. `GPVV7S`)
- **Org Creator = Admin** — Who creates Org, becomes Admin
- **Invite Code Joiner = Member** — Who joins via Invite Code, becomes Member
- Invite Code **stays same** until Admin regenerates it
- Invite Code alone **cannot** make Admin — Backend always sets `Member` for invite join
- Role change needs Admin token, not Invite Code
- Admin can regenerate Invite Code: `PATCH /api/organizations/:id/regenerate-invite`

### 📊 Dashboard & UX
- Top Bar shows `Hi, Name • Role` + Logout
- Stats Bar — Total Projects | Total Tasks | Completed Tasks
- Projects + Tasks CRUD with Status change (Todo / In Progress / Completed)
- Dark Mode Toggle — 🌙 Dark / ☀️ Light (Full app: TopBar, Stats, Projects, Tasks, Login, ErrorBanner)
- Professional Error Banner with dismiss button

---

## 🛠️ Tech Stack

**Frontend:** React, Vite, styled-components  
**Backend:** Node.js, Express, Mongoose  
**Database:** MongoDB Atlas  
**Auth:** jsonwebtoken, bcryptjs  
**Testing:** Bruno, VS Code, PowerShell

---

## 📁 Project Structure

```text
client-project-portal/
├── backend/
│   ├── db.js
│   ├── server.js
│   ├── .env
│   ├── middleware/
│   │   ├── checkAuth.js
│   │   └── checkAdmin.js
│   ├── models/
│   │   ├── Organization.js
│   │   ├── User.js
│   │   ├── Project.js
│   │   └── Task.js
│   └── routes/
│       ├── authRoutes.js
│       ├── orgRoutes.js
│       ├── userRoutes.js
│       ├── projectRoutes.js
│       └── taskRoutes.js
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── components/
│   │       ├── ErrorBanner.jsx
│   │       ├── ProjectSection.jsx
│   │       └── TaskSection.jsx
│   └── vite.config.js
├── README.md
└── .gitignore
```

---

## 🚀 How to Run

### 1. Clone Repo

```bash
git clone https://github.com/ArpitRokade/client-project-portal.git
cd client-project-portal
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create `.env` in `backend/`:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_jwt_secret
JWT_REFRESH_SECRET=your_jwt_refresh_secret
```

Run backend:

```bash
npm start
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```
