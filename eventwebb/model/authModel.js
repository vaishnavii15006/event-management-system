const mongoose = require('mongoose');

const authSchema = new mongoose.Schema({
    username: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' }
}, { timestamps: true });

const authModel = mongoose.model('Auth', authSchema, 'Auth');
module.exports = authModel;