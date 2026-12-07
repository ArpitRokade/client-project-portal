# Multi-Tenant B2B Client & Project Portal

Full-stack B2B portal with JWT Auth, Multi-tenant isolation, RBAC and Invite Code system.

## Tech Stack
React, Vite, Styled-Components, Node.js, Express, MongoDB, JWT, bcryptjs

## Features
- Register -> Success Popup -> Login flow
- JWT Auth (15m Access Token + 7d Refresh Token)
- Multi-tenant isolation via req.user.organizationId
- Role-Based Access Control - Admin / Member / Client (checkAuth + checkAdmin)
- Invite Code System - Org Creator = Admin, Invite Code Join = Member
- Invite Code stays same until Admin regenerates it
- Invite Code alone cannot make Admin, Role change needs Admin token
- Projects + Tasks CRUD, Stats Dashboard, Dark Mode

## How to Run
### Backend
```bash
cd backend
npm install
npm start