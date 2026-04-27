# 💰 Expense Tracker App (React Native + Node.js + MongoDB)

A full-stack mobile application to track daily expenses with user authentication, expense management, and category-wise insights.

---

## 🚀 Features

* 🔐 User Authentication (JWT आधारित Login/Register)
* ➕ Add Expense (amount, category, date)
* ✏️ Edit & Delete Expenses
* 📊 Dashboard with category-wise summary
* 🔄 Real-time API integration
* ⚠️ Error handling & loading states

---

## 🛠️ Tech Stack

### 📱 Frontend

* React Native (Expo)
* React Navigation
* Axios
* AsyncStorage

### 🌐 Backend

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT Authentication
* Bcrypt.js

---

## 📂 Project Structure

```
expense-tracker/
│
├── frontend/        # React Native App (Expo)
│   ├── src/
│   │   ├── screens/
│   │   ├── navigation/
│   │   └── services/
│
├── backend/         # Node.js API
│   ├── routes/
│   ├── models/
│   └── controllers/
```

---

## ⚙️ Setup Instructions

### 🔹 1. Clone Repository

```
git clone https://github.com/YOUR_USERNAME/expense-tracker.git
cd expense-tracker
```

---

### 🔹 2. Backend Setup

```
cd backend
npm install
npm start
```

👉 Server runs on:

```
http://localhost:5000
```

---

### 🔹 3. Frontend Setup

```
cd frontend
npm install
npm start
```

👉 Open in mobile using **Expo Go** app
👉 Scan QR code (same WiFi required)

---

## 🔑 Environment Variables

Create a `.env` file in backend:

```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

---

## 📡 API Endpoints

### 🔐 Auth

* POST `/api/auth/register`
* POST `/api/auth/login`

### 💰 Expenses

* GET `/api/expenses`
* POST `/api/expenses`
* PUT `/api/expenses/:id`
* DELETE `/api/expenses/:id`

### 📊 Dashboard

* GET `/api/expenses/summary`

---

## 📸 Screenshots

*Add your app screenshots here*

---

## 🧠 Key Highlights

* Clean and modular folder structure
* Proper API handling with Axios
* JWT-based secure authentication
* Mobile-first UI design
* Error & edge-case handling

---

## 👩‍💻 Author

**Sanjana Yadav**
Frontend Developer | MERN Stack Enthusiast

---

## ⭐ Conclusion

This project demonstrates full-stack development skills including mobile app development, backend API creation, database integration, and authentication mechanisms.

---

⭐ If you like this project, feel free to give it a star!
