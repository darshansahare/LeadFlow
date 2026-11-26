# <div align="center"> <img src="https://api.iconify.design/lucide/kanban.svg?color=%234F46E5" width="28" height="28" align="absmiddle" alt="LeadFlow" /> LeadFlow - Lead Management System (Mini CRM) </div>

<br/>
LeadFlow is a Lead Management System that allows a business to manage potential customers, track lead status and organize follow ups. 

<p align="center">
  <a href="https://leadflow-ds.vercel.app/"><strong>Live Demo</strong></a> ·
  <a href="https://leadflow-dfqg.onrender.com/api/health"><strong>API Health</strong></a> ·
  <a href="#getting-started"><strong>Run Locally</strong></a>
</p>
<br />
<p align="center">
  <img src="https://img.shields.io/badge/Frontend-React_Vite-111827?style=for-the-badge&logo=react&logoColor=38BDF8" alt="Frontend React Vite" />
  <img src="https://img.shields.io/badge/Backend-Node.js-111827?style=for-the-badge&logo=nodedotjs&logoColor=4ADE80" alt="Backend Node.js" />
  <img src="https://img.shields.io/badge/API-Express-111827?style=for-the-badge&logo=express&logoColor=E2E8F0" alt="API Express" />
  <img src="https://img.shields.io/badge/Database-MongoDB_Atlas-111827?style=for-the-badge&logo=mongodb&logoColor=22C55E" alt="Database MongoDB Atlas" />
  <img src="https://img.shields.io/badge/Auth-JWT-111827?style=for-the-badge&logo=jsonwebtokens&logoColor=818CF8" alt="Auth JWT" />
</p>

---
## Overview

Managing potential customers across spreadsheets and scattered notes can make follow-ups difficult and lead status tracking inefficient.

LeadFlow brings the entire process into one workspace. Users can create and manage leads, update pipeline stages, search records, and track follow-up information through a responsive dashboard.

### Features

- **Lead Management** — Create, edit, view, and delete leads.
- **Sales Pipeline** — Organize leads by their current status.
- **Dashboard Metrics** — View summary statistics of the lead pipeline.
- **Search & Filtering** — Find leads using search and status filters.
- **Authentication** — Register and log in with JWT-based authentication.
- **Protected Routes** — Restrict dashboard and lead management access to authenticated users.
- **Demo Access** — Explore the application through a pre-configured demo account.
- **Responsive UI** — Access the application across different screen sizes.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite |
| Styling | Bootstrap 5 |
| Backend | Node.js |
| Database | MongoDB Atlas |
| Authentication | JSON Web Tokens (JWT) |
| HTTP Client | Axios |
| Frontend Deployment | Vercel |
| Backend Deployment | Render |

---

## Application Preview

**1. Login Page (/login)**
<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/9a6fe18b-6a22-457f-9ede-b490376cb764" />
**2. Register Page (/register)**
<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/d1220c09-e196-4074-93c5-924d570ad81e" />
**3. Main Page (/)**
<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/1a7c707e-af23-4f07-a504-1092041c7ac3" />

---

### Request Flow

1. The user interacts with the React frontend.
2. Axios sends HTTP requests to the Express backend.
3. Authentication middleware validates the JWT for protected endpoints.
4. Express processes the request and interacts with MongoDB through Mongoose.
5. The API returns a JSON response to the frontend.

---

## Getting Started

Follow these steps to run LeadFlow locally.

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or a local MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/darshansahare/LeadFlow.git
cd LeadFlow
```

### 2. Setup the Backend

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_secret
```

Start the backend server:

```bash
npm run dev
```

If your backend uses a different development script, use the script defined in its `package.json`.

### 3. Setup the Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a frontend `.env` file:

```env
VITE_API_URL=http://localhost:5000
```

Start the development server:

```bash
npm run dev
```

The frontend will be available at the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

---

## Demo Account

Explore LeadFlow using the demo account available on the login page.

| Field | Value |
|---|---|
| Email | `demo@leadflow.com` |
| Password | `password#123` |

The demo account provides quick access to the application without requiring registration.

---

## Deployment

LeadFlow is deployed using separate hosting services for the frontend and backend.

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend API | Render |
| Database | MongoDB Atlas |

### Production URLs

- **Frontend:** [Live Application](https://leadflow-ds.vercel.app/)
- **Backend:** [Render API](https://leadflow-dfqg.onrender.com)
- **Health Check:** [API Health Endpoint](https://leadflow-dfqg.onrender.com/api/health)

> The backend is hosted on Render's free tier and may take approximately 30–50 seconds to respond to the first request after inactivity.

---

## Security

- Password-based authentication.
- JWT-based authentication for protected routes.
- Token-based authorization for lead operations.
- Backend authentication middleware.
- Environment variables for sensitive configuration.
- Separation of frontend and backend responsibilities.

---
<p align="center"><sub>Built to make lead tracking and follow-ups simpler.</sub></p>
