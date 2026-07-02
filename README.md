# JWT Authentication System

A simple Role-Based Authentication System built using the MERN stack with JWT authentication.

**DEPLOYED LINK**: https://auth-frontend-psi-sandy.vercel.app/
**GitHub LINK**: https://github.com/Shivam20202/Auth-System

## Features

- User Registration
- User Login
- JWT Authentication
- Role-Based Authorization (User, Manager, Admin)
- Protected Routes
- Responsive Dashboard UI
- MongoDB Atlas Integration

## Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- React Router DOM
- Axios

### Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- bcryptjs

## Installation

### Backend

```bash
cd backend
npm install
npm start
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Environment Variables

Create a `.env` file inside the **backend** folder.

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

Create a `.env` file inside the **frontend** folder.

```env
VITE_API_URL=YOUR_RENDER_BACKEND_URL
```

> **Note:** The frontend uses the backend URL from the `VITE_API_URL` environment variable. Update it with your deployed Render backend URL before running or deploying the frontend.

## Folder Structure

```
project/
│
├── backend/
└── frontend/
```

## Deployment

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

## Demo

- Frontend: *Add your Vercel URL here*
- Backend: Configured through the `VITE_API_URL` environment variable in the frontend.

## Author

Shivam Pandey