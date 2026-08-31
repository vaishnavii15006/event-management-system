const express = require('express');
const { sendEmail, getAllInquiries, deleteInquiry } = require('../controller/emailController');

const emailRouter = express.Router();

emailRouter.post('/send', sendEmail);
emailRouter.get('/all', getAllInquiries);
emailRouter.delete('/delete/:id', deleteInquiry);
emailRouter.delete('/delete', deleteInquiry);

module.exports = emailRouter;