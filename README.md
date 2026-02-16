📝 README.md
# Full Stack Blogging Platform

A complete full-stack blogging platform built using React, Node.js, Express, and MongoDB-ready architecture with JWT authentication and protected routes.

---

## 🚀 Features

- User Registration & Login
- JWT Authentication
- Protected Routes
- Blog CRUD Operations
- React Frontend connected to Express Backend
- REST API Architecture
- Axios for API communication

---

## 🏗️ Tech Stack

### Frontend
- React.js
- React Router DOM
- Axios

### Backend
- Node.js
- Express.js
- JWT (JSON Web Tokens)
- bcryptjs

### Database
- MongoDB-ready structure (in-memory storage used for development)

---

## 📂 Project Structure

blog-platform/
│
├── backend/
│ ├── server.js
│ ├── src/
│ │ ├── controllers/
│ │ ├── routes/
│ │ ├── middleware/
│ │ ├── models/
│ │ └── config/
│
├── frontend/
│ ├── src/
│ │ ├── App.js
│ │ ├── Login.js
│ │ ├── Register.js
│ │ ├── Dashboard.js
│
└── README.md


---

## 🔐 Authentication Flow

1. User registers with name, email, password
2. Password is hashed using bcrypt
3. On login, JWT token is generated
4. Token is stored in localStorage
5. Protected routes verify token via Authorization header

Authorization header format:

Authorization: Bearer <token>


---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|------------|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/blogs | Get all blogs |
| POST | /api/blogs | Create blog (Protected) |
| PUT | /api/blogs/:id | Update blog (Protected) |
| DELETE | /api/blogs/:id | Delete blog (Protected) |

---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository

git clone <your-repository-url>
cd blog-platform


---

### 2️⃣ Backend Setup

cd backend
npm install
npx nodemon


Runs on:

http://localhost:5000


---

### 3️⃣ Frontend Setup

cd frontend
npm install
npm start


Runs on:

http://localhost:3000


---

## 🔄 Frontend-Backend Communication

Frontend uses Axios to communicate with backend:

```js
axios.post("http://localhost:5000/api/auth/login", {
  email,
  password
});
Protected request example:

axios.post(
  "http://localhost:5000/api/blogs",
  { title, content },
  { headers: { Authorization: `Bearer ${token}` } }
);
🔐 Security
Password hashing using bcrypt

JWT token verification middleware

Protected API routes

🚀 Deployment Strategy
Backend
Deploy on Render / Railway

Use environment variables for secrets

Frontend
Deploy on Vercel / Netlify

Connect to deployed backend URL

📸 Screenshots
(Add screenshots here in your GitHub repo)

Login Page

Register Page

Dashboard

Blog Creation

Backend Running

