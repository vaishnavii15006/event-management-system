# ?? Memora Event Management System - Complete Full-Stack Project Guide

This project is a fully functional, bug-free, end-to-end Event Management Web Application built with **Node.js, Express.js, MongoDB Atlas**, a **Modern Vanilla JavaScript UI**, and a complete **Postman API Collection**.

---

## ??? Tech Stacks Used
- **Frontend**: HTML5, CSS3, JavaScript (ES6+ Fetch API), Swiper.js, Font Awesome 6
- **Backend**: Node.js, Express.js, Mongoose ODM, Multer (image uploads), Bcrypt, CORS, Nodemailer, Dotenv
- **Database**: MongoDB Atlas (Cloud Database) with auto-reconnection
- **API Testing & Tooling**: Postman Collection (v2.1) & Postman Environment

---

## ?? Project Structure
```
eventwebb/ (Backend API - Port 4000)
+-- config/
¦   +-- dbConnnection.js    # MongoDB Atlas connection & error handling
¦   +-- upload.js           # Multer configuration for file & image uploads
+-- controller/
¦   +-- authController.js   # User Register, Login (email or username), Role check
¦   +-- eventController.js  # Full CRUD for events & file uploads
¦   +-- galleryController.js# Full CRUD for gallery photos
¦   +-- forgetController.js # Password reset with bcrypt hashing
¦   +-- emailController.js  # Customer contact form submissions & inquiries
+-- model/
¦   +-- authModel.js        # User credentials & roles schema
¦   +-- eventModal.js       # Event schema (dates, location, price, image)
¦   +-- galleryModal.js     # Gallery photo schema
¦   +-- models/
¦       +-- emailModel.js   # Customer contact message schema
+-- route/
¦   +-- authRouter.js       # /auth/register, /auth/login
¦   +-- eventRouter.js      # /event/create-event, /get-all-events, /get-event/:id, /update-event/:id, /remove-event/:id, /file-upload
¦   +-- galleryRouter.js    # /gallery/create, /get-all, /get-single/:id, /update-gallery/:id, /delete/:id
¦   +-- forgetRouter.js     # /forget/create
¦   +-- emailRouter.js      # /email/send, /email/all, /email/delete/:id
+-- uploads/                # Directory for uploaded images
+-- .env                    # Environment configuration (MongoDB Atlas URL, Port)
+-- .env.example            # Sample environment template
+-- app.js                  # Main Express server entrypoint
+-- package.json            # Node dependencies and start scripts
+-- postman_collection.json # Exportable Postman collection
+-- postman_environment.json# Postman environment variables

modpro/ (Frontend Web Application)
+-- index.html              # Main Landing Page with dynamic Gallery & Contact form
+-- ourworks.html           # Event Recaps & Live Events from MongoDB Atlas
+-- login.html              # User Authentication Login
+-- signup.html             # User Registration
+-- forgot-password.html    # Password Reset Request
+-- reset-password.html     # Set New Password
+-- admin.html              # Administrator Login Portal
+-- admin_dashboard.html    # Full Admin Management (Events CRUD, Gallery CRUD, Inquiries)
+-- styles.css              # Modern UI Stylesheet & Animations
+-- app.js                  # Frontend utilities, Toasts, Swiper initializers, Theme toggler
+-- postman_collection.json # Exportable Postman collection copy
+-- postman_environment.json# Postman environment copy
```

---

## ?? Step-by-Step Setup & Running Guide

### 1. MongoDB Atlas Setup
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a Free Cluster (M0).
3. Under **Database Access**, create a database user (e.g. `admin` and a password).
4. Under **Network Access**, add IP `0.0.0.0/0` (Allow access from anywhere).
5. Click **Connect** -> **Drivers** (Node.js) and copy your connection string:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/events-management?retryWrites=true&w=majority
   ```
6. Paste your string into `eventwebb/.env`:
   ```env
   PORT=4000
   MONGO_URL=mongodb+srv://admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/events-management?retryWrites=true&w=majority
   ```

---

### 2. Start the Backend Server
Open a terminal in the backend directory (`c:\Users\vaish\Downloads\eventwebb (1)\eventwebb`):
```bash
npm start
```
You should see:
```
?? Server listening on http://localhost:4000
? Database Connection Established Successfully (MongoDB Atlas Cloud)
```

---

### 3. Open the Frontend
Open `c:\Users\vaish\Downloads\modpro\modpro\index.html` directly in any web browser or use VSCode Live Server.

---

### 4. Administrator Access
- Navigate to `admin.html` or click **Admin** in the header.
- Default Admin Credentials:
  - **Email**: `vaishnavi@gmail.com`
  - **Password**: `1503`
- The **Admin Dashboard** allows you to:
  - Add new events (with image uploads or image URLs)
  - Edit and Delete existing events in real-time
  - Add and Delete gallery photos
  - View and manage incoming customer inquiry messages

---

### 5. Using Postman
1. Open **Postman**.
2. Click **Import** (top left).
3. Drag & drop `postman_collection.json` and `postman_environment.json` from the project folder.
4. Select the environment **Memora Events Local Environment** (top right dropdown).
5. You now have access to all categorized API requests:
   - **System Health**: Check `/` and `/api/health`
   - **Authentication**: `POST /auth/register`, `POST /auth/login`
   - **Password Management**: `POST /forget/create`
   - **Events**: Full CRUD (`create-event`, `get-all-events`, `get-event`, `update-event`, `remove-event`, `file-upload`)
   - **Gallery**: Full CRUD (`create`, `get-all`, `get-single`, `update-gallery`, `delete`)
   - **Contact & Inquiries**: `POST /email/send`, `GET /email/all`, `DELETE /email/delete/:id`

