const nodemailer = require('nodemailer');
const Contact = require('../model/models/emailModel');

// Reusable transporter object (using environment variables if provided)
let transporter = null;
if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
  transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });
}

// Function to send contact inquiry & save to MongoDB
const sendEmail = async (req, res) => {
  try {
    const { name, email, number, subject, message } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ success: false, message: "Name is required" });
    }
    if (!email || !email.trim()) {
      return res.status(400).json({ success: false, message: "Email is required" });
    }
    if (!message || !message.trim()) {
      return res.status(400).json({ success: false, message: "Message is required" });
    }

    // Save inquiry to MongoDB
    const contactRecord = new Contact({
      name: name.trim(),
      email: email.trim(),
      number: number ? number.trim() : '',
      subject: subject ? subject.trim() : 'General Inquiry',
      message: message.trim()
    });
    const savedContact = await contactRecord.save();

    // Optionally attempt email sending if SMTP configured
    let emailSent = false;
    if (transporter) {
      try {
        await transporter.sendMail({
          from: `"${name}" <${email}>`,
          to: process.env.RECIPIENT_EMAIL || 'admin@memoraevents.com',
          subject: subject || 'New Event Inquiry',
          text: `Name: ${name}\nEmail: ${email}\nPhone: ${number || 'N/A'}\nSubject: ${subject}\n\nMessage:\n${message}`
        });
        emailSent = true;
      } catch (mailError) {
        console.warn("⚠️ SMTP notice: Message stored in DB, but SMTP email notification skipped:", mailError.message);
      }
    }

    return res.status(200).json({
      success: true,
      message: "Your message has been sent successfully! Our team will contact you shortly.",
      data: savedContact,
      emailNotification: emailSent
    });
  } catch (error) {
    console.error('Error handling contact form:', error);
    return res.status(500).json({ success: false, error: error.message || 'Failed to submit inquiry' });
  }
};

// Function to get all inquiries (for Admin Dashboard)
const getAllInquiries = async (req, res) => {
  try {
    const inquiries = await Contact.find({}).sort({ createdAt: -1 });
    return res.status(200).json({
      success: true,
      count: inquiries.length,
      data: inquiries
    });
  } catch (error) {
    console.error('Error fetching inquiries:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
};

// Function to delete inquiry
const deleteInquiry = async (req, res) => {
  try {
    const id = req.params.id || req.body.id || req.query.id;
    if (!id) {
      return res.status(400).json({ success: false, message: "Inquiry ID is required" });
    }
    const deleted = await Contact.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Inquiry not found" });
    }
    return res.status(200).json({
      success: true,
      message: "Inquiry deleted successfully",
      data: deleted
    });
  } catch (error) {
    console.error('Error deleting inquiry:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
};

module.exports = { sendEmail, getAllInquiries, deleteInquiry };

