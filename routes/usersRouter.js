const express = require('express');
const router = express.Router();
const { registerUser } = require('../controllers/authController');


router.get('/', async (req, res) => {


});

router.post('/register',registerUser );

module.exports = router 