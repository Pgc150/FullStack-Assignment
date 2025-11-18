# 🛒 Store Rating System – Full Solution README

This project implements a **Store Listing & Rating System** with backend tables, APIs, and frontend UI built with **React + Zustand**. It also covers **User Signup Flow**, success/error UI, loading states, toasts, and authentication handling.

---

## 📌 **Problem Statement**

You needed to build:

### **1. Store Listings Page (Frontend)**

Each store card must display:

* Store Name
* Address
* Overall Rating
* User's Submitted Rating (if any)
* Option to submit a rating
* Option to modify/update their rating

### **2. Ratings Table (Backend)**

A database table that stores:

* User ID
* Store ID
* Rating value
* Created/Updated timestamps

### **3. Store Table (Backend)**

A store table with:

* Store Name
* Address
* Overall Rating (calculated)
* Owner/Admin role support

### **4. Signup Page Enhancements**

* Beautiful success/error UI
* Loading spinner during API call
* Toast for "Signup successful" or any error
* Redirect to login after signup
* Zustand store for authentication

---

## 🗂️ **Database Structure**

### **User Table (already provided)**

```
user2(
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(150) UNIQUE,
  address TEXT NOT NULL,
  password TEXT NOT NULL,
  role VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
```

### **Store Table**

```
CREATE TABLE IF NOT EXISTS store (
  id SERIAL PRIMARY KEY,
  store_name VARCHAR(200) NOT NULL,
  address TEXT NOT NULL,
  owner_id INTEGER REFERENCES user2(id),
  overall_rating DECIMAL(3,2) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### **Store Ratings Table**

```
CREATE TABLE IF NOT EXISTS store_ratings (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES user2(id),
  store_id INTEGER REFERENCES store(id),
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🧩 **Backend API Endpoints**

### **POST /signup**

Creates a new user with hashed password.

### **GET /stores**

Fetch all stores with overall rating.

### **POST /rate-store**

User submits/updates rating for a store.

### **GET /rating/:storeId/:userId**

Fetch user's rating for a store.

---

## 🎨 **Frontend (React + Zustand)**

### **Authentication Store**

Handles:

* `user`
* `token`
* `isAuthenticated`
* `login()` / `logout()` / `signup()` actions

### **Signup Page Features**

* Form state handling
* Toast notifications (success/error)
* Loader while API request is pending
* Redirect to login on success

### **Store UI Page**

Each store card contains:

* Store details
* Stars UI to rate store
* If rating exists → prefilled star
* Update rating option
* Zustand state sync

---

## 🧮 **Overall Rating Calculation (Backend Logic)**

Each time a rating is added/updated:

```
overall_rating = AVG(rating) FROM store_ratings WHERE store_id = ?
```

Stored in `store.overall_rating` for fast read.

---

## 🚀 **How Everything Works Together**

1. User signs up → toast + redirect
2. User logs in → Zustand stores token
3. Store listing is fetched
4. User can rate or update rating
5. Rating updates backend and store's overall rating recalculates
6. UI updates instantly

---

## 📦 **Tech Stack**

* **Frontend:** React, Zustand, Lucide Icons, Tailwind
* **Backend:** Node.js, Express.js
* **Database:** Neon/PostgreSQL
* **Auth:** JWT + httpOnly cookies

---

## 📁 Project Structure

```
backend/
  ├── Controller/
  ├── Routes/
  ├── config/
  └── index.js
frontend/
  ├── src/store/authStore.js
  ├── pages/SignupPage.jsx
  ├── pages/StoresPage.jsx
  └── components/StoreCard.jsx
```

---

## ✨ Final Notes

This README covers **entire solution setup end-to-end**:

* Database tables
* Backend API
* Frontend UI
* Zustand integration
* UX improvements (loading, toast, redirect)

If you want, I can also generate:
✔ Full backend code (controller + routes)
✔ Full frontend React components
✔ ER diagram for these tables
✔ API documentation in Swagger-style

Just tell me! 🚀
