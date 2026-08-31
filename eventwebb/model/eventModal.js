const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
    event_name: { type: String, required: true, trim: true },
    start_date: { type: Date },
    end_date: { type: Date },
    description: { type: String, default: '' },
    image: { type: String, default: 'home1.jpg' },
    category: { type: String, default: 'General' },
    location: { type: String, default: 'Bangalore' },
    price: { type: Number, default: 0 }
}, { timestamps: true });

const eventModal = mongoose.model('Event', eventSchema, 'Event');
module.exports = eventModal;