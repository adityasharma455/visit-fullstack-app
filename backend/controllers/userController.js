const User = require("../models/user");
const bcrypt = require("bcryptjs");

// ADMIN: Create a Manager
const createManager = async (req, res) => {
    try {
        const { name, email, password, territory } = req.body;

        if (
            !name?.trim() ||
            !email?.trim() ||
            !password ||
            !territory?.trim()
        ) {
            return res.status(400).json({
                message: "Name, email, password and territory are required"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must contain at least 8 characters"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const manager = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            role: "MANAGER",
            territory: territory.trim(),
            manager: null
        });

        return res.status(201).json({
            message: "Manager created successfully",
            user: {
                id: manager._id,
                name: manager.name,
                email: manager.email,
                role: manager.role,
                territory: manager.territory
            }
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        console.error(error);

        return res.status(500).json({
            message: "Server error"
        });
    }
};


// ADMIN OR MANAGER: Create a Salesperson
const createSalesperson = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name?.trim() || !email?.trim() || !password) {
            return res.status(400).json({
                message: "Name, email and password are required"
            });
        }

        if (password.length < 8) {
            return res.status(400).json({
                message: "Password must contain at least 8 characters"
            });
        }

        const normalizedEmail = email.trim().toLowerCase();

        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        let assignedManager;

        if (req.user.role === "MANAGER") {
            // Manager can only create salespeople under themselves.
            assignedManager = req.user;
        } else {
            // Admin must choose an existing Manager.
            const { managerId } = req.body;

            if (!managerId) {
                return res.status(400).json({
                    message: "Manager ID is required"
                });
            }

            assignedManager = await User.findOne({
                _id: managerId,
                role: "MANAGER"
            });

            if (!assignedManager) {
                return res.status(404).json({
                    message: "Manager not found"
                });
            }
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const salesperson = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            role: "SALESPERSON",
            territory: assignedManager.territory,
            manager: assignedManager._id
        });

        return res.status(201).json({
            message: "Salesperson created successfully",
            user: {
                id: salesperson._id,
                name: salesperson.name,
                email: salesperson.email,
                role: salesperson.role,
                territory: salesperson.territory,
                manager: salesperson.manager
            }
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        console.error(error);

        return res.status(500).json({
            message: "Server error"
        });
    }
};


// MANAGER: Get their own salespeople
const getMyTeam = async (req, res) => {
    try {
        const salespeople = await User.find({
            manager: req.user._id,
            role: "SALESPERSON"
        }).select("-password");

        return res.status(200).json({
            message: "Team fetched successfully",
            count: salespeople.length,
            salespeople
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Server error"
        });
    }
};


// ADMIN: Get all users
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find()
            .select("-password")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            message: "Users fetched successfully",
            count: users.length,
            users
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: "Server error"
        });
    }
};


module.exports = {
    createManager,
    createSalesperson,
    getMyTeam,
    getAllUsers
};


