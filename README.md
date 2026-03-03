# Task4
 

## 🔗 TASK 4 – Frontend & Backend Integration

### 👩‍💻 Developed By:

**Asha Patil**

---

## 📌 Project Title

Full Stack Authentication System (Frontend + Node.js Backend)

---

## 📝 Description 

This project demonstrates complete **Frontend & Backend Integration** using:

* HTML
* CSS
* JavaScript (Fetch API)
* Node.js
* Express.js

The application allows a user to:

* Login using a username and password
* Send login credentials to the backend
* Backend verifies user data
* Frontend displays success or error message

This project demonstrates how frontend communicates with backend APIs and handles asynchronous responses.

---

## 🎯 Objective

* Connect frontend with backend API
* Send HTTP requests using Fetch API
* Handle JSON responses
* Implement error handling
* Understand full stack application flow

---

## 🔄 Application Flow

Login Form (Frontend)
⬇
Fetch API sends POST request
⬇
Node.js backend receives request
⬇
Backend validates credentials
⬇
Response sent back to frontend
⬇
Frontend displays success/error message

---

## 🛠️ Technologies Used

### Frontend

* HTML5
* CSS3
* JavaScript
* Fetch API

### Backend

* Node.js
* Express.js
* CORS
* JSON Middleware

---

## 📂 Project Structure

```id="rtg9ab"
fullstack-auth/
│
├── Backend/
│   ├── server.js
│   ├── package.json
│
└── Frontend/
    ├── index.html
    ├── dashboard.html
    ├── style.css
    └── script.js
```

---

## 🚀 Features

✔ Login Form
✔ API Integration
✔ JSON Data Handling
✔ Error Handling
✔ Success Message Display
✔ Redirect to Dashboard

---

## ⚙️ How to Run the Project

### 🟢 Step 1 — Install Backend Dependencies

Open terminal inside the **Backend** folder:

```bash id="cd92mx"
cd Backend
```

Install required packages:

```bash id="xj82kq"
npm install express cors
```

---

### 🟢 Step 2 — Start the Backend Server

```bash id="lo20zt"
node server.js
```

If successful, you will see:

```
Server running on http://localhost:5000
```

---

### 🟢 Step 3 — Run the Frontend

Go to the **Frontend** folder and open:

```
index.html
```

OR use Live Server in VS Code.

---

## 🌐 API Endpoint Used

### POST /login

**Request Body (JSON):**

```json id="g8m12s"
{
  "username": "asha",
  "password": "123456"
}
```

**Success Response:**

```json id="lm4x0p"
{
  "success": true,
  "message": "Login successful"
}
```

**Error Response:**

```json id="rp9z3a"
{
  "success": false,
  "message": "Invalid username or password"
}
```

---

## 📚 What I Learned

* How to build REST API using Express
* How frontend sends POST request using Fetch
* Handling asynchronous JavaScript
* Working with JSON data
* Managing CORS issues
* Connecting frontend and backend

---

## ⚠️ Current Limitation

* Uses fake in-memory database
* No password encryption
* No JWT authentication

---

## 🔮 Future Improvements

* Add Signup API
* Connect MySQL / MongoDB
* Add bcrypt password hashing
* Implement JWT authentication
* Add protected routes

---

## 📌 Project Status

Completed – Frontend & Backend Integrated

---

⭐ This project demonstrates practical full stack development skills including API integration and asynchronous request handling.

```



