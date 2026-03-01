const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    role: {
        type: String,
        enum: ['student', 'parent'],
        required: true
    },
    parentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    profile: {
        name: { type: String, required: true },
        age: { type: Number },
        currentLevel: { type: Number, default: 1 }
    },
    gamification: {
        xp: { type: Number, default: 0 },
        streakDays: { type: Number, default: 0 },
        lastActiveDate: { type: Date, default: Date.now }
    }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
