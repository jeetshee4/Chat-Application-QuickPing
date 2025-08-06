# ⚡ QuickPing - Real-Time Chat Application

**QuickPing** is a full-stack real-time chat application built using **React**, **Express.js**, **MongoDB**, **Cloudinary**, and **Socket.IO**. It offers seamless messaging with a modern user experience, including profile customization, media sharing, and real-time features like online status and unread message tracking.

---

## 🚀 Features

### 🔐 Authentication
- User **Sign Up** and **Login**
- Secure authentication using JWT (or session)
- Passwords encrypted using `bcrypt`

### 👤 User Profile Management
- Update **profile picture**, **name**, and **bio**
- Profile images are securely uploaded and stored via **Cloudinary**

### 💬 Real-Time Messaging
- One-to-one **real-time chat** using **Socket.IO**
- Automatically updates chat window without page refresh
- Shows **online/offline status** of users
- Displays **unread message count** for each conversation
- Supports sending and viewing **images**

### 🖼️ Media Sharing & View
- View all **images shared** in a conversation
- Clean and user-friendly image preview section when clicking on a user

---

## 🛠️ Tech Stack

### Frontend
- **React.js**
- Context API or Redux (for state management)
- Axios (for API communication)

### Backend
- **Node.js** with **Express.js**
- RESTful API design
- Socket.IO for real-time communication

### Database
- **MongoDB** (with Mongoose ODM)

### Cloud Storage
- **Cloudinary** (for storing profile pictures and media)

---

## 📦 Installation & Setup

### 1. Clone the repository

```bash
https://github.com/jeetshee4/Chat-Application-QuickPing