const express = require('express')
const router = express.Router()
const protect = require("../middleware/authMiddleware");
const {
    createNote,
    getAllNote
} = require("../controllers/notesController");


router.post('/createNote', protect,  createNote);
router.get('/getAllNotes', protect,  getAllNote);

module.exports = router;