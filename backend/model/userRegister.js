const mongoose = require('mongoose');


const UserRegister = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ['user', 'staff', 'admin'],
        default: 'user',
        immutable: true
    },
    isVerified: {
        type: Boolean,
        default: false

    },
    createAt: {
        type: Date,
        default: Date.now
    },
    isActive: {
        type: Boolean,
        default: true
    },
    resetPasswordToken: String,
    resetPasswordTokenExpiredAt: Date,
    verificationToken: String,
    verificationTokenExpiredAt: Date

}, { timestamps: true })

const UserRegisterModel = mongoose.model('users', UserRegister);
module.exports = UserRegisterModel;