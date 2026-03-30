<div align="center">

# 📚 StudySync  

**Personalized Study Planner & Goal Tracker**  
*Elevate your learning, manage your time, and achieve your academic dreams.*

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](#)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_v4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](#)
[![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)](#)
[![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)](#)
[![MySQL](https://img.shields.io/badge/MySQL-005C84?style=for-the-badge&logo=mysql&logoColor=white)](#)

</div>

---

## 🌟 Overview  
**StudySync** is a modern, full-stack productivity web application designed exclusively for students. It ditches chaotic schedules by gamifying accountability—allowing users to seamlessly set target study goals, dynamically log study sessions, lock-in completed actual hours, and visualize their productivity via deep analytics.

Built with an elegant, perfectly responsive **"Beige & Terracotta" Light Mode aesthetic**, the platform feels like a premium SaaS application while remaining completely free and open-source.

---

## ✨ Key Features  

- **🎯 Subject-Wise Goal Tracking**: Declare target hours for specific subjects and track your progress against a strict personal deadline.
- **📅 Interactive Study Calendar**: Drag, click, and schedule customized sessions. Click active sessions to "Log Actual Hours" and permanently lock in your progress.
- **📊 Deep Analytics Dashboard**: Powered by `Recharts`, the app visually renders Bar, Line, and Pie charts assessing your precise study trends, subject distributions, and productivity scores.
- **⏱️ Pomodoro Focus Timer**: A strict background-safe 25-minute Pomodoro timer dedicated to maintaining unbreakable focus.
- **🔔 Automated Background Workers**: Uses `node-cron` to intelligently audit study schedules and automatically send daily reminders and complete weekly progress breakdown emails.
- **🎨 Premium UX/UI**: Implements **Tailwind CSS v4** alongside **Framer Motion** to deliver striking micro-animations, glassmorphism cards, and a pristine responsive mobile sidebar. 

---

## 💻 Tech Stack  

### 🌐 Frontend (Client)
| Technology | Description |
| :--- | :--- |
| **React (Vite)** | Blazing fast component-driven UI architecture. |
| **Tailwind CSS (v4)** | Utility-first CSS framework configured for a custom Oatmeal/Terracotta theme. |
| **Framer Motion** | Physics-based animation library enabling fluid route transitions and hover effects. |
| **Recharts** | Declarative charting library for beautiful data visualizations. |
| **Lucide React** | Sleek, modern SVG icon set. |
| **Date-Fns** | Comprehensive JavaScript date utility library. |

### ⚙️ Backend (API Server)
| Technology | Description |
| :--- | :--- |
| **Node.js & Express** | robust JavaScript server foundation constructing the modular REST API. |
| **MySQL2** | Relational Database housing persistent Users, Goals, and Study Sessions. |
| **JWT (Auth)** | Secure, encrypted JSON Web Tokens for stateless access validation. |
| **Bcrypt.js** | Advanced hashing for impenetrable user password storage. |
| **Node-Cron** | Task scheduler enabling background email triggers based on timestamps. |

---

## 🚀 Getting Started  

Follow the instructions below to set up **StudySync** locally on your machine.

### 1. Prerequisites
- [Node.js](https://nodejs.org/en/) installed on your machine.
- A running [MySQL](https://www.mysql.com/) server instance.

### 2. Database Setup
Create a new MySQL database named `studysync` and execute the schema initialization:
```sql
CREATE DATABASE studysync;
```
*(The backend `server.js` contains a synchronous initialization script that will automatically build your tables upon boot!)*

### 3. Backend Configuration
1. Open a terminal and navigate to the `backend` directory:
   ```bash
   cd backend
   npm install
   ```
2. Create a `.env` file in the `backend/` folder spanning:
   ```env
   PORT=5000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=studysync
   JWT_SECRET=your_super_secret_key
   ```
3. Start the API Server:
   ```bash
   node server.js
   ```

### 4. Frontend Configuration
1. Open a new terminal and navigate to the `frontend` directory:
   ```bash
   cd frontend
   npm install
   ```
2. Start the Vite Development Server:
   ```bash
   npm run dev
   ```
3. Visit `http://localhost:5173` in your browser. Register an account and elevate your studies!

---

## 🔒 Security & Data Integrity
StudySync prioritizes data safety. All passwords are automatically salted and hashed via `bcrypt` upon registry, and sensitive endpoints are protected behind an `authMiddleware` gate, demanding an active `Authorization: Bearer <Token>` header to respond.

---
<div align="center">
  <i>Designed with ❤️ to bridge the gap between chaotic schedules and academic success.</i>
</div>
