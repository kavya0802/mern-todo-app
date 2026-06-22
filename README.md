# Workspace Tasks (MERN Stack)

A modern, responsive, and glassmorphic To-Do web application built using the MERN stack (MongoDB, Express, React, and Node.js). The application features a sleek dark mode design, subtle animations, task statistics, and smooth user interactions.

## Features

- **Add & Delete Tasks**: Easily manage your daily tasks.
- **Toggle Task Status**: Check/uncheck tasks with smooth visual transitions.
- **Task Analytics**: Real-time progress bar showing the percentage of completed tasks.
- **Filter Tabs**: Categorize your tasks by *All*, *Active*, and *Completed*.
- **Dynamic Notifications**: Elegant toast notifications for actions like task creation, completion, and deletion.
- **Secure Backend**: Configured with `dotenv` to keep database credentials safe.

---

## Project Structure

```
mern-todo-app/
├── backend/          # Express API & MongoDB connection
│   ├── config/       # Database config & custom DNS resolution
│   ├── models/       # Mongoose Schemas (Todo)
│   ├── routes/       # Express Router endpoints
│   ├── .env          # Environment variables (Ignored in Git)
│   └── server.js     # Entry point
└── frontend/         # React client (Vite)
    ├── src/          # React components, styles, & state
    └── vite.config.js
```

---

## Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed.

### 1. Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `backend` folder:
   ```env
   PORT=5001
   MONGO_URI=mongodb+srv://<username>:<password>@cluster0.wi9heo5.mongodb.net/todoapp?retryWrites=true&w=majority
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```
   *The server will run on `http://localhost:5001`.*

### 2. Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the frontend development server:
   ```bash
   npm run dev
   ```
   *The client will start on `http://localhost:5173` or `http://localhost:5174`.*

---

## Technologies Used

- **Frontend**: React (Hooks, CSS3 Transitions, Axios, Vite)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas (Mongoose)
- **Styling**: Modern CSS3 (Glassmorphism, CSS variables, keyframe animations)
