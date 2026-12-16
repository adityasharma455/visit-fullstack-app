const mongoose = require('mongoose');

const userScehma = mongoose.Schema({
    name: {
        type: String,
        required :true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    role : {
        type: String,
        enum:["ADMIN", "MANAGER", "SALESPERSON"],
        default: "SALESPERSON",
        required: true
    },
      territory: {
        type: String,
        default: null
    },
     manager: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    }
}, {timestamps: true });

const User = mongoose.model('User', userScehma);

module.exports = User;