const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const {createVisit, getAllVisits} = require('../controllers/visitsController')

router.post('/createVisit', protect, createVisit);
router.get('/getAllVisits', protect, getAllVisits);

module.exports = router;