const express = require('express');
//const{protect} = require()}
const router = express.Router();
const {getDashboardData}= require('../controllers/dashboardController');
const {protect}= require('../middleware/authMiddle');
router.get('/', protect, getDashboardData);
module.exports = router;