const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const User = require('../models/user');
const bycrypt = require('bcryptjs');
const connectDb  = require('../config/database')

const createAdmin = async()=>{
    try{
        await connectDb();

        const existingUser = await User.findOne({
            role: "ADMIN"
        });
        
        if(existingUser){
            console.log("Admin already exists");
            return;
        }
        const email = process.env.ADMIN_EMAIL
        const password = process.env.ADMIN_PASSWORD

        if(!email || !password){
            throw new Error("Admin credentials missing in .env");
        };

        const hasPassword = await bycrypt.hash(password, 10);

        await User.create({
            name:"System Admin",
            email: email,
            password: hasPassword,
            role: "ADMIN"
        });
        console.log("Admin created successfully");
    }catch(err){
        console.log("adming creation failed", err.message);
    }finally{
        await mongoose.disconnect();
    }
};

createAdmin();
