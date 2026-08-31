const mongoose = require('mongoose');

const gallerySchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    image: { type: String, required: true },
    category: { type: String, default: 'General' }
}, { timestamps: true });

const galleryModal = mongoose.model('Gallery', gallerySchema, 'Gallery');
module.exports = galleryModal;