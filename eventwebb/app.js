const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

// Initialize Database Connection
const mongoose = require('./config/dbConnnection');

const authRouter = require('./route/authRouter');
const eventRouter = require('./route/eventRouter');
const galleryRouter = require('./route/galleryRouter');
const forgetRouter = require('./route/forgetRouter');
const emailRouter = require('./route/emailRouter');

const app = express();
const PORT = process.env.PORT || 4000;

// Ensure uploads folder exists
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

// Middleware
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(uploadsDir));

// Health Check & Root Route
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: "Memora Event Management Backend API is Running",
        dbStatus: mongoose.connection.readyState === 1 ? "Connected" : "Disconnected",
        timestamp: new Date().toISOString()
    });
});

app.get('/api/health', (req, res) => {
    res.json({
        status: "UP",
        dbReadyState: mongoose.connection.readyState,
        uptime: process.uptime()
    });
});

// Routes
app.use('/auth', authRouter);
app.use('/event', eventRouter);
app.use('/gallery', galleryRouter);
app.use('/forget', forgetRouter);
app.use('/email', emailRouter);

// 404 Handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: "Route Not Found",
        path: req.originalUrl
    });
});

// Global Error Handler
app.use((err, req, res, next) => {
    console.error("Unhandled Global Error:", err);
    res.status(err.status || 500).json({
        success: false,
        error: err.message || "Internal Server Error"
    });
});

if (require.main === module) {
    const server = app.listen(PORT, () => {
        console.log(`🚀 Server listening on http://localhost:${PORT}`);
    });

    server.on('error', (err) => {
        if (err.code === 'EADDRINUSE') {
            console.error(`\n❌ Port ${PORT} is already in use by another running process.`);
            console.log(`💡 To free it in Windows PowerShell, run: Stop-Process -Id (Get-NetTCPConnection -LocalPort ${PORT}).OwningProcess -Force\n`);
        } else {
            console.error('Server error:', err);
        }
    });
}

module.exports = app;



