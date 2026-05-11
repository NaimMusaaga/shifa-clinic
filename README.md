# 🦷 ŞİFADENT - Modern Diş Polikliniği Yönetim Sistemi

**ŞİFADENT** is a professional Full-Stack Dental Clinic Management System designed to streamline the appointment booking process for patients and schedule management for doctors. Built with a focus on clean code and modern UI/UX, this project demonstrates a complete bridge between a React frontend and a PHP/MySQL backend.

## 🚀 Key Features

### For Patients 🧑‍💼
* **Dynamic Landing Page:** A modern, responsive home page with services and trust sections.
* **Account Management:** Secure registration and login system.
* **Smart Booking:** View specialist doctors and browse available real-time slots.
* **Automated Scheduling:** Select the "next available" date based on the doctor's weekly program.

### For Doctors 👨‍⚕️
* **Personal Dashboard:** Manage working hours and weekly shifts efficiently.
* **Appointment Tracking:** View upcoming and past appointments with patient names using SQL Joins.
* **Management Tools:** Ability to cancel appointments and update availability in real-time.

## 🛠️ Tech Stack

### Frontend
* **Framework:** React.js.
* **Styling:** Tailwind CSS (Modern, Utility-first CSS).
* **Icons:** Lucide-React.
* **API Client:** Axios for asynchronous HTTP requests.

### Backend
* **Language:** PHP (API-based approach).
* **Database:** MySQL.
* **Server:** XAMPP (Apache).
* **Security:** Prepared Statements to prevent SQL Injection.

## 📋 Database Structure
The project utilizes a relational database (`clinic_db`) consisting of:
* `doctors`: Specialist information and credentials.
* `patients`: User records and contact details.
* `appointments`: Linking patients and doctors with date/time and status tracking.
* `doctor_working_hours`: Weekly recurring availability slots.

## 🔧 Installation & Setup

1.  **Backend Setup:**
    * Move the `clinic_project` folder to `C:\xampp\htdocs\`.
    * Import the `127_0_0_1.sql` file into your MySQL via phpMyAdmin.
    * Ensure Apache and MySQL are running in XAMPP.

2.  **Frontend Setup:**
    ```bash
    cd clinic-frontend
    npm install
    npm start
    ```

## 👨‍💻 Developer
**Naim Musaağa** Computer Engineering Student at Düzce University.  
*Focusing on Full-Stack Development and Clean Code Principles.*

---
*© 2026 ŞifaDent Diş Polikliniği — Düzce Üniversitesi*