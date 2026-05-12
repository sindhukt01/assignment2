# Authentication & Authorization System

## 1. Project Overview

This project is a secure backend system developed for a learning platform using Node.js, Express.js, MongoDB, JWT, and bcrypt.

The system implements:

- User Authentication
- Role-Based Authorization
- Protected Routes
- Secure Password Hashing
- JWT Token Verification

The application supports two types of users:

- Admin
- Student

---

# 2. Features

## User Registration
- Users can create an account
- Email must be unique
- Passwords are securely hashed using bcrypt

## User Login
- Users can log in using email and password
- JWT token is generated after successful login

## Authentication
- Protected routes require a valid JWT token
- Unauthorized requests are rejected

## Authorization
### Admin Permissions
- View all users
- Delete any user
- Access all student data

### Student Permissions
- View own profile
- Update own profile
- Cannot access other users' data

---

# 3. Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Token)
- bcryptjs
- dotenv
- nodemon

---

# 4. Project Structure

```txt
project/
│
├── config/
│   └── db.js
│
├── controllers/
│   └── authController.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── roleMiddleware.js
│
├── models/
│   └── User.js
│
├── routes/
│   └── authRoutes.js
│
├── .env
├── server.js
├── package.json
└── README.md