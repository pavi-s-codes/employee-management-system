# Employee Management System (Full Stack)

A professional CRUD application built with the **PERN stack** (MySQL, Express, React, and Node.js) to manage and track employee records efficiently.

## 🚀 Key Features
* **Full CRUD Functionality:** Add, View, Update, and Delete employees.
* **Modern UI:** Responsive table layout with automatic Serial Numbers (S.No).
* **Dynamic Editing:** Edit employee details through a state-managed update interface.
* **Backend Integration:** Real-time data persistence using Node.js and MySQL.

## 🛠️ Tech Stack
* **Frontend:** React.js, Axios, CSS3
* **Backend:** Node.js, Express.js
* **Database:** MySQL (Port: 3307)

## ⚙️ Setup Instructions

### 1. Database Configuration
Create a database named `employee_db` and run the following SQL:
```sql
CREATE TABLE employees (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255),
  email VARCHAR(255),
  role VARCHAR(255),
  salary DECIMAL(10, 2)
);
2. Local Installation
Clone the repo: git clone https://github.com/pavi-s-codes/employee-management-system.git

Server Setup: * Navigate to /server

Run npm install

Start with node index.js

Client Setup:

Navigate to /client

Run npm install

Start with npm start


---

### How to Save it:
1.  **Paste** the text into the GitHub editor window.
2.  Click the green **"Commit changes..."** button in the top right corner.
3.  A small box will pop up; just click **"Commit changes"** again.

**Congratulations!** Your project now has a professional "front door" that explains exactly
