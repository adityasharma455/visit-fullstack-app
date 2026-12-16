const express = require("express");
const router = express.Router();

const {
    createManager,
    createSalesperson,
    getMyTeam,
    getAllUsers
} = require("../controllers/userController");

const { protect } = require("../middleware/authMiddleware");
const allowRoles  = require("../middleware/roleMiddleware");

// ADMIN: Create Manager
router.post(
    "/create-manager",
    protect,
    allowRoles("ADMIN"),
    createManager
);

// ADMIN or MANAGER: Create Salesperson
router.post(
    "/create-salesperson",
    protect,
    allowRoles("ADMIN", "MANAGER"),
    createSalesperson
);

// MANAGER: Get assigned Salespeople
router.get(
    "/my-team",
    protect,
    allowRoles("MANAGER"),
    getMyTeam
);

// ADMIN: Get all users
router.get(
    "/all",
    protect,
    allowRoles("ADMIN"),
    getAllUsers
);

module.exports = router;
