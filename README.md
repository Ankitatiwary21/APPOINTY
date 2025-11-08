# 🚀 Appointy Project

Appointy is a full-stack web application built using **Next.js**, **Express.js**, and **MongoDB Atlas**.  
It provides a robust backend for managing users and content, with features like authentication, REST APIs, and a chatbot for interactive communication.

---

## 🧠 Overview

This project demonstrates complete end-to-end development — from frontend UI to backend APIs and database connectivity.  
It is designed for the **Appointy (Bhopal Office)** task and focuses on content management automation and chatbot integration.

---

## ⚙️ Tech Stack

**Frontend:** Next.js, React, JavaScript  
**Backend:** Node.js, Express.js  
**Database:** MongoDB Atlas (Cloud-based)  
**Authentication:** JWT / NextAuth  
**API Integration:** RESTful APIs  
**Chatbot:** OpenAI API integration for automated responses  

---

## ✨ Features

- 🔐 **User Authentication** — Secure login and registration  
- 🧾 **Content Management System (CMS)** — Create, update, and delete content  
- 💬 **Chatbot Feature** — Basic AI chatbot integration for user queries  
- 🌐 **MongoDB Atlas Integration** — Cloud-hosted database  
- ⚡ **API Communication** — Clean, well-structured RESTful routes  

---



<img width="562" height="602" alt="image" src="https://github.com/user-attachments/assets/88a20808-a8ab-415c-b592-0266138c279c" />



---

## 🛠️ Setup & Installation

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/Ankitatiwary21/APPOINTY.git
cd APPOINTY



2️⃣ Install Dependencies

Install for both backend and frontend:

npm install
cd client
npm install


3️⃣ Configure Environment Variables

Create a .env file in the root folder and add:
MONGO_URI=your_mongodb_atlas_connection_string
OPENAI_API_KEY=your_openai_api_key
PORT=5000


4️⃣ Start the Backend Server
npm run dev

5️⃣ Start the Frontend
cd client
npm run dev


Frontend runs on http://localhost:3000
Backend runs on http://localhost:5000


API Endpoints
Method	Endpoint	Description
POST	/api/users/register	Register new user
POST	/api/users/login	Login user
GET	/api/content	Get all content
POST	/api/content	Create new content
PUT	/api/content/:id	Update content
DELETE	/api/content/:id	Delete content
POST	/api/chat	Send a message to chatbot



Chatbot Workflow

User sends a message from frontend chat UI

Message hits /api/chat route on backend

Backend processes input

Uses predefined logic or OpenAI API

Sends back a reply which displays instantly on frontend



👩‍💻 Author

Ankita Tiwary
B.Tech CSE, VIT-AP University
Full Stack Developer
🌐 LinkedIn: https://www.linkedin.com/in/ankitatiwary21/





## 🧩 Folder Structure

