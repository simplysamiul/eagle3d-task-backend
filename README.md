# Real-Time Product Management Backend (Node.js + TypeScript + Firestore)

This is the backend for a real-time product management system built for a job assessment.  
It provides secure authentication, Firestore database operations, product CRUD APIs, and real-time streaming support.

The backend is built using **Node.js, Express, TypeScript, Firebase Admin SDK**, and follows clean architecture practices.

---

## 🚀 Features

-  **JWT Authentication** (HTTP-only cookie based)
-  **Product CRUD Operations** (Create, Read, Update, Delete)
-  **Real-time Firestore updates**
-  **Zod validation** for request payloads
-  **Firestore database integration**
-  **Secure backend setup**
  - Cookie Parser
- 📁 Clean & scalable TypeScript folder structure

---

## 🛠️ Technologies Used

- **Node.js**
- **Express.js**
- **TypeScript**
- **Firebase Admin SDK (Firestore)**
- **Zod (Validation)**
- **JWT**
- **Cookie Parser**
- **CORS**
- **Dotenv**

---

## 📂 Project Structure
eagle3d_task_backend/
│── src/
│ ├── controllers/
│ ├── middleware/
│ ├── models/
│ ├── routes/
│ ├── utils/
│ ├── validation/
│ └── app.ts
│
│── serviceAccountKey.json (ignored in git)
│── .env
│── package.json
│── tsconfig.json
│── .gitignore


---

## Environment Variables

Create a `.env` file in the root:

PORT=
JWT_SECRET=
FRONTEND_ORIGIN=
COOKIE_NAME=
FIREBASE_PROJECT_ID=



👉 Make sure your Firestore **serviceAccountKey.json** file is placed in the root folder (not uploaded to GitHub).

---

##  Installation & Local Setup

Follow these steps to run backend locally:

### **1️⃣ Clone the Repository**
```sh
git clone https://github.com/simplysamiul/eagle3d-task-backend.git
cd repo-name

npm install
npm run dev




