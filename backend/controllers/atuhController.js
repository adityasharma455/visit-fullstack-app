const User = require('../models/user');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');


const registerUser = async(req, res)=>{
    try{
        const {name, email, password} = req.body;

    if(!name || !email || !password){
        return res.status(400).json({
            message:"All fileds are required"
        });
    }

    if(password.length < 8){
        return res.status(400).json({
            message:"pasword must be at least 8 characters"
        });
    }

    const exisitingUser = await User.findOne({
        email: email.trim().toLowerCase()
    });

    if(exisitingUser){
        return res.status(409).json({
            message: 'Email already registered'
        });
    }

    const hasPassword = await bcrypt.hash(password, 10)

    const user = await User.create({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password: hasPassword
    })

    const token = jwt.sign(
        {userId: user._id },
        process.env.JWT_SECRET,
        {expiresIn: '1d'}
    );

    res.status(201).json({
        message: "User Created Successfully",
        token,
        user: {
            id: user._id,
            name: user.name,
            email: user.email
        }
    });
    }
    catch(error){
        if (error.code === 11000){
            return res.status(409).json({
                message: 'Email already registered'
            });
        }
        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
}

const loginUser = async (req, res)=>{
    try{ 
        const {email, password} = req.body;

    if(!email || !password){
        return res.status(400).json({
            message:"Email and password are required"
        });
    }

    const user = await User.findOne({
        email: email.trim().toLowerCase()
    })
    
    if(!user){
        return res.status(401).json({
            message: "Invalide Email or password"
        });
    }

    const isPasswordCorrect = await bcrypt.compare(
        password,
        user.password
    );

     if (!isPasswordCorrect) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }

    if (!isPasswordCorrect) {
            return res.status(401).json({
                message: 'Invalid email or password'
            });
        }
    
        const token = jwt.sign(
            {userId: user._id},
            process.env.JWT_SECRET,
            {expiresIn: '1d'}
        );

        res.status(200).json({
            message: 'Login successful',
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                territory: user.territory,
                manager: user.manager
            }
        });
    }catch{
        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
}

const getMe = async(req, res) =>{
    return res.status(200).json({
        user: {
            id: req.user._id,
            name : req.user.name,
            email: req.user.email,
            role: req.user.role,
            manager: req.user.manager,
            territory: req.user.territory
        }
    });
};

module.exports = {registerUser, loginUser, getMe};