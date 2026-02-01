# Task Management Web Application

A professional full-stack task management application developed as part of the Global Trend Full Stack Development Internship assessment. This application enables users to securely create accounts, log in, and manage tasks with features like status filtering and responsive design.

---

## Features

### Core Functionality
- **Frontend:** Responsive UI built with React (Vite) and modern CSS (Teal & Slate professional theme).
- **Backend:** Robust REST API using Node.js and Express.js.
- **Database:** Persistent data storage using MongoDB.
- **Task Management:** Full Create, Read, Update, and Delete (CRUD) functionality.
- **Task Fields:** Title, Description, and dynamic Status updates.

### Additional Features
- **Authentication:** Secure Login and Signup functionality using JWT (JSON Web Tokens).
- **Filtering:** Filter tasks by status (All, Pending, In Progress, Completed).
- **Deployment:** Configured for deployment on Vercel (Frontend) and Render (Backend).
- **Enhanced UX:** Loading states, error handling, auto-focus, and "Autofill" on registration.

---

## Tech Stack

- **Frontend:** React.js, Vite, Axios, CSS3 (Custom Properties)
- **Backend:** Node.js, Express.js, Mongoose, CORS, Dotenv
- **Database:** MongoDB (Atlas)
- **Tools:** Git, GitHub, VS Code

---

## Setup & Installation

Follow these steps to run the project locally:

### Prerequisites
- Node.js installed on your machine.
- A MongoDB connection string (from MongoDB Atlas or a local instance).

### 1. Clone the Repository
```bash
git clone https://github.com/vaibhavi466/task-manager-app.git
cd task-manager-app
```

### 2. Backend Setup (Server)
1. Navigate to the `server` folder and install dependencies:
   ```bash
   cd server
   npm install
   ```
2. Create a `.env` file in the `server` directory with the following variables:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string_here
   JWT_SECRET=your_secret_key_here
   ```
3. Start the backend server:
   ```bash
   npm run dev
   ```
   The server should run on `http://localhost:5000`.

### 3. Frontend Setup (Client)
1. Open a new terminal, navigate to the `client` folder, and install dependencies:
   ```bash
   cd client
   npm install
   ```
2. Create a `.env` file in the `client` directory:
   ```env
   VITE_API_URL=http://localhost:5000
   ```
3. Start the frontend application:
   ```bash
   npm run dev
   ```
   The app should run on `http://localhost:5173`.

---

## API Endpoints

### Authentication
- **POST** `/api/auth/register` - Create a new user account (No authentication required).
- **POST** `/api/auth/login` - Login and receive a JWT token (No authentication required).

### Tasks
- **GET** `/api/tasks` - Fetch all tasks for the logged-in user (Authentication required).
- **POST** `/api/tasks` - Create a new task (Authentication required).
- **PUT** `/api/tasks/:id` - Update task status or details (Authentication required).
- **DELETE** `/api/tasks/:id` - Delete a task (Authentication required).

---

## Deployment

### Live Demo Links
- **Frontend (Vercel):** https://task-manager-app-alpha-sooty.vercel.app
- **Backend (Render):** https://task-manager-api-nv87.onrender.com
---

## Author

**Vaibhavi Agrawal**  
Full Stack Developer Intern Applicant  
