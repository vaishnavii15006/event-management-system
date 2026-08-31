# Memora - An Event Management System

A full-stack Event Management System built using the **MERN Stack**. The application enables users to browse events, explore galleries, submit inquiries, and securely authenticate, while providing administrators with a dashboard to manage events, gallery images, and user interactions.

---

## 📌 Features

### User Features

- User Registration & Login
- Secure Authentication using JWT
- Forgot & Reset Password
- Browse Events
- View Event Gallery
- Contact/Inquiry Form
- Responsive User Interface

### Admin Features

- Admin Login
- Create, Update & Delete Events
- Manage Gallery Images
- View Customer Inquiries
- Image Upload Support

---

## 🛠 Tech Stack

### Frontend

- HTML5
- CSS3
- JavaScript

### Backend

- Node.js
- Express.js

### Database

- MongoDB Atlas
- Mongoose

### Authentication

- JWT (JSON Web Token)
- bcrypt

### Other Libraries

- Multer
- Nodemailer
- dotenv
- CORS

---

## 📂 Project Structure

```
event-management-system
│
├── eventwebb/                 # Backend
│   ├── config/
│   ├── controller/
│   ├── model/
│   ├── route/
│   ├── uploads/
│   ├── app.js
│   ├── package.json
│   └── .env
│
├── modpro/                    # Frontend
│   ├── index.html
│   ├── admin.html
│   ├── login.html
│   ├── signup.html
│   ├── styles.css
│   └── app.js
│
├── .gitignore
└── README.md
```

---

# 🚀 Getting Started

## Prerequisites

Make sure the following software is installed:

- Node.js (v18 or above)
- npm
- MongoDB Atlas Account
- Git

---

## Clone the Repository

```bash
git clone https://github.com/vaishnavii15006/event-management-system.git

cd event-management-system
```

---

## Install Backend Dependencies

```bash
cd eventwebb

npm install
```

---

## Configure Environment Variables

Inside the **eventwebb** folder, create a file named:

```
.env
```

Add the following variables:

```env
PORT=4000

MONGO_URL=your_mongodb_atlas_connection_string

LOCAL_MONGO_URL=mongodb://127.0.0.1:27017/events-management

JWT_SECRET=your_secret_key

EMAIL=your_email@gmail.com

EMAIL_PASSWORD=your_gmail_app_password
```

Replace the placeholder values with your own credentials.

---

## Run the Backend

Navigate to the backend folder and start the server.

```bash
cd eventwebb

npm start
```

or

```bash
node app.js
```

The backend server will start on:

```
http://localhost:4000
```

---

## Run the Frontend

Open the **modpro** folder.

Launch the project using **VS Code Live Server** or any static web server.

Example:

```
Right Click → index.html → Open with Live Server
```

The frontend will be available at:

```
http://127.0.0.1:5500
```

*(The port may vary depending on your Live Server configuration.)*

---

## Database

The application uses **MongoDB Atlas**.

Database Name:

```
events-management
```

Collections include:

- Users
- Events
- Gallery
- Contact
- Password Reset

---

## API Overview

### Authentication

```
POST /signup
POST /login
POST /forgot-password
POST /reset-password
```

### Events

```
GET    /events
POST   /events
PUT    /events/:id
DELETE /events/:id
```

### Gallery

```
GET    /gallery
POST   /gallery
DELETE /gallery/:id
```

### Contact

```
POST /contact
```

## 📸 Application Screenshots

### Home Page

<img width="1910" alt="Home Page" src="https://github.com/user-attachments/assets/6806d4b9-b26b-4030-aa59-04946705824e" />

### Login Page

<img width="1917" height="926" alt="image" src="https://github.com/user-attachments/assets/a0cde068-f6b1-40d3-bd65-31c040192118" />

### Events Page

<img width="1906" height="928" alt="image" src="https://github.com/user-attachments/assets/82b9722c-701c-4339-994f-063efcd2438c" />

### Gallery

<img width="1910" height="923" alt="image" src="https://github.com/user-attachments/assets/61629cfe-7978-4c1c-ba4a-91cf3914fca9" />

### Admin Dashboard

<img width="1906" height="928" alt="image" src="https://github.com/user-attachments/assets/86dd9854-9355-4738-8461-74df743e9b80" />


## Future Enhancements

- Online Event Booking
- Payment Gateway Integration
- QR Code Ticket Generation
- Email Notifications
- Event Categories & Search
- User Dashboard
- Admin Analytics
- Event Registration Tracking
- Cloud Image Storage

---

## Author

**Vaishnavi K**

GitHub:
https://github.com/vaishnavii15006

---

## Acknowledgements

This project was developed as part of a full-stack web development learning experience to demonstrate practical implementation of the MERN stack, secure authentication, CRUD operations, and database integration.
