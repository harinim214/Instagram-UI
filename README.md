# 📸 Instagram UI Clone

A modern Instagram UI Clone built using **React (Vite)** and **JSON Server**.

This project replicates core Instagram features like:

- 🏠 Home Feed  
- 📖 Stories  
- 🔍 Search  
- 🌍 Explore  
- 🎬 Reels  
- 💬 Messages  
- ❤️ Notifications  
- ➕ Create Post  
- 👤 Profile  
- 💾 Save Post  
- ❤️ Like (Click + Double Click)  
- 💬 Comment System  
- 🌙 Dark Mode (UI Ready)  

---

# 🚀 Tech Stack

## Frontend
- React (Vite)
- React Router DOM
- Bootstrap Icons
- Custom CSS (Instagram-style UI)

## Backend (Mock API)
- JSON Server

---

# 📂 Project Structure

Instagram-UI/
│
├── db/
│ └── db.json
│
├── src/
│ ├── App.jsx
│ ├── Layout.jsx
│ ├── Sidebar.jsx
│ ├── Feed.jsx
│ ├── Post.jsx
│ ├── Search.jsx
│ ├── Explore.jsx
│ ├── Reels.jsx
│ ├── Messages.jsx
│ ├── Notifications.jsx
│ ├── Create.jsx
│ ├── Profile.jsx
│ ├── ViewStory.jsx
│ └── index.css
│
├── package.json
├── vite.config.js
└── README.md

---

# ⚙️ Installation & Setup

## 1️⃣ Clone the Repository

git clone https://github.com/harinim214/Instagram-UI.git
cd Instagram-UI


---

## 2️⃣ Install Dependencies

npm install


---

## 3️⃣ Start JSON Server (Backend)

npx json-server --watch db/db.json --port 3000


Backend will run at:

http://localhost:3000


---

## 4️⃣ Start React App

Open a new terminal:

npm run dev


Frontend will run at:

http://localhost:5173


# 🎯 Features

## 🏠 Home Feed
- Dynamic posts from JSON Server
- Like button toggle
- Double-click to like
- Save post feature
- Comment input
- Modal image preview

## 📖 Stories
- Horizontal scroll
- Gradient story border

## 🔍 Search
- Live search input UI

## 🌍 Explore
- Responsive image grid

## 💬 Messages
- Chat list UI

## ❤️ Notifications
- Activity notifications display

## ➕ Create
- Image preview
- Caption input

## 👤 Profile
- Profile info
- Followers count
