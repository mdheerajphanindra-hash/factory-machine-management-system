# Factory Machine Management System

## Overview
The **Factory Machine Management System** is a full-stack web application designed to streamline the repair and maintenance workflow of factory machines. It features a role-based access system (Admin, Engineer, Worker) to manage machines, track repair statuses, and automate notifications.

This project was built as a DBMS Course Project.

## Tech Stack
- **Backend:** Node.js, Express.js
- **Database:** MySQL (using `mysql2` package)
- **Frontend:** EJS (Embedded JavaScript templating), HTML5, Vanilla CSS
- **Utilities:** Nodemailer (for automated email notifications), Express Session (for authentication), dotenv (for environment configuration)

## Key Features
- **Role-Based Access Control (RBAC):**
  - **Admin:** Can manage all machines, register new users, assign machines to engineers, and monitor the entire repair lifecycle.
  - **Engineer:** Can view machines assigned to them and update the repair workflow status.
  - **Worker:** Can view all machines and report issues/faults.
- **Workflow Tracking:** Machines follow a structured status lifecycle: `Pending` -> `Assigned` -> `In Progress` -> `Completed`.
- **Automated Email Notifications:** Automatically sends an email notification to engineers when an admin assigns them to a repair task.
- **Session Management:** Secure login and authentication flow using `express-session`.

## Project Structure
```
.
├── app.js               # Main application entry point & server setup
├── db.js                # Database connection configuration
├── routes/              # Express routers
│   ├── auth.js          # Authentication routes (Login/Logout)
│   ├── users.js         # User management & Admin dashboard
│   ├── machines.js      # Machine CRUD, assignment, and status updates
├── views/               # EJS templates for the frontend UI
│   ├── admin.ejs        # Admin dashboard
│   ├── engineer.ejs     # Engineer dashboard
│   ├── worker.ejs       # Worker dashboard
│   ├── login.ejs        # Login page
├── utils/               # Utility scripts (e.g., mailer.js for Nodemailer)
├── public/              # Static assets
│   └── css/             # Stylesheets (style.css)
├── .env                 # Environment variables configuration
└── package.json         # Project dependencies and scripts
```

## Prerequisites
- Node.js (v14 or higher)
- MySQL Server

## Setup and Installation

1. **Clone or Download the Repository:**
   Navigate to the project directory in your terminal:
   ```bash
   cd "DBMS Course Project"
   ```

2. **Install Dependencies:**
   Run the following command to install required Node.js packages:
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Make sure you have a `.env` file in the root directory with the following variables:
   ```ini
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=factory_management
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_16_digit_app_password
   ```

4. **Set Up the Database:**
   - Open your MySQL command line or a GUI tool like MySQL Workbench.
   - Create the `factory_management` database.
   - Ensure you have the corresponding tables for `users` and `machines` (including the `work_status` column).

5. **Run the Application:**
   Start the Node.js server:
   ```bash
   npm start
   ```
   The application will be accessible at [http://localhost:3000](http://localhost:3000).

## Usage Flow
1. Navigate to `http://localhost:3000`.
2. Login with your registered credentials.
3. Depending on your role (`admin`, `engineer`, `worker`), you will be redirected to your respective dashboard.
4. Use the interface to interact with the machines, update statuses, or assign tasks.
