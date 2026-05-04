# 🏭 Factory Machine Management System

A full-stack web application designed to manage factory machines, track repair workflows, and handle role-based operations for Admins, Engineers, and Workers.

---

## 🚀 Features

* 🔐 Role-Based Access Control (Admin, Engineer, Worker)
* 🏭 Machine Management & Tracking
* 🔄 Repair Workflow Management (Pending → Assigned → In Progress → Completed)
* 📧 Automated Email Notifications using Nodemailer
* 🧾 Session-Based Authentication
* 📊 Dashboard for each role
* 🛠 CRUD Operations for machines and users

---

## 🛠 Tech Stack

* **Frontend:** HTML, CSS, EJS
* **Backend:** Node.js, Express.js
* **Database:** MySQL
* **Authentication:** Express Session
* **Email Service:** Nodemailer
* **Environment Config:** dotenv

---

## 📂 Project Structure

```
.
├── app.js
├── db.js
├── migrate.sql
├── routes/
│   ├── auth.js
│   ├── users.js
│   ├── machines.js
├── views/
│   ├── admin.ejs
│   ├── engineer.ejs
│   ├── worker.ejs
│   ├── login.ejs
├── utils/
│   ├── mailer.js
│   ├── auth.js
├── public/
│   └── css/style.css
├── .env.example
├── .gitignore
├── package.json
```

---

## ⚙️ Setup & Installation

### 1. Clone the repository

```
git clone https://github.com/mdheerajphanindra-hash/factory-machine-management-system.git
cd factory-machine-management-system
```

### 2. Install dependencies

```
npm install
```

### 3. Setup environment variables

Create a `.env` file and add:

```
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=factory_management
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

---

### 4. Setup database

* Create MySQL database: `factory_management`
* Run `migrate.sql` to create tables

---

### 5. Run the application

```
npm start
```

Open in browser:

```
http://localhost:3000
```

---

## 👤 User Roles

* **Admin**

  * Manage users and machines
  * Assign engineers
  * Monitor system

* **Engineer**

  * View assigned machines
  * Update repair status

* **Worker**

  * Report machine issues
  * View machines

---

## 📡 Workflow

```
Pending → Assigned → In Progress → Completed
```

---

## 🎯 Purpose

This project demonstrates:

* DBMS concepts (relations, normalization, queries)
* Full-stack development
* Role-based system design
* Real-world workflow simulation

---

## 👨‍💻 Author

**Dheeraj**

---

## ⭐ Future Improvements

* JWT Authentication
* React Frontend
* Real-time notifications
* Deployment (AWS / Render)

---
